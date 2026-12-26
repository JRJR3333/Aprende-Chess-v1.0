// Que la app no le hable a una persona de las partidas de otra (1.6.0): node ajedrez/pruebas/general.js [carpeta para capturas]
// Primero los textos (general.js), y después las páginas en Chromium con y sin la cuenta del jugador de las partidas (aquí, «prueba»).
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), { chromium, devices } = require('playwright');
const RAIZ = path.join(__dirname, '..', '..'), A = path.join(__dirname, '..'), FOTOS = process.argv[2], G = require('../general.js'), TIPO = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.wasm': 'application/wasm', '.m4a': 'audio/mp4', '.css': 'text/css' };
let fallos = 0; const bien = (si, m) => { console.log(si ? '✓' : '✗', m); if (!si) fallos++; };
/* Frases que solo valen para él */
const SUYAS = /ya (lo )?juegas?\b|elegiste|te costaron|que no viste:|\bsacas (el|solo el) (\d|sesenta)|\bsaca el \d+ %|\bvas al\b|\bte va\b(?! (a|la|muy lejos)\b)|(?<!no hay )partidas suyas|Te lo han jugado|Tú lo has jugado|más te (juegan|cuesta|molesta|ayuda)|te lo juegan|ya te funciona|ya se te da|tu clase|tu Caro|tu propia Caro|tu Escocesa|sueles (sacar|jugar)|2\.Cf3 de siempre|sale de tus partidas|(gana|repite) en tus partidas|mitad de tus partidas|puntos sacas|has probado de todo|Clase \d+ · Tus partidas|\bJuan\b/i, ROTULOS = /TU FALLO|TU JUGADA/;
const hallar = (x, d = '', v = []) => { if (typeof x === 'string') { const m = x.match(SUYAS) || x.match(ROTULOS); if (m) v.push(`${d}: ${m[0]} ← ${x.slice(0, 90)}`); } else if (x && typeof x === 'object') for (const k in x) hallar(x[k], d + '/' + k, v); return v; };
const lee = f => JSON.parse(fs.readFileSync(path.join(A, f), 'utf8')), nada = (v, m) => { bien(!v.length, m); v.slice(0, 12).forEach(x => console.log('   ', x)); };

/* ───── Los textos ───── */
const { APERTURAS } = require('../repertorio/lineas.js'), { TEMAS } = require('../teoria/temas.js'), ix = lee('clases/indice.json'), usados = new Set();
const ap = G.copia(APERTURAS, usados), te = G.copia(TEMAS, usados), ver = G.clases(ix), videos = ver.map(c => { const C = lee(`clases/${String(c.n).padStart(2, '0')}.json`); G.copia(C, usados); return G.video(C, c.titulo); });
nada(hallar(ap, 'repertorio'), 'repertorio: ningún texto suyo'); nada(hallar(te, 'teoria'), 'teoría: ningún texto suyo');
nada(hallar(ver.map(c => Object.assign({}, c, { nombre: c.nombre })), 'indice'), 'lista de clases: ningún texto suyo'); nada(hallar(videos, 'clases').filter(x => !/\/general\//.test(x)), 'vídeos de las clases: ningún rótulo suyo');
nada(hallar(fs.readdirSync(path.join(A, 'teoria')).filter(f => f.endsWith('.json')).map(f => G.video(lee('teoria/' + f))), 'teoria/json'), 'vídeos de la teoría: ningún rótulo suyo');
nada(G.TEXTOS.filter(([k]) => !usados.has(k)).map(([k]) => k), 'todos los textos generales se usan (si no, el original ha cambiado: actualice general.js)');
const marcas = s => s.replace(/[^|*]/g, ''), dif = []; (function par(a, b, d) { if (typeof a === 'string') { if (a !== b && !a.includes('{') && marcas(a) !== marcas(b)) dif.push(`${d}: ${a.slice(0, 60)}`); } else if (a && typeof a === 'object') for (const k in a) par(a[k], b[k], d + '/' + k); })(TEMAS, te, 'teoria');
nada(dif, 'los textos generales conservan | y *');
bien(ap.every((a, i) => a.id === APERTURAS[i].id && a.lineas.length === APERTURAS[i].lineas.length && a.lineas.every((l, k) => l[1].replace(/\{[^}]*\}/g, '') === APERTURAS[i].lineas[k][1].replace(/\{[^}]*\}/g, ''))) && ap.every(a => a.mapa.every(f => a.lineas.some(l => l[0] === f[3]))), 'mismas aperturas, líneas y jugadas, en el mismo orden');
const nueva = G.clases([{ n: 99, tema: 'Tus partidas', titulo: 'Clase 99 · Tus partidas', nombre: 'El fallo que te costó' }])[0]; bien(nueva.nombre === 'Partidas comentadas' && !!nueva.aviso, 'una clase nueva sin marcar no enseña el texto personal');

