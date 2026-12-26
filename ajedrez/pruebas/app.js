// Prueba en Chromium de lo que la hace parecerse a una app (1.5.0): node ajedrez/pruebas/app.js [carpeta para capturas]
// La voz no se descarga sin permiso, «atrás» cierra el vídeo y la tarjeta de instalar sale cuando toca. La voz de verdad no se usa: se corta su descarga.
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), { chromium, devices } = require('playwright');
const RAIZ = path.join(__dirname, '..', '..'), FOTOS = process.argv[2], TIPO = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.wasm': 'application/wasm', '.m4a': 'audio/mp4', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const PGN = '[Event "x"]\n[White "Ana"]\n[Black "Luis"]\n[Result "0-1"]\n[WhiteElo "1200"]\n[BlackElo "1200"]\n[TimeControl "600"]\n[Link "https://www.chess.com/game/live/1"]\n\n1. f3 e5 2. g4 Qh4# 0-1';
let fallos = 0; const bien = (si, m) => { console.log(si ? '✓' : '✗', m); if (!si) fallos++; };
const srv = http.createServer((q, r) => { const f = path.join(RAIZ, decodeURIComponent(new URL(q.url, 'http://x').pathname)); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TIPO[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
(async () => {
  await new Promise(ok => srv.listen(0, ok)); const B = `http://localhost:${srv.address().port}/ajedrez/`, nav = await chromium.launch();
  const abrir = async (movil, url) => {
    const { defaultBrowserType, ...o } = devices[movil], c = await nav.newContext({ ...o, serviceWorkers: 'block' }), p = await c.newPage(), voz = [];
    p.on('pageerror', e => bien(false, 'error en la página: ' + e.message)); p.on('dialog', d => d.dismiss());
    await c.route('**/api.chess.com/**', r => r.abort()); await c.route(/\/voz\/.*(onnx|bin|wasm|tts\.json)/, r => { voz.push(r.request().url()); r.abort(); });
    await p.goto(B + url); return { c, p, voz };
  };
  const abierto = p => p.evaluate(() => !!Visor.estado() || !!(document.querySelector('#visor') && !document.querySelector('#visor').hidden)), foto = (p, n) => FOTOS && p.screenshot({ path: path.join(FOTOS, n + '.png') });
  const analizar = async p => {
    await p.evaluate(() => { document.querySelector('#entrada')?.remove(); if (typeof abierta !== 'undefined' && abierta) document.querySelector('#volver').click(); }); await p.click('[data-tab=partidas]'); await p.click('#bMasP'); await p.click('#bPegar'); await p.fill('#pgn', PGN); await p.fill('#yoPgn', 'Ana'); await p.click('#bPgn');
    await p.waitForSelector('#aRes', { state: 'visible', timeout: 60000 });
  }, video = async p => { await p.click('#bFichaMas'); await p.click('#bVideo'); };
  {   // iPhone: analizar no descarga; se pregunta; la voz del móvil; «atrás»
    const { c, p, voz } = await abrir('iPhone 13', 'profesor.html');
    bien(!await p.$('#instalar'), 'recién llegado: sin tarjeta de instalar');
    await analizar(p); await p.waitForTimeout(1500); bien(voz.length === 0, 'analizar una partida no descarga la voz');
    bien(!await p.$('#instalar'), 'la tarjeta de instalar no tapa el informe');
    await p.reload(); await p.waitForSelector('#instalar', { timeout: 5000 }).catch(() => {}); bien(/pantalla de inicio/.test(await p.textContent('#instalar').catch(() => '')), 'iPhone: tras analizar sale cómo instalarla'); await foto(p, 'instalar-iphone');
    await p.click('[data-tab=inicio]'); await p.click('#instalar summary'); await foto(p, 'instalar-iphone'); await p.click('#instalar [data-q=no]'); await analizar(p); const alto = await p.evaluate(() => scrollY), url = p.url();
    await video(p); await p.waitForSelector('#visor [data-q=trae]', { state: 'visible' }); bien(voz.length === 0, 'al abrir el vídeo pregunta antes de descargar'); await foto(p, 'pregunta-voz');
    await p.goBack(); await p.waitForTimeout(300); bien(!await abierto(p) && p.url() === url && await p.isVisible('#aRes'), '«atrás» en la pregunta cierra el vídeo y no sale de Partidas');
    await video(p); await p.click('#visor [data-q=sin]'); await p.waitForFunction(() => { const e = Visor.estado(); return e && e.t > .3; }, null, { timeout: 30000 }).catch(() => {});
    bien(await p.evaluate(() => (Visor.estado() || {}).t > 0) && voz.length === 0, 'con la voz del móvil se ve sin descargar nada');
    await p.click('#visor [data-q=x]'); await p.waitForTimeout(400); bien(!await abierto(p) && await p.evaluate(() => !(history.state || {}).visor), 'la X cierra y no deja una entrada de más');
    await video(p); await p.waitForTimeout(500); bien(!await p.isVisible('#visor [data-q=trae]'), 'no vuelve a preguntar en la misma visita');
    await p.goBack(); await p.waitForTimeout(300); bien(!await abierto(p) && Math.abs(await p.evaluate(() => scrollY) - alto) < 400, '«atrás» con el vídeo en marcha lo cierra');
    await p.evaluate(() => { document.querySelector('#bVideo').click(); document.querySelector('#visor [data-q=x]').click(); document.querySelector('#bVideo').click(); }); await p.waitForTimeout(500);
    bien(await abierto(p), 'cerrar y abrir seguido: se queda abierto'); await p.goBack(); await p.waitForTimeout(300); bien(!await abierto(p) && p.url() === url, '…y «atrás» lo cierra');
    await p.reload(); await p.waitForTimeout(1000); bien(!await p.$('#instalar'), 'cerrada la tarjeta, no vuelve'); await c.close();
  }
  {   // si dice que sí, se descarga
    const { c, p, voz } = await abrir('iPhone 13', 'profesor.html'); await analizar(p); await p.evaluate(() => document.querySelector('#instalar') && document.querySelector('#instalar').remove());
    await video(p); await p.click('#visor [data-q=trae]'); for (let i = 0; i < 80 && !voz.length; i++) await p.waitForTimeout(100); bien(voz.length > 0, '«Descargar la voz» la descarga'); await c.close();
  }
  {   // Android: el botón del navegador
    const { c, p } = await abrir('Pixel 5', 'profesor.html'); const pide = () => p.evaluate(() => { const e = new Event('beforeinstallprompt', { cancelable: true }); e.prompt = () => { window.pedido = 1; }; e.userChoice = Promise.resolve({ outcome: 'accepted' }); dispatchEvent(e); });
    await pide(); await p.waitForTimeout(400); bien(!await p.$('#instalar'), 'Android recién llegado: sin tarjeta');
    await p.evaluate(() => Cuenta.hecho('v', 'prueba')); await p.waitForSelector('#instalar', { timeout: 3000 }).catch(() => {}); await foto(p, 'instalar-android');
    await p.click('#instalar summary').catch(() => {}); await p.click('#instalar [data-q=poner]').catch(() => {}); await p.waitForTimeout(200); bien(await p.evaluate(() => window.pedido === 1 && !document.querySelector('#instalar')), 'Android: «Instalar» abre lo del navegador y la tarjeta se va');
    await p.goto(p.url().replace(/profesor.*/, 'clases.html')); await p.click('.clase >> nth=0'); await p.waitForTimeout(800); await p.goBack(); await p.waitForTimeout(300); bien(!await abierto(p) && /clases/.test(p.url()), 'Clases: «atrás» cierra el vídeo'); await c.close();
  }
  {   // Teoría: atrás cierra el vídeo, luego la ficha
    const { c, p } = await abrir('Pixel 5', 'teoria.html'); await p.waitForTimeout(500); await p.evaluate(() => document.querySelector('#indice button[data-id], #indice [data-t], #lista button').click()); await p.waitForSelector('#ficha', { state: 'visible' });
    await p.click('#modos [data-m=video]'); await p.waitForTimeout(700); bien(await abierto(p), 'Teoría: se abre el vídeo'); await p.goBack(); await p.waitForTimeout(300);
    bien(!await abierto(p) && await p.isVisible('#ficha'), 'Teoría: el primer «atrás» cierra el vídeo'); await p.goBack(); await p.waitForTimeout(300); bien(await p.isVisible('#indice') && /teoria/.test(p.url()), 'Teoría: el segundo vuelve a la lista'); await c.close();
  }
  await nav.close(); srv.close(); console.log(fallos ? `${fallos} fallos` : 'App: todo bien.'); process.exit(fallos ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
