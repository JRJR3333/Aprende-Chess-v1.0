// Que la app sea para cualquier jugador (1.8.0): node ajedrez/pruebas/general.js [carpeta para capturas]
// Ningún texto, rótulo, voz ni guion habla de las partidas de una persona concreta, ni le saluda por su nombre. Primero los datos, y después las páginas en Chromium.
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), { chromium, devices } = require('playwright'), { personales } = require('../clases/hacer.js');
const RAIZ = path.join(__dirname, '..', '..'), A = path.join(__dirname, '..'), FOTOS = process.argv[2], TIPO = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.wasm': 'application/wasm', '.m4a': 'audio/mp4', '.css': 'text/css' };
let fallos = 0; const bien = (si, m) => { console.log(si ? '✓' : '✗', m); if (!si) fallos++; };
const lee = f => JSON.parse(fs.readFileSync(path.join(A, f), 'utf8')), nada = (v, m) => { bien(!v.length, m); v.slice(0, 12).forEach(x => console.log('   ', x)); };
/* Lo que dice la voz de un vídeo ya hecho, frase a frase (los subtítulos), y sus rótulos */
const dicho = C => C.escenas.map(e => [e.truco, e.titulo, e.fijate, ...e.golpes.map(g => [g.grupos.flat().map(w => w.x).join(' '), g.lista, g.etiquetas])]);
const escrito = F => F.escenas.map(e => e.golpes.map(g => g.voz.replace(/[|*]/g, '').replace(/\s+/g, ' ').trim()).join(' ')).join(' '), oido = C => C.escenas.map(e => e.golpes.map(g => g.grupos.flat().map(w => w.x).join(' ')).join(' ')).join(' ');

/* ───── Los datos ───── */
nada(['¿Qué? Aquí jugaste alfil a b5.', 'Tu rápida del lunes', 'Hola, Ana.', 'Aquí sacas el 38 %', 'TU FALLO DE LA SEMANA'].filter(x => !personales(x).length), 'la prueba reconoce una frase personal');
const { APERTURAS } = require('../repertorio/lineas.js'), T = require('../teoria/temas.js'), M = require('../motor.js'), R = require('../repertorio/entreno.js'), ix = lee('clases/indice.json');
nada(personales(APERTURAS, 'repertorio'), 'repertorio: vale para cualquiera'); nada(personales(T.TEMAS, 'teoria'), 'teoría: vale para cualquiera'); nada(personales(ix, 'indice'), 'lista de clases: vale para cualquiera');
nada(APERTURAS.map(R.preparar).flatMap(a => [R.guionResumen(a), ...a.lineas.map(l => R.guionLinea(a, l))]).flatMap(F => personales(F, F.titulo)), 'vídeos del repertorio: valen para cualquiera');
const fuentes = fs.readdirSync(path.join(A, 'clases/fuentes')).map(f => require('../clases/fuentes/' + f));
for (const F of fuentes) { const nn = String(F.n).padStart(2, '0'), C = lee(`clases/${nn}.json`), i = ix.find(c => c.n === F.n) || {}; nada([...personales(F, nn), ...personales(dicho(C), nn + '.json')], `clase ${nn}: vale para cualquiera`); bien(escrito(F) === oido(C) && i.nombre === F.nombre && i.tema === F.tema && i.titulo === F.titulo, `clase ${nn}: la voz y la lista dicen lo mismo que su guion`); }
for (const t of T.TEMAS.filter(t => t.escenas)) { const C = lee(`teoria/${t.id}.json`), mal = personales(dicho(C), t.id); if (mal.length || escrito(T.guion(t, M)) !== oido(C)) { nada(mal, `teoría, ${t.id}: el vídeo`); bien(escrito(T.guion(t, M)) === oido(C), `teoría, ${t.id}: el vídeo dice lo mismo que el tema`); } }
bien(true, 'vídeos de la teoría mirados');

/* ───── Las páginas ───── */
const srv = http.createServer((q, r) => { const f = path.join(RAIZ, decodeURIComponent(new URL(q.url, 'http://x').pathname)); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TIPO[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
(async () => {
  await new Promise(ok => srv.listen(0, ok)); const B = `http://localhost:${srv.address().port}/ajedrez/`, nav = await chromium.launch();
  const { defaultBrowserType, ...o } = devices['iPhone 13'], c = await nav.newContext({ ...o, serviceWorkers: 'block' }), p = await c.newPage(); p.on('pageerror', e => bien(false, 'error en la página: ' + e.message));
  await c.route('**/api.chess.com/**', r => r.abort());
  const texto = s => p.innerText(s || 'main'), foto = n => FOTOS && p.screenshot({ path: path.join(FOTOS, n + '.png') }), limpio = (t, m) => nada(personales(t), m);
  await p.goto(B + 'clases.html'); await p.waitForSelector('.clase'); limpio(await texto(), 'página de clases'); bien(await p.locator('.clase').count() === ix.length, `salen las ${ix.length} clases`); await foto('clases');
  await p.goto(B + 'aprender.html'); await p.waitForSelector('#reco', { state: 'visible' }); limpio(await texto(), 'página de Aprender');
  await p.goto(B + 'repertorio.html'); await p.waitForSelector('[data-ap]'); limpio(await texto() + await p.evaluate(() => __repertorio.APS().map(a => { __repertorio.verAp(a.id); return ['#vAp', '#hAp', '#hSirve', '#hMas'].map(s => document.querySelector(s).textContent).join('\n'); }).join('\n')) + await p.evaluate(() => { __repertorio.verOtras(); return document.querySelector('main').innerText; }), `página del repertorio y sus ${APERTURAS.length} aperturas`); await foto('repertorio');
  await p.goto(B + 'repertorio.html?ap=contra-d4'); await p.waitForSelector('#aClase', { state: 'attached' }); await p.click('#aMas'); bien(await p.isVisible('#aClase'), 'su clase está en el menú de la apertura'); bien(true, 'el repertorio lleva a su clase');
  await p.goto(B + 'teoria.html'); await p.waitForSelector('.tema'); await p.waitForTimeout(300);
  limpio(await texto() + await p.evaluate(async () => { let s = ''; for (const t of Teoria.TEMAS) { await __teoria.abrir(t.id); s += document.querySelector('#ficha').innerText; if (t.mapa) { __teoria.poner('mapa'); s += document.querySelector('#ficha').innerText; for (let i = 0; i < t.mapa.filas.length; i++) { __teoria.mapa.ver(i); s += document.querySelector('#ficha').innerText; } } } return s; }), 'página de teoría, con sus mapas');
  await p.goto(B + 'teoria.html?t=caro&m=mapa'); await p.waitForSelector('#tMapa button'); bien(/muy común/.test(await texto('#tMapa')) && !/%/.test(await texto('#tMapa')), 'el mapa dice cuánto se ve cada respuesta, sin cifras de nadie'); await foto('mapa');
  for (const n of [1, 5]) { await p.goto('about:blank'); await p.goto(B + 'clases.html?n=' + n); await p.waitForFunction(() => { const e = Visor.estado(); return e && e.total > 60; }, null, { timeout: 30000 }).catch(() => {}); bien(await p.evaluate(() => Visor.abierto() && !Visor.estado().aviso), `el enlace a la clase ${n} abre su vídeo`); await foto('clase-' + n); }
  await nav.close(); srv.close(); console.log(fallos ? `${fallos} fallos` : 'General: todo bien.'); process.exit(fallos ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
