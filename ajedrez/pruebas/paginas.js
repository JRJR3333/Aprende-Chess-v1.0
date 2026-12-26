// Abre todas las páginas en Chromium a 390×844: sin errores, sin archivos que falten y, tras la primera visita, también sin conexión o con el servidor caído.
//   node ajedrez/pruebas/paginas.js            las de esta carpeta
//   node ajedrez/pruebas/paginas.js --web URL  las publicadas
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const RAIZ = path.join(__dirname, '../..'), i = process.argv.indexOf('--web');
const TIPO = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.wasm': 'application/wasm', '.png': 'image/png', '.m4a': 'audio/mp4' };
const PAGINAS = fs.readdirSync(path.join(RAIZ, 'ajedrez')).filter(f => f.endsWith('.html')).sort();
(async () => {
  let caido = false;   // el servidor da errores, como en un fallo momentáneo
  const srv = http.createServer((q, r) => {
    if (caido) { r.writeHead(503); return r.end('error'); }
    const f = path.join(RAIZ, decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/\/$/, '/index.html'));
    fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'Content-Type': TIPO[path.extname(f)] || 'application/octet-stream' }); r.end(e ? '' : d); });
  });
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok));
  const base = i > 0 ? process.argv[i + 1].replace(/\/?$/, '/') : `http://localhost:${srv.address().port}/`, origen = new URL(base).origin;
  const nav = await chromium.launch(), fallos = [];
  const c = await nav.newContext({ viewport: { width: 390, height: 844 } });
  async function abrir(pagina, red, nota = '') {
    const p = await c.newPage(), mal = [], como = nota && ` (${nota})`;
    p.on('pageerror', e => mal.push(e.message));
    p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) mal.push(m.text()); });   // lo que no carga se mira abajo, con su nombre
    p.on('response', r => { if (r.url().startsWith(origen) && r.status() >= 400) mal.push(`${r.status()} ${new URL(r.url()).pathname}`); });
    p.on('requestfailed', r => { if (r.url().startsWith(origen) && !/ERR_ABORTED/.test((r.failure() || {}).errorText)) mal.push(`no carga ${new URL(r.url()).pathname}`); });
    try {
      await p.goto(base + 'ajedrez/' + pagina, { waitUntil: 'load', timeout: 30000 }); await p.waitForTimeout(1000);
      if ((await p.innerText('body')).trim().length < 100) mal.push('la página sale vacía');
      if (red && pagina === PAGINAS[0]) {   // que lo guardado para abrir sin conexión se guarde entero
        const listo = await p.evaluate(() => Promise.race([navigator.serviceWorker.ready.then(() => true), new Promise(ok => setTimeout(() => ok(false), 30000))]));
        if (!listo) mal.push('sw.js no se instala: ¿falta algún archivo de FILES?');
      }
    } catch (e) { mal.push(e.message.split('\n')[0]); }
    await p.close(); console.log(mal.length ? '✗' : '✓', pagina + como, mal.join(' · ')); fallos.push(...mal);
  }
  for (const p of PAGINAS) await abrir(p, true);
  if (i < 0) { caido = true; for (const p of PAGINAS) await abrir(p, false, 'con el servidor caído'); caido = false; }
  await c.setOffline(true); for (const p of PAGINAS) await abrir(p, false, 'sin conexión');
  await nav.close(); srv.close(); if (fallos.length) process.exit(1);
  console.log(`paginas: las ${PAGINAS.length} bien, con y sin conexión`);
})().catch(e => { console.error('✗', e); process.exit(1); });
