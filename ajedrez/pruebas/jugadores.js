// Dos personas en un aparato, en Chromium y sin internet: los fallos, el Elo y el avance de una no salen a la otra, y no se borra nada.
// node ajedrez/pruebas/jugadores.js
'use strict';
const assert = require('assert'), http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const RAIZ = path.join(__dirname, '../..'), TIPO = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.wasm': 'application/wasm', '.png': 'image/png' };
const bien = t => console.log('✓', t), H = { 'Access-Control-Allow-Origin': '*' };
const juego = (n, w, b) => ({ url: `https://www.chess.com/game/live/${n}`, end_time: Math.floor(Date.now() / 1000) - 86400 - n, time_class: 'rapid', rules: 'chess', white: { username: w, rating: 1476, result: 'win' }, black: { username: b, rating: 1450, result: 'resigned' },
  pgn: `[White "${w}"]\n[Black "${b}"]\n[Result "1-0"]\n[UTCDate "2026.12.20"]\n[UTCTime "10:00:0${n}"]\n[Link "https://www.chess.com/game/live/${n}"]\n\n1. e4 e5 2. Nf3 Nc6 3. d4 exd4 1-0` });
(async () => {
  const srv = http.createServer((q, r) => { const f = path.join(RAIZ, decodeURIComponent(new URL(q.url, 'http://x').pathname)); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'Content-Type': TIPO[path.extname(f)] || 'application/octet-stream' }); r.end(e ? '' : d); }); }).listen(0); await new Promise(ok => srv.on('listening', ok));
  const base = `http://localhost:${srv.address().port}/ajedrez/`, nav = await chromium.launch(), errores = [];
  const c = await nav.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
  await c.route(/googleapis\.com/, r => r.abort());
  await c.route(/api\.chess\.com/, r => { const [, u, k = ''] = /player\/([^/]+)(\/.*)?$/.exec(r.request().url()); return r.fulfill({ headers: H, json: !k ? { url: 'x/' + u } : k === '/stats' ? (u === 'ana' ? { chess_rapid: { last: { rating: 1200 }, record: { win: 1 } } } : {}) : /archives/.test(k) ? { archives: u === 'ana' ? ['https://api.chess.com/pub/player/ana/games/2099/12'] : [] } : { games: [juego(1, 'Ana', 'pepe'), juego(2, 'pepe', 'Ana')] } }); });
  const p = await c.newPage(); p.on('pageerror', e => errores.push(e.message)); const ls = k => p.evaluate(k => JSON.parse(localStorage.getItem('arana.profesor.' + k)), k), ve = s => p.isVisible(s);

  // sin cuenta ve clases; otra persona entra con chess.com y dice que ese avance no es suyo
  await p.goto(base + 'clases.html'); await p.evaluate(() => { pon(VISTAS, [1, 2]); });
  await p.goto(base + 'cuenta.html'); assert.ok(await ve('#cLlevar2')); await p.uncheck('#llevar2'); await p.fill('#soloChess', 'ana'); await p.click('#bChess'); await p.waitForURL(/profesor\.html/); assert.strictEqual(await ls('clases'), null);
  await p.goto(base + 'cuenta.html'); await p.click('#bSalir'); await p.waitForSelector('#vEntrar:not([hidden])'); assert.deepStrictEqual(await ls('clases'), [1, 2]); bien('entrar con chess.com pregunta; si dice que no, el avance se queda en su sitio');
  await p.fill('#soloChess', 'eva'); await p.click('#bChess'); await p.waitForURL(/profesor\.html/); assert.deepStrictEqual(await ls('clases'), [1, 2]); bien('si dice que sí, se lo lleva');
  await p.goto(base + 'cuenta.html'); await p.click('#bSalir'); await p.waitForSelector('#vEntrar:not([hidden])'); assert.ok(!await ve('#cLlevar2')); bien('sin avance, no pregunta');

  // dos usuarios en la misma cuenta
  const pone = async u => { if (await ve('#volver')) await p.click('#volver'); await p.waitForTimeout(100); await p.evaluate(() => usarOtra()); await p.fill('#usuario', u); await p.click('#bTraer'); };
  await p.locator('.otra', { hasText: 'ana' }).click(); await p.waitForURL(/profesor\.html/); await p.click('[data-tab=partidas]'); await p.waitForFunction(() => document.querySelectorAll('.partida').length === 2 && !document.querySelector('#stats').classList.contains('oculto'));
  // un análisis de antes, que no dice de quién es, y uno nuevo de verdad con Stockfish
  await p.evaluate(() => Partidas.guardarAnalisis({ id: 'viejo', link: 'https://www.chess.com/game/live/2', jugada: Date.now() / 1000 - 86402, fecha: 1, rival: 'pepe', precision: 70, grave: 2, error: 0, imprecision: 0, ritmo: 'rapid', causas: { 'mate-permitido': 2 } }));
  await p.locator('.partida').first().click(); await p.waitForSelector('#aRes', { timeout: 60000 }); await p.reload(); await p.waitForFunction(() => /2 partidas analizadas/.test(document.querySelector('#hLista').textContent)); assert.match(await p.textContent('#hLista'), /Elo 1200/); bien('lo analizado antes sigue saliendo, y se apunta de quién es');
  await p.locator('.partida').first().click(); await p.waitForSelector('#aRes', { timeout: 60000 });
  await pone('luis'); await p.waitForFunction(() => /No hay partidas nuevas/.test(document.querySelector('#msg').textContent)); for (const s of ['#cuesta1 a', '#ficha', '#ahora', '.partida']) assert.ok(!await ve(s), s + ' sigue a la vista'); const quitados = () => p.evaluate(() => ['#hist', '#stats'].every(s => document.querySelector(s).classList.contains('oculto'))); assert.ok(await quitados());
  await p.goto(base + 'aprender.html'); await p.waitForTimeout(400); assert.strictEqual(await p.evaluate(() => analisis.length), 0); await p.goto(base + 'profesor.html'); await p.waitForTimeout(500); await p.evaluate(() => pintarAvance()); assert.match(await p.locator('#av li').last().textContent(), /analizadas0/);
  assert.ok(await quitados()); await p.click('[data-tab=partidas]'); bien('al cambiar de usuario no queda nada del anterior, tampoco en Aprender ni al volver a abrir');
  await pone('ANA'); await p.waitForFunction(() => /2 partidas analizadas/.test(document.querySelector('#hLista').textContent)); await p.waitForSelector('#stats:not(.oculto)', { state: 'attached' }); await p.locator('.partida').first().click(); await p.waitForSelector('#aRes', { timeout: 60000 }); assert.strictEqual(await p.locator('#ficha .oculto:not(#aOtra):not(#bPuzles)').count(), 0); await p.click('#volver'); bien('al volver, reaparece lo suyo, también dentro de una partida');
  // cambiar mientras se analiza: el resultado no se apunta a otro
  await p.evaluate(() => { Partidas.guardarEntero = async () => {}; Partidas.entero = async () => null; }); await p.locator('.partida').nth(1).click(); await pone('luis'); await p.waitForTimeout(2500); assert.ok(!await ve('#ficha')); assert.deepStrictEqual(await p.evaluate(async () => (await Partidas.analisis()).map(e => e.de)), ['ana', 'ana']); bien('cambiar a mitad de un análisis no lo apunta a otro');
  assert.deepStrictEqual(errores, []); await nav.close(); srv.close();
})().catch(e => { console.error('✗', e); process.exit(1); });
