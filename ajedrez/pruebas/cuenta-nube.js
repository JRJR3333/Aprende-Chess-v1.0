// Las cuentas de principio a fin, en Chromium y con el emulador de Firebase (ver nube/LEEME.md):
//   npx firebase emulators:start --only auth,firestore --project demo-ajedrez      y en otra terminal
//   node ajedrez/pruebas/cuenta-nube.js [carpeta para capturas]
'use strict';
const assert = require('assert'), http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const RAIZ = path.join(__dirname, '../..'), FOTOS = process.argv[2], P = 'demo-ajedrez', TIPO = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.wasm': 'application/wasm', '.png': 'image/png', '.m4a': 'audio/mp4' };
const juego = (n, w, b) => ({ url: `https://www.chess.com/game/live/${n}`, end_time: Math.floor(Date.now() / 1000) - 86400 - n, time_class: 'rapid', rules: 'chess', white: { username: w, rating: 1476, result: 'win' }, black: { username: b, rating: 1450, result: 'resigned' },
  pgn: `[White "${w}"]\n[Black "${b}"]\n[Result "1-0"]\n[UTCDate "2026.12.20"]\n[UTCTime "10:00:0${n}"]\n[Link "https://www.chess.com/game/live/${n}"]\n\n1. e4 e5 2. Nf3 Nc6 3. d4 exd4 1-0` });