/* ───── Las páginas ───── */
const huella = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return h; };
const srv = http.createServer((q, r) => { const f = path.join(RAIZ, decodeURIComponent(new URL(q.url, 'http://x').pathname)); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } if (f.endsWith('/general.js')) d = String(d).replace(/HUELLA = \d+/, 'HUELLA = ' + huella('prueba')); r.writeHead(200, { 'content-type': TIPO[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
(async () => {
  await new Promise(ok => srv.listen(0, ok)); const B = `http://localhost:${srv.address().port}/ajedrez/`, nav = await chromium.launch();
  const abrir = async usuario => {
    const { defaultBrowserType, ...o } = devices['iPhone 13'], c = await nav.newContext({ ...o, serviceWorkers: 'block' }), p = await c.newPage(); p.on('pageerror', e => bien(false, 'error en la página: ' + e.message));
    await c.route('**/api.chess.com/**', r => r.abort()); await p.goto(B + 'cuenta.html'); await p.evaluate(u => { if (u) localStorage.setItem('arana.profesor.usuario', JSON.stringify(u)); }, usuario); return { c, p };
  };
  const texto = (p, s) => p.innerText(s || 'main'), foto = (p, n) => FOTOS && p.screenshot({ path: path.join(FOTOS, n + '.png') }), limpio = (t, m) => nada(hallar(t), m);
  const clases = async (p, q) => { await p.goto('about:blank'); await p.goto(B + 'clases.html' + (q || '')); await p.waitForSelector('.clase'); };
  const recorrer = async (p, m) => {   // las tres secciones, con sus fichas y los guiones que se hacen en el aparato
    await clases(p); let t = await texto(p); limpio(t, `${m}: Clases`); bien(await p.locator('.clase').count() === ver.length && !/Cada día llega/.test(t), `${m}: salen ${ver.length} clases y sin prometer una al día`); bien((t.match(/jugador de nivel intermedio/g) || []).length === ix.filter(c => c.comentada).length, `${m}: aviso en las partidas comentadas`);
    await p.goto(B + 'repertorio.html'); await p.waitForSelector('[data-ap]'); t = await texto(p); await p.evaluate(() => __repertorio.verOtras()); t += await texto(p); bien(/Repertorio principal/.test(t), `${m}: «Repertorio principal»`);
    limpio(t + await p.evaluate(() => __repertorio.APS().map(a => { __repertorio.verAp(a.id); return ['#vAp', '#hApF', '#lSirve'].map(s => document.querySelector(s).textContent).join('\n'); }).join('\n')), `${m}: Repertorio y sus ${APERTURAS.length} aperturas`);
    limpio(await p.evaluate(() => __repertorio.APS().map(a => [Repertorio.guionResumen(a), ...a.lineas.map(l => Repertorio.guionLinea(a, l))])), `${m}: vídeos del repertorio`);
    await p.goto(B + 'teoria.html'); await p.waitForSelector('.tema'); await p.waitForTimeout(300);
    limpio(await texto(p) + await p.evaluate(async () => { let s = ''; for (const t of Teoria.TEMAS) { await __teoria.abrir(t.id); s += document.querySelector('#ficha').innerText; if (t.escenas) for (const x of __teoria.pasos.P) s += '\n' + [x.e.truco, x.e.titulo, x.e.fijate, x.g.voz, JSON.stringify(x.g.lista || '')].join('\n'); if (t.mapa) { __teoria.poner('mapa'); s += document.querySelector('#ficha').innerText; for (let i = 0; i < t.mapa.filas.length; i++) { __teoria.mapa.ver(i); s += document.querySelector('#ficha').innerText; } } } return s; }), `${m}: Teoría, paso a paso y mapas`);
  };
  { const { c, p } = await abrir(null); await recorrer(p, 'sin cuenta'); await c.close(); }
  { const { c, p } = await abrir({ chesscom: 'Otra' }); await recorrer(p, 'otro usuario');
    await clases(p); await foto(p, 'clases'); await p.goto(B + 'repertorio.html?ap=escocesa'); await p.waitForSelector('#aClase', { state: 'attached' }); await p.click('#aMas'); bien(/A ratos, la voz/.test(await texto(p, '#hAp')), 'Repertorio: aviso bajo la clase 4'); await foto(p, 'repertorio');
    await p.goto(B + 'repertorio.html?ap=contra-d4'); await p.waitForTimeout(400); bien(!await p.$('#aClase'), 'Repertorio: sin botón a una clase escondida');
    await p.goto(B + 'teoria.html?t=caro'); await p.waitForSelector('#aviso', { state: 'visible' }); await foto(p, 'teoria'); bien(true, 'Teoría: aviso en la ficha de la Caro-Kann');
    await clases(p, '?n=1'); bien(/Esa clase no está disponible/.test(await texto(p)) && !await p.evaluate(() => Visor.abierto()), 'enlace a la clase 1: la lista, con su mensaje');
    await clases(p, '?n=5'); await p.waitForFunction(() => { const e = Visor.estado(); return e && /jugador de nivel intermedio/.test(e.aviso); }, null, { timeout: 30000 }).catch(() => {}); const e = await p.evaluate(() => Visor.estado());
    bien(e && e.parado && e.t < .1 && /intermedio/.test(e.aviso), 'enlace a la clase 5: parado y con el aviso'); await foto(p, 'enlace'); await p.click('#visor .vs-play'); await p.waitForTimeout(1200); const f = await p.evaluate(() => Visor.estado()); bien(f && !f.aviso && !f.parado, '…y al darle a reproducir, empieza sin el aviso');
    // llega su usuario con el vídeo abierto: espera a que se cierre
    await p.evaluate(() => { localStorage.setItem('arana.profesor.usuario', '{"chesscom":"PRUEBA"}'); window.vieja = 1; dispatchEvent(new Event('progreso')); }); await p.waitForTimeout(900); bien(await p.evaluate(() => window.vieja === 1 && Visor.abierto()), 'si cambia la cuenta con un vídeo abierto, no se corta');
    await p.click('#visor [data-q=x]'); await p.waitForFunction(() => !window.vieja && document.querySelectorAll('.clase').length, null, { timeout: 8000 }).catch(() => {}); bien(await p.locator('.clase').count() === ix.length || await p.evaluate(() => Visor.abierto()), '…y al cerrarlo, sale su versión'); await c.close(); }
  { const { c, p } = await abrir({ lichess: 'prueba' }); await clases(p); bien(await p.locator('.clase').count() === ver.length, 'solo Lichess: versión general'); await c.close(); }
  for (const u of ['prueba', 'Prueba']) { const { c, p } = await abrir({ chesscom: u }); await clases(p); const t = await texto(p);
    bien(await p.locator('.clase').count() === ix.length && ix.every(x => t.includes(x.titulo) && t.includes(x.nombre.split(':')[0])) && !/nivel intermedio|A ratos/.test(t), `«${u}»: las ${ix.length} clases como siempre, sin avisos`);
    await p.goto(B + 'repertorio.html'); await p.waitForSelector('[data-ap]'); await p.evaluate(() => __repertorio.verOtras()); bien(/Repertorio fijo/.test(await texto(p)) && await p.evaluate(() => __repertorio.APS().every((a, i) => a.por === RepertorioLineas.APERTURAS[i].por)), `«${u}»: el repertorio de siempre`); await p.goto(B + 'teoria.html?t=caro'); await p.waitForSelector('#ficha', { state: 'visible' }); bien(!await p.isVisible('#aviso') && /es tu defensa/.test(await texto(p)), `«${u}»: la teoría de siempre`);
    await p.evaluate(() => localStorage.setItem('arana.profesor.usuario', '{"chesscom":"Otra"}')); await p.goto(B + 'cuenta.html'); await p.goto(B + 'teoria.html?t=caro'); await p.waitForSelector('#aviso', { state: 'visible' }).catch(() => {}); bien(/defensa sólida/.test(await texto(p)), 'al cambiar de cuenta no queda nada de la otra'); await c.close(); }
  await nav.close(); srv.close(); console.log(fallos ? `${fallos} fallos` : 'General: todo bien.'); process.exit(fallos ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