const NUBE = { proyecto: P, clave: 'prueba', registro: true };
(async () => {
  const srv = http.createServer((q, r) => { const f = path.join(RAIZ, decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/\/$/, '/index.html')); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'Content-Type': TIPO[path.extname(f)] || 'text/plain' }); r.end(e ? '' : d); }); }).listen(0);
  const base = `http://localhost:${srv.address().port}/`, nav = await chromium.launch(), errores = [], N = Date.now(), CLAVE = 'prueba-1234';
  let red = true;
  async function movil(conNube = true, registro = true) {   // un aparato nuevo
    const c = await nav.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
    await c.route('**/ajedrez/nube.js', r => r.fulfill({ contentType: 'text/javascript', body: 'self.NUBE = ' + JSON.stringify(conNube ? { ...NUBE, registro } : { proyecto: '', clave: '' }) }));
    const emu = puerto => async r => { if (!red) return r.abort(); const q = r.request(), u = new URL(q.url()), resp = await fetch(puerto === 9099 ? `http://127.0.0.1:9099/${u.host}${u.pathname}${u.search}` : `http://127.0.0.1:8080${u.pathname}${u.search}`, { method: q.method(), headers: { 'Content-Type': q.headers()['content-type'] || 'application/json', ...(q.headers().authorization ? { Authorization: q.headers().authorization } : {}) }, body: q.postData() || undefined }); r.fulfill({ status: resp.status, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: await resp.text() }); };
    await c.route(/(identitytoolkit|securetoken)\.googleapis\.com/, emu(9099)); await c.route(/firestore\.googleapis\.com/, emu(8080));
    await c.route(/api\.chess\.com/, r => { const m = /player\/([^/]+)(\/.*)?$/.exec(r.request().url()), u = m[1], k = m[2] || '', H = { 'Access-Control-Allow-Origin': '*' };
      if (u === 'noexiste') return r.fulfill({ status: 404, headers: H, json: {} });
      if (!k) return r.fulfill({ headers: H, json: { url: 'https://www.chess.com/member/' + (u === 'jugador7' ? 'Jugador7' : u) } });
      if (k === '/games/archives') return r.fulfill({ headers: H, json: { archives: [`https://api.chess.com/pub/player/${u}/games/2026/12`] } });
      if (k === '/stats') return r.fulfill({ headers: H, json: {} });
      return r.fulfill({ headers: H, json: { games: u === 'jugador7' ? [juego(1, 'Jugador7', 'ana'), juego(2, 'Jugador7', 'luis')] : u === 'pepe' ? [juego(3, 'pepe', 'luis')] : [juego(1, 'Jugador7', 'ana')] } }); });
    const p = await c.newPage(); p.on('pageerror', e => errores.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errores.push(m.text()); }); return p;
  }
  const foto = async (p, n) => { if (FOTOS) await p.screenshot({ path: path.join(FOTOS, n + '.png'), fullPage: false }); };
  const ve = (p, u) => p.goto(base + u, { waitUntil: 'load' }), ls = (p, k) => p.evaluate(k => JSON.parse(localStorage.getItem('arana.profesor.' + k)), k);
  const quieto = p => p.waitForFunction(() => Cuenta.estado() === 'bien'), partidas = async (p, n) => { await p.waitForFunction(n => document.querySelectorAll('.partida').length === n, n); };
  const verClase = (p, n) => p.evaluate(n => { const v = JSON.parse(localStorage.getItem('arana.profesor.clases') || '[]'); pon(VISTAS, [...v, n]); return lista(true); }, n);
  const crear = async (p, correo, chess) => { if (await p.locator('[data-m=crear]').getAttribute('aria-pressed') !== 'true') await p.click('[data-m=crear]'); await p.fill('#chess', chess); await p.fill('#correo', correo); await p.fill('#clave', CLAVE); await p.check('#edad'); await p.click('#bCorreo'); await p.waitForURL(/profesor\.html/); };
  const entrar = async (p, correo) => { await p.click('[data-m=entrar]'); await p.fill('#correo', correo); await p.fill('#clave', CLAVE); await p.click('#bCorreo'); await p.waitForURL(/profesor\.html/); };
  const salir = async p => { await ve(p, 'ajedrez/cuenta.html'); await p.click('#bSalir'); await p.waitForSelector('#vEntrar:not([hidden])'); };
  const bien = t => console.log('✓', t), uno = `uno${N}@ejemplo.com`, dos = `dos${N}@ejemplo.com`;

  const A = await movil(); await ve(A, ''); await A.waitForURL(/empezar\.html/); await foto(A, '1-bienvenida'); await ve(A, 'ajedrez/cuenta.html');
  await A.fill('#chess', 'noexiste'); await A.fill('#correo', uno); await A.fill('#clave', 'corta12'); await A.click('#bCorreo'); assert.ok(await A.evaluate(() => !document.querySelector('#clave').checkValidity() && !document.querySelector('#edad').checkValidity()));
  await assert.rejects(A.evaluate(() => Cuenta.registrar({ correo: 'x@ejemplo.com', clave: 'corta12' })), /8 caracteres/); bien('sin la edad o con una contraseña corta no se registra');
  await A.fill('#clave', CLAVE); await A.check('#edad'); await A.click('#bCorreo'); await A.waitForSelector('#dCorreo.error'); assert.match(await A.textContent('#dCorreo'), /no conoce/);
  await crear(A, uno, 'jugador7'); await partidas(A, 2); bien('se registra con correo y salen sus partidas'); await foto(A, '2-partidas');
  await ve(A, 'ajedrez/clases.html'); await A.waitForSelector('.clase'); await verClase(A, 5); await verClase(A, 6); assert.strictEqual(await A.locator('.clase.vista i').count(), 2); await foto(A, '3-clases');
  await A.waitForTimeout(1700); await quieto(A);
  await ve(A, 'ajedrez/teoria.html'); await A.evaluate(() => { apuntar('escalera', x => { x.visto = 1; x.ok.push(0); }); Partidas.guardarAnalisis({ id: 'an1', link: 'https://www.chess.com/game/live/1', jugada: 1766000000, fecha: 5, precision: 80, grave: 1, error: 1, imprecision: 0, causas: {} }); lista(); }); await foto(A, '4-teoria');
  await A.evaluate(() => Cuenta.sincronizar());

  const B = await movil(); await ve(B, 'ajedrez/clases.html'); await B.waitForSelector('.clase'); await verClase(B, 4);   // sin cuenta también se puede ver
  await ve(B, 'ajedrez/cuenta.html'); await entrar(B, uno); await partidas(B, 2); await quieto(B);
  assert.deepStrictEqual(await ls(B, 'clases'), [4, 5, 6]); assert.deepStrictEqual((await ls(B, 'teoria')).escalera, { visto: 1, ok: [0] }); assert.strictEqual((await B.evaluate(() => Partidas.analisis())).length, 1); assert.strictEqual((await ls(B, 'usuario')).chesscom, 'Jugador7');
  bien('en otro aparato sale su avance, sumado al que ya tenía');
  await ve(A, 'ajedrez/clases.html'); await A.waitForFunction(() => document.querySelectorAll('.clase.vista').length === 3); bien('y vuelve al primero');

  await salir(A); assert.strictEqual(await ls(A, 'clases'), null); await foto(A, '5-salir'); await crear(A, dos, 'ana'); await partidas(A, 1); assert.strictEqual(await ls(A, 'clases'), null); assert.strictEqual((await A.evaluate(() => Partidas.analisis())).length, 0);
  assert.match(await A.textContent('.partida'), /Perdí/);   // la misma partida, vista desde el otro lado
  await ve(A, 'ajedrez/clases.html'); await A.waitForSelector('.clase'); await verClase(A, 1); bien('otra cuenta en el mismo aparato empieza de cero');
  await salir(A); await entrar(A, uno); assert.deepStrictEqual(await ls(A, 'clases'), [4, 5, 6]); await salir(A); await entrar(A, dos); assert.deepStrictEqual(await ls(A, 'clases'), [1]); bien('cada cuenta recupera lo suyo');

  const robo = await A.evaluate(async ([P, otro]) => { const s = Object.values(JSON.parse(localStorage.getItem('arana.profesor.sesion')))[0], r = await fetch(`https://firestore.googleapis.com/v1/projects/${P}/databases/(default)/documents/usuarios/${otro}`, { headers: { Authorization: 'Bearer ' + s.idt } }); return r.status; }, [P, await B.evaluate(() => Cuenta.activa())]);
  assert.strictEqual(robo, 403); bien('nadie puede leer lo de otro');

  red = false; await ve(B, 'ajedrez/clases.html'); await B.waitForSelector('.clase'); await verClase(B, 2); await B.waitForFunction(() => Cuenta.estado() === 'red'); red = true; await B.evaluate(() => dispatchEvent(new Event('online'))); await quieto(B);
  // el permiso dura una hora: al caducar se renueva solo
  await B.evaluate(() => { const s = JSON.parse(localStorage.getItem('arana.profesor.sesion')); for (const k in s) s[k].exp = 0; localStorage.setItem('arana.profesor.sesion', JSON.stringify(s)); }); await verClase(B, 3); await B.waitForTimeout(1700); await quieto(B);
  await salir(A); await entrar(A, uno); assert.deepStrictEqual(await ls(A, 'clases'), [2, 3, 4, 5, 6]); bien('sin conexión no se pierde nada, y la sesión se renueva sola');
  await Promise.all([ve(A, 'ajedrez/repertorio.html'), ve(B, 'ajedrez/teoria.html')]); await Promise.all([A.evaluate(() => { Cuenta.visto('rep:a'); return Cuenta.sincronizar(); }), B.evaluate(() => { Cuenta.visto('rep:b'); return Cuenta.sincronizar(); })]); await A.evaluate(() => Cuenta.sincronizar());
  assert.deepStrictEqual(Object.keys(await ls(A, 'vistos')).sort(), ['rep:a', 'rep:b']); bien('dos aparatos a la vez no se pisan');

  // sus datos: lo de esta cuenta y nada de la otra. Y el correo sin confirmar se avisa
  await ve(A, 'ajedrez/cuenta.html'); await A.waitForSelector('#cConf:not([hidden])'); await A.click('details summary');
  { const [f] = await Promise.all([A.waitForEvent('download'), A.click('#bDatos')]), t = fs.readFileSync(await f.path(), 'utf8'), j = JSON.parse(t); assert.strictEqual(j.cuenta.correo, uno); assert.deepStrictEqual(j.avance.clases, [2, 3, 4, 5, 6]); assert.deepStrictEqual(j.nube.avance.v.clases, [2, 3, 4, 5, 6]); assert.strictEqual(j.analisis.length, 1); assert.strictEqual(Object.values(j.nube.analisis).flatMap(x => Object.keys(x)).length, 1); assert.ok(!t.includes(dos) && !/idt|refresh/i.test(t)); }
  bien('descarga sus datos y solo los suyos');
  await A.evaluate(() => Partidas.guardarEntero('https://www.chess.com/game/live/22026.12.20', { x: 1 }));
  await A.evaluate(async () => { await Partidas.sincronizar('pepe'); await Partidas.guardarAnalisis({ id: 'p3', de: 'pepe', jugada: Date.UTC(2026, 11, 5) / 1000, fecha: 5 }); if (!(await Partidas.lista({})).some(p => p.url.endsWith('3'))) throw new Error('sin la de pepe'); });   // el usuario que tuvo antes esta cuenta

  // lo que hay en la nube, visto y cambiado por fuera de las reglas (el emulador deja con «owner»)
  const uid = await A.evaluate(() => Cuenta.activa()), DOC = `http://127.0.0.1:8080/v1/projects/${P}/databases/(default)/documents/usuarios/${uid}`, H = { Authorization: 'Bearer owner', 'Content-Type': 'application/json' };
  const crudo = async (t = '') => (await (await fetch(DOC + t, { headers: H })).json()).fields.datos.stringValue, enLaNube = async t => JSON.parse(await crudo(t)), pone = (s, t = '') => fetch(DOC + t, { method: 'PATCH', headers: H, body: JSON.stringify({ fields: { datos: { stringValue: s } } }) });
  const sinc = (p, ok = true) => p.evaluate(ok => Cuenta.sincronizar().then(() => true, () => false).then(r => { if (r !== ok) throw new Error('sincronizar: ' + Cuenta.estado()); }), ok);

  const nueva = await enLaNube(); nueva.v.perfil = { elo: 1200 }; nueva.t.perfil = 7; nueva.formato = 2; await pone(JSON.stringify(nueva));
  await A.evaluate(() => Cuenta.visto('rep:c')); await sinc(A); await A.evaluate(() => Cuenta.visto('rep:d')); await sinc(A); const tras = await enLaNube();
  assert.deepStrictEqual([tras.v.perfil, tras.t.perfil, tras.formato], [{ elo: 1200 }, 7, 2]); assert.ok(tras.v.vistos['rep:d']); assert.strictEqual(await ls(A, 'perfil'), null); bien('lo que guardó una versión más nueva no se pierde');

  const bueno = await crudo(); await pone(bueno.slice(0, 40)); await A.evaluate(() => Cuenta.visto('rep:e')); await sinc(A, false);
  assert.strictEqual(await crudo(), bueno.slice(0, 40)); assert.strictEqual(await A.evaluate(() => Cuenta.estado()), 'roto'); assert.ok((await ls(A, 'vistos'))['rep:e']);
  await pone(bueno); await sinc(A); assert.ok((await enLaNube()).v.vistos['rep:e']); bien('un avance ilegible no se pisa, y al arreglarse sigue');

  // los análisis, solo en las páginas con partidas.js. Un tramo ilegible no frena lo demás
  await ve(A, 'ajedrez/profesor.html'); await quieto(A); const T = '/analisis/2026-11-0', nov = Date.UTC(2026, 10, 5) / 1000, an = (id, mas) => A.evaluate(e => Partidas.guardarAnalisis(e), Object.assign({ id, jugada: nov, fecha: 5, precision: 80 }, mas));
  await an('n1', { rival: 'ana' }); await an('viejisimo', { jugada: Date.UTC(1851, 5, 21) / 1000 }); await sinc(A); assert.deepStrictEqual(await enLaNube(T), { n1: { id: 'n1', jugada: nov, fecha: 5, precision: 80 } }); assert.ok((await enLaNube('/analisis/2007-01-0')).viejisimo);
  await pone('{"n1":', T); await an('n2'); await an('otro', { jugada: nov + 15 * 86400 }); await sinc(A); assert.strictEqual(await crudo(T), '{"n1":'); assert.ok((await enLaNube('/analisis/2026-11-1')).otro); assert.strictEqual(await A.evaluate(() => Cuenta.estado()), 'parte');
  await pone('{}', T); await sinc(A); assert.deepStrictEqual(Object.keys(await enLaNube(T)).sort(), ['n1', 'n2']); assert.strictEqual(await A.evaluate(() => Cuenta.estado()), 'bien'); bien('un tramo ilegible no se pisa ni frena lo demás');

  // los nombres de rivales que ya se subieron se quitan una vez, sin tocar lo demás
  const con = await enLaNube(T); con.n1.rival = 'ana'; await pone(JSON.stringify(con), T); await A.evaluate(u => { const k = 'arana.profesor.sinc:' + u, s = JSON.parse(localStorage.getItem(k)); delete s.sinRival; localStorage.setItem(k, JSON.stringify(s)); }, uid);
  await sinc(A); delete con.n1.rival; assert.deepStrictEqual(await enLaNube(T), con); bien('el nombre del rival no queda en la nube');

  const escribe = (t, n) => A.evaluate(async ([P, uid, t, n]) => { const s = JSON.parse(localStorage.getItem('arana.profesor.sesion'))[uid], d = `projects/${P}/databases/(default)/documents`; return (await fetch(`https://firestore.googleapis.com/v1/${d}:commit`, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + s.idt }, body: JSON.stringify({ writes: [{ update: { name: `${d}/usuarios/${uid}${t}`, fields: { datos: { stringValue: 'x'.repeat(n) } } } }] }) })).status; }, [P, uid, t, n]);
  const X = '/analisis/2025-02-1', codigos = []; for (const [t, n] of [[X, 9e5], [X, 9e5 + 1], ['', 5e5 + 1], ['/analisis/loquesea', 1], ['/analisis/2006-12-2', 1], ['/analisis/2025-13-0', 1], ['/analisis/2025-02-3', 1], [`/analisis/${new Date().getFullYear() + 2}-01-0`, 1]]) codigos.push(await escribe(t, n));
  assert.deepStrictEqual(codigos, [200, 403, 403, 403, 403, 403, 403, 403]); await fetch(DOC + X, { method: 'DELETE', headers: H }); bien('las reglas ponen tope de tamaño y de nombre');

  await ve(B, 'ajedrez/clases.html'); await quieto(B);   // B sigue dentro mientras A borra la cuenta
  await ve(A, 'ajedrez/cuenta.html'); await A.waitForSelector('#av li'); await A.waitForTimeout(500); await foto(A, '6-cuenta'); await A.click('details summary'); await A.fill('#claveB', 'otra-cosa'); await A.click('#fBorrar button'); await A.waitForSelector('#dBorrar.error');
  await A.fill('#claveB', CLAVE); await A.click('#fBorrar button'); await A.waitForSelector('#vEntrar:not([hidden])'); await A.click('[data-m=entrar]'); await A.fill('#correo', uno); await A.fill('#clave', CLAVE); await A.click('#bCorreo'); await A.waitForSelector('#dCorreo.error'); bien('borrar la cuenta la borra');
  { const q = await A.evaluate(async uno => ({ ls: JSON.stringify(Object.entries(localStorage)).includes(uno), ps: (await Partidas.lista({})).map(p => p.url.slice(-1)), pgn: await Partidas.pgn('https://www.chess.com/game/live/2'), an: await Partidas.entero('https://www.chess.com/game/live/22026.12.20') }), uno);
    assert.deepStrictEqual(q, { ls: false, ps: ['1'], pgn: '', an: null }); bien('y no deja nada suyo aquí; la partida que también es de la otra cuenta se queda'); }
  await B.evaluate(() => Cuenta.visto('rep:z')); await sinc(B, false); assert.strictEqual(await B.evaluate(() => Cuenta.estado()), 'sesion'); assert.strictEqual((await fetch(DOC, { headers: H })).status, 404); bien('otro aparato no la vuelve a crear');

  // con el registro cerrado: no se crean cuentas, se entra con chess.com y quien ya tenía cuenta sigue entrando
  { const C = await movil(true, false); await ve(C, 'ajedrez/cuenta.html'); assert.ok(await C.isHidden('#fCorreo') && await C.isVisible('#fChess') && await C.isVisible('#bYa')); await foto(C, '8-sin-registro');
    await assert.rejects(C.evaluate(() => Cuenta.registrar({ correo: 'z@ejemplo.com', clave: 'prueba-1234' })), /no se pueden crear/);
    await ve(C, 'ajedrez/privacidad.html'); assert.ok(!/Firebase|Pendiente/.test(await C.innerText('main')));
    await ve(C, 'ajedrez/cuenta.html'); await C.click('#bYa'); assert.ok(await C.isHidden('#modos') && await C.isHidden('#cEdad')); await C.fill('#correo', dos); await C.fill('#clave', CLAVE); await C.click('#bCorreo'); await C.waitForURL(/profesor\.html/); assert.deepStrictEqual(await ls(C, 'clases'), [1]);
    await ve(C, 'ajedrez/privacidad.html'); assert.match(await C.innerText('main'), /Firebase/); bien('con el registro cerrado solo entra quien ya tenía cuenta'); }

  // sin Firebase todavía: perfiles de este aparato. Y lo que ya había antes de las cuentas sigue ahí
  const D = await movil(false); await ve(D, 'ajedrez/motor.js'); await D.evaluate(() => { localStorage.setItem('arana.profesor.clases', '[1,2,3]'); localStorage.setItem('arana.profesor.periodo', '"30"'); });
  await ve(D, ''); await D.waitForURL(/profesor\.html/); await D.waitForSelector('#avUsuario', { state: 'visible' }); assert.strictEqual(((await ls(D, 'usuario')) || {}).chesscom || '', ''); await D.fill('#avUsuario', 'jugador7'); await D.press('#avUsuario', 'Enter');
  await partidas(D, 2); assert.deepStrictEqual(await ls(D, 'clases'), [1, 2, 3]); bien('quien ya la usaba escribe su usuario una vez y conserva su avance');
  await D.evaluate(() => Partidas.guardarAnalisis({ id: 'viejo', fecha: 1 })); await ve(D, 'ajedrez/cuenta.html'); assert.ok(await D.isHidden('#fCorreo')); await foto(D, '7-sin-nube'); await D.fill('#soloChess', 'jugador7'); await D.click('#bChess'); await D.waitForURL(/profesor\.html/); await partidas(D, 2);
  assert.deepStrictEqual(await ls(D, 'clases'), [1, 2, 3]); assert.strictEqual((await D.evaluate(() => Partidas.analisis())).length, 1);
  await salir(D); await D.evaluate(() => Partidas.guardarAnalisis({ id: 'invitado', fecha: 1 })); await D.fill('#soloChess', 'ana'); await D.click('#bChess'); await D.waitForURL(/profesor\.html/); await partidas(D, 1); assert.strictEqual(await ls(D, 'clases'), null);
  await ve(D, 'ajedrez/cuenta.html'); await D.click('.otra'); await D.waitForURL(/profesor\.html/); await partidas(D, 2); assert.deepStrictEqual(await ls(D, 'clases'), [1, 2, 3]); assert.deepStrictEqual((await D.evaluate(() => Partidas.analisis())).map(e => e.id), ['viejo']); bien('perfiles de chess.com en un mismo aparato');
  // una copia descargada se carga en otro aparato, se suma a lo que hay y no se mezcla con la de otro usuario
  { await ve(D, 'ajedrez/cuenta.html'); await D.click('details summary'); const [f] = await Promise.all([D.waitForEvent('download'), D.click('#bDatos')]), copia = await f.path(), E = await movil(true, false);
    await ve(E, 'ajedrez/cuenta.html'); await E.evaluate(() => localStorage.setItem('arana.profesor.clases', '[3,7]')); await E.click('details summary'); const carga = async (a, sel) => { await E.setInputFiles('#fCopia', a); await E.waitForSelector('#dCargar.' + sel); };
    await carga({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{"a":1}') }, 'error'); assert.deepStrictEqual(await ls(E, 'clases'), [3, 7]);
    await carga(copia, 'bien'); assert.deepStrictEqual(await ls(E, 'clases'), [1, 2, 3, 7]); assert.deepStrictEqual((await E.evaluate(() => Partidas.analisis())).map(e => e.id), ['viejo']); assert.strictEqual((await E.evaluate(() => Cuenta.usuario())).toLowerCase(), 'jugador7'); await foto(E, '9-copia');
    await E.evaluate(() => Cuenta.ponUsuario('ana')); await carga(copia, 'error'); bien('una copia descargada se carga en otro aparato y se suma'); }
  assert.deepStrictEqual(errores, []); bien('sin errores en la consola'); await nav.close(); srv.close();
})().catch(e => { console.error('✗', e); process.exit(1); });
