/* La cuenta y el avance (1.2.0, lo pidió Juan): entrar con correo o con el usuario de chess.com, y que cada cuenta tenga su avance.
   Va antes que nav.js en cada página: las páginas leen localStorage al abrirse, y aquí ya está puesto el de la cuenta activa.
   - Las claves de siempre (arana.profesor.clases, .teoria…) son SIEMPRE las de la cuenta activa. Al cambiar de cuenta, las de la que
     sale se guardan en «arana.profesor.guardado:<id>» y vuelven cuando entra otra vez. No se cambian esos nombres.
   - Cuentas: «invitado» (sin cuenta), «cc:<usuario>» (solo chess.com: no hay contraseña, así que se queda en este aparato) y las de
     correo (su id de Firebase), que se guardan también en la nube (nube.js) y se unen con lo de los demás aparatos.
   - Al unir no gana el último: se suman los vídeos, los ejercicios y las tarjetas de los dos lados (fundir).
   Las páginas avisan con Cuenta.cambio(clave) al guardar, y escuchan el evento «progreso» por si llega algo de otro aparato.
   Funciona en el navegador (self.Cuenta) y en Node (solo fundir y tramoDe). */
(function (root) {
'use strict';
const PRE = 'arana.profesor.', REG = PRE + 'cuenta', SES = PRE + 'sesion', FOTO = PRE + 'guardado:', SINC = PRE + 'sinc:';
const NUBE_CLAVES = ['usuario', 'fuente', 'prof', 'periodo', 'ritmo', 'stats', 'clases', 'teoria', 'teoria.grupo', 'repertorio', 'repertorio.ritmo', 'vistos', 'dias', 'segundos'];
const DE_CUENTA = [...NUBE_CLAVES, 'historial'];   // historial: los análisis de antes de la 0.66.0, no se sube tal cual

/* ───── Unir dos avances: { v: { clave: valor }, t: { clave: cuándo se cambió } } ───── */
const DIAS = [0, 1, 3, 7, 16, 35], practicada = c => c.t - DIAS[c.c] * 864e5;   // cuándo se practicó una tarjeta (repertorio/entreno.js)
const union = (a, b) => [...new Set([...(a || []), ...(b || [])])].sort((x, y) => x - y);
const UNIR = {
  // dias: { 'AAAA-MM-DD': [lo que hizo] }, y 1 en los de hace más de un mes. segundos: { vídeo: [por dónde va, cuándo] }
  dias: (a, b) => { const r = Object.assign({}, b, a); for (const k in b) if (a[k]) r[k] = a[k] === 1 || b[k] === 1 ? 1 : [...new Set([...a[k], ...b[k]])].sort(); return r; },
  segundos: (a, b) => { const r = Object.assign({}, a); for (const k in b) if (!r[k] || b[k][1] > r[k][1] || (b[k][1] === r[k][1] && b[k][0] > r[k][0])) r[k] = b[k]; return r; },
  clases: union,
  vistos: (a, b) => { const r = Object.assign({}, b, a); for (const k in b) if (a[k]) r[k] = Math.min(a[k], b[k]); return r; },
  teoria: (a, b, nuevo) => { const r = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[k] || {}, y = b[k] || {}; r[k] = Object.assign({}, x, y, nuevo && nuevo[k], { visto: x.visto || y.visto ? 1 : 0, ok: union(x.ok, y.ok) }); } return r; },
  repertorio: (a, b, nuevo) => {   // nuevo: el de los dos que se cambió más tarde
    const r = Object.assign({}, a, b, nuevo), ta = a.tarjetas || {}, tb = b.tarjetas || {}; r.tarjetas = Object.assign({}, ta);
    for (const k in tb) if (!ta[k] || practicada(tb[k]) > practicada(ta[k])) r.tarjetas[k] = tb[k];
    r.borradas = [...new Set([...(a.borradas || []), ...(b.borradas || [])])];
    const pr = new Map(); for (const x of [...(a.propias || []), ...(b.propias || [])]) { const y = pr.get(x.id); if (!r.borradas.includes(x.id) && (!y || x.lineas.length > y.lineas.length)) pr.set(x.id, x); }
    r.propias = [...pr.values()].sort((x, y) => x.id < y.id ? -1 : 1); return r;
  }
};
function fundir(a, b) {
  const v = {}, t = {};
  for (const k of NUBE_CLAVES) {
    const x = a.v[k], y = b.v[k], tx = (a.t || {})[k] || 0, ty = (b.t || {})[k] || 0; if (x == null && y == null) continue;
    t[k] = Math.max(tx, ty); const nuevo = x == null ? y : y == null ? x : ty > tx ? y : x;
    v[k] = x == null || y == null || !UNIR[k] ? nuevo : UNIR[k](x, y, nuevo);
  }
  return { v, t };
}
/* Lo que se sube: lo unido, más lo que haya en la nube y esta versión no conozca (lo guardó otra más nueva). Eso se devuelve tal cual:
   ni se borra ni se deja en este aparato. Así se puede volver a una versión anterior sin perder avance */
const conAjeno = (nube, junto, tramos) => Object.assign({}, nube, { v: Object.assign(ajeno(nube.v), junto.v), t: Object.assign(ajeno(nube.t), junto.t), tramos });
const ajeno = o => Object.fromEntries(Object.entries(o || {}).filter(([k]) => !NUBE_CLAVES.includes(k)));
/* Un texto de la nube → sus datos, o null si no se puede leer. null no es «vacío»: encima de eso no se escribe */
const esObj = o => !!o && typeof o === 'object' && !Array.isArray(o);
function leerDatos(txt) { let d; try { d = JSON.parse(txt); } catch (e) { return null; } return esObj(d) ? d : null; }
/* El nombre del rival no se sube: no ha dado permiso y nada lo lee */
const sinRival = e => { if (!e || !('rival' in e)) return e; const x = Object.assign({}, e); delete x.rival; return x; };
/* El mismo análisis en dos sitios: vale el más nuevo y, si son iguales, el que dice de qué jugador es */
const mejorQue = (x, y) => !y || (x.fecha || 0) > (y.fecha || 0) || ((x.fecha || 0) === (y.fecha || 0) && !!x.de && !y.de);
const sano = d => !!d && ['v', 't', 'tramos'].every(k => d[k] === undefined || esObj(d[k]));
/* Texto igual para datos iguales, sin que importe el orden de las claves */
const firme = o => JSON.stringify(o, (k, x) => x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).sort((p, q) => p[0] < q[0] ? -1 : 1)) : x);
/* La racha: días seguidos con algo hecho, hasta hoy (o hasta ayer, si hoy aún no ha hecho nada). Los días son los del reloj del aparato */
const diaDe = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const menos = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() - n, 12);
function rachaDe(dias, ahora) {
  const h = ahora || new Date(), si = n => !!dias[diaDe(menos(h, n))]; let n = 0, k = si(0) ? 0 : 1; while (si(k)) { n++; k++; }
  const x = dias[diaDe(h)], l = Array.isArray(x) ? x : [], cuenta = c => l.filter(i => i[0] === c).length;
  return { dias: n, hoy: { v: cuenta('v'), e: cuenta('e') }, semana: [6, 5, 4, 3, 2, 1, 0].map(i => ({ sem: menos(h, i).getDay(), si: si(i) })) };
}
/* Los análisis se suben por tramos de diez días de cuando se jugó la partida (un documento no puede pasar de 1 MB).
   Los nombres y el tamaño son los que admiten las reglas (nube/firestore.rules): lo anterior a 2007 (chess.com no existía) va al primer tramo, y lo posterior al año que viene, al último */
const MAX_TRAMO = 9e5, DESDE = Date.UTC(2007, 0, 1);
function tramoDe(e) { const d = new Date(Math.min(Date.UTC(new Date().getUTCFullYear() + 1, 11, 31), Math.max(DESDE, (e.jugada || (e.fecha || 0) / 1000) * 1000 || 0))); return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${Math.min(2, Math.floor((d.getUTCDate() - 1) / 10))}`; }

/* ───── Una copia descargada, para volver a cargarla ─────
   El archivo puede venir de cualquiera: solo se coge el avance (no los ajustes), con la forma que debe tener, y ningún texto con código. */
function limpiarCopia(d, ahora) {
  const obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, num = x => typeof x === 'number' && isFinite(x) && x >= 0, txt = x => typeof x === 'string' && x.length < 400 && !/[<>"&]/.test(x);
  const mapa = (x, f) => { const r = {}; for (const [k, v] of Object.entries(obj(x))) if (txt(k) && !['__proto__', 'constructor', 'prototype'].includes(k)) { const y = f(v, k); if (y !== undefined) r[k] = y; } return r; };
  const lista = (x, f) => (Array.isArray(x) ? x : []).filter(f), nums = x => lista(x, n => num(n) && n % 1 === 0), tope = (ahora || Date.now()) + 36 * 864e5;   // ninguna fecha puede pasar del repaso más largo
  const a = obj(obj(d).avance), r = {}, us = obj(a.usuario).chesscom;
  if (obj(d).app !== 'Aprende Chess') return null;
  if (a.clases) r.clases = nums(a.clases);
  if (a.teoria) r.teoria = mapa(a.teoria, x => ({ visto: obj(x).visto ? 1 : 0, ok: nums(obj(x).ok) }));
  if (a.vistos) r.vistos = mapa(a.vistos, x => num(x) && x <= tope ? x : undefined);
  if (a.dias) r.dias = mapa(a.dias, (x, k) => !/^\d{4}-\d\d-\d\d$/.test(k) ? undefined : x === 1 ? 1 : Array.isArray(x) ? lista(x, txt) : undefined);
  if (a.segundos) r.segundos = mapa(a.segundos, x => Array.isArray(x) && num(x[0]) && num(x[1]) && x[1] <= tope ? [x[0], x[1]] : undefined);
  if (a.repertorio) {
    const p = obj(a.repertorio), mia = x => typeof x === 'string' && /^mia-[a-z0-9]+$/.test(x);
    r.repertorio = { tarjetas: mapa(p.tarjetas, x => num(obj(x).c) && x.c % 1 === 0 && x.c < DIAS.length && num(x.t) && x.t <= tope ? { c: x.c, t: x.t } : undefined), grupos: mapa(p.grupos, x => x === 'fijo' || x === 'cambiante' ? x : undefined),
      propias: lista(p.propias, x => mia(obj(x).id) && txt(x.nombre) && txt(x.contra) && Array.isArray(x.lineas) && x.lineas.length && x.lineas.every(l => Array.isArray(l) && l.length === 2 && l.every(txt))).map(x => ({ id: x.id, color: x.color ? 1 : 0, nombre: x.nombre, contra: x.contra, lineas: x.lineas, propia: true })), borradas: lista(p.borradas, mia) };
    if (Array.isArray(p.ahora) && p.ahora.length === 2 && p.ahora.every(txt)) r.repertorio.ahora = p.ahora;
  }
  const analisis = lista(obj(d).analisis, e => txt(obj(e).id) && e.id && num(e.fecha)).map(e => {
    const x = { id: e.id }; for (const k of ['fecha', 'jugada', 'elo', 'precision', 'conPrisa', 'grave', 'error', 'imprecision', 'vacia']) if (num(e[k])) x[k] = e[k]; else if (e[k] === true) x[k] = true;
    for (const k of ['ritmo', 'fin']) if (txt(e[k])) x[k] = e[k]; if (typeof e.de === 'string' && /^(li:)?[\w-]{2,40}$/.test(e.de)) x.de = e.de; if (/^https:\/\/(www\.chess\.com|lichess\.org)\//.test(e.link) && txt(e.link)) x.link = e.link; x.causas = mapa(e.causas, n => num(n) ? n : undefined); return x;
  });
  return { usuario: typeof us === 'string' && /^[\w-]{2,40}$/.test(us) ? us : '', avance: r, analisis };
}

if (typeof module !== 'undefined' && module.exports) { module.exports = { fundir, conAjeno, leerDatos, sano, sinRival, mejorQue, tramoDe, firme, rachaDe, limpiarCopia }; return; }

/* ───── Este aparato ───── */
const LS = root.localStorage;
const lee = (k, d) => { try { const v = LS.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
const pon = (k, v) => { LS.setItem(k, JSON.stringify(v)); };
const quita = k => { try { LS.removeItem(k); } catch (e) {} };
const hay = () => DE_CUENTA.some(k => k !== 'usuario' && k !== 'fuente' && lee(PRE + k, null) != null);
let reg = lee(REG, null);
if (!reg) {
  // la primera vez: lo que ya hubiera en este aparato (de antes de las cuentas) sigue igual, sin cuenta
  reg = { activa: 'invitado', viejas: 'invitado', perfiles: {} };
  if (hay()) { const us = lee(PRE + 'usuario', {}); if (!us.chesscom) { us.chesscom = 'JRJ3333'; try { pon(PRE + 'usuario', us); } catch (e) {} } }   // antes, sin escribir nada, era el de Juan
  if (hay() || lee(PRE + 'usuario', null)) reg.empezado = 1;
  try { pon(REG, reg); } catch (e) {}
}
const guardaReg = () => pon(REG, reg);
const activa = () => reg.activa, perfil = id => reg.perfiles[id || reg.activa] || null, enNube = () => (perfil() || {}).tipo === 'nube';
const configurada = () => !!(root.NUBE && root.NUBE.proyecto && root.NUBE.clave), registro = () => configurada() && !!root.NUBE.registro;   // registro: ¿se admiten cuentas nuevas?
const sincDe = id => Object.assign({ t: {}, tramos: {}, sucios: [], todo: 0 }, lee(SINC + id, {}));
function foto() { const f = {}; for (const k of DE_CUENTA) { const v = LS.getItem(PRE + k); if (v != null) f[k] = v; } return f; }
function revelar(f) { for (const k of DE_CUENTA) if (f[k] != null) LS.setItem(PRE + k, f[k]); else LS.removeItem(PRE + k); }
/* Deja puesta otra cuenta. Primero se guarda la que sale: si no cabe, da error y no se toca nada */
function poner(id, p) {
  if (id !== reg.activa) { pon(FOTO + reg.activa, foto()); revelar(lee(FOTO + id, {})); reg.activa = id; quita(FOTO + id); }
  if (p) reg.perfiles[id] = Object.assign({}, reg.perfiles[id], p);
  reg.empezado = 1; guardaReg();
}
const local = id => ({ v: Object.fromEntries(NUBE_CLAVES.map(k => [k, lee(PRE + k, null)]).filter(x => x[1] != null)), t: sincDe(id || reg.activa).t });
function escribir(d) { for (const k in d.v) pon(PRE + k, d.v[k]); const s = sincDe(reg.activa); s.t = d.t; pon(SINC + reg.activa, s); }
const avisar = que => root.dispatchEvent(new CustomEvent(que));

function cambio(clave) {   // la página acaba de guardar esa clave
  const k = String(clave).replace(PRE, ''); if (!NUBE_CLAVES.includes(k)) return;
  try { const s = sincDe(reg.activa); s.t[k] = Date.now(); pon(SINC + reg.activa, s); } catch (e) {}
  pronto(1500);
}
function cambioAnalisis(es) {
  if (!enNube()) return; const s = sincDe(reg.activa); s.sucios = [...new Set([...s.sucios, ...es.map(tramoDe)])]; try { pon(SINC + reg.activa, s); } catch (e) {}
  pronto(20000);   // analizando muchas seguidas, se suben juntas
}
/* Vídeos vistos (el tic verde). Las clases y la teoría llevan además su propia cuenta */
const vistos = () => lee(PRE + 'vistos', {});
function visto(clave) { if (clave === undefined) return vistos(); const v = vistos(); if (v[clave]) return; v[clave] = Date.now(); try { pon(PRE + 'vistos', v); } catch (e) {} cambio('vistos'); }
/* Lo que hace cada día, para la racha: 'v' un vídeo, 'e' un ejercicio. Lo mismo dos veces en un día cuenta una */
function hecho(tipo, id) {
  const ds = lee(PRE + 'dias', {}), hoy = diaDe(new Date()), x = tipo + ':' + id, l = Array.isArray(ds[hoy]) ? ds[hoy] : []; if (l.includes(x)) return;
  ds[hoy] = [...l, x].sort(); const corte = diaDe(menos(new Date(), 31)); for (const k in ds) if (k < corte) ds[k] = 1;
  try { pon(PRE + 'dias', ds); } catch (e) { return; } cambio('dias'); avisar('hecho');
}
const racha = () => rachaDe(lee(PRE + 'dias', {}));
/* Por dónde va cada vídeo sin acabar. 0: acabado o casi sin empezar */
function segundo(id, s) {
  const v = lee(PRE + 'segundos', {}); if (s === undefined) return (v[id] || [0])[0]; s = Math.round(s); if ((v[id] || [0])[0] === s) return;
  v[id] = [s, Date.now()]; try { pon(PRE + 'segundos', v); } catch (e) { return; } cambio('segundos');
}
const estaVisto = clave => !!vistos()[clave];

/* ───── Firebase, por su API ───── */
class Fallo extends Error { constructor(txt, cod) { super(txt); this.cod = cod; } }
const TXT = { EMAIL_EXISTS: 'Ya hay una cuenta con ese correo. Pulse «Entrar».', INVALID_LOGIN_CREDENTIALS: 'El correo o la contraseña no son correctos.', INVALID_PASSWORD: 'El correo o la contraseña no son correctos.', EMAIL_NOT_FOUND: 'El correo o la contraseña no son correctos.',
  INVALID_EMAIL: 'Ese correo no está bien escrito.', MISSING_EMAIL: 'Escriba su correo.', MISSING_PASSWORD: 'Escriba su contraseña.', WEAK_PASSWORD: 'La contraseña necesita al menos 6 caracteres.', PASSWORD_DOES_NOT_MEET_REQUIREMENTS: 'Esa contraseña es demasiado sencilla. Pruebe con una más larga.',
  TOO_MANY_ATTEMPTS_TRY_LATER: 'Demasiados intentos. Espere unos minutos.', USER_DISABLED: 'Esa cuenta está desactivada.', OPERATION_NOT_ALLOWED: 'Las cuentas con correo aún no están activadas.', CONFIGURATION_NOT_FOUND: 'Las cuentas con correo aún no están activadas.' };
async function pide(url, opc) {
  let r; try { r = await fetch(url, opc); } catch (e) { throw new Fallo('No hay conexión. Inténtelo de nuevo con internet.', 'red'); }
  const j = await r.json().catch(() => ({})); if (r.ok) return j;
  const er = (Array.isArray(j) ? j[0] : j).error || {}, cod = String(er.status && !/^[A-Z_]+( :|$)/.test(er.message || '') ? er.status : er.message || r.status).split(' ')[0];
  throw new Fallo(TXT[cod] || `El servidor de las cuentas no contesta bien (${cod}).`, cod);
}
const json = (o, mas) => ({ method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json' }, mas), body: JSON.stringify(o) });
const auth = (que, o) => pide(`https://identitytoolkit.googleapis.com/v1/accounts:${que}?key=${root.NUBE.clave}`, json(o, { 'X-Firebase-Locale': 'es' }));
const guardaSesion = (uid, idt, rt, seg) => { const s = lee(SES, {}); s[uid] = { idt, rt, exp: Date.now() + (+seg - 120) * 1000 }; pon(SES, s); };
const quitaSesion = uid => { const s = lee(SES, {}); delete s[uid]; pon(SES, s); };
async function ficha(uid) {   // el permiso, renovado si ha caducado
  const s = lee(SES, {})[uid]; if (!s) throw new Fallo('Vuelva a entrar en su cuenta.', 'sesion'); if (s.exp > Date.now()) return s.idt;
  try {
    const r = await pide(`https://securetoken.googleapis.com/v1/token?key=${root.NUBE.clave}`, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: s.rt }) });
    if (lee(SES, {})[uid]) guardaSesion(uid, r.id_token, r.refresh_token, r.expires_in); return r.id_token;
  } catch (e) { if (/TOKEN_EXPIRED|USER_|INVALID_REFRESH|INVALID_GRANT/.test(e.cod)) { quitaSesion(uid); throw new Fallo('Vuelva a entrar en su cuenta.', 'sesion'); } throw e; }
}
const RUTA = () => `projects/${root.NUBE.proyecto}/databases/(default)/documents`, docu = (uid, tramo) => `${RUTA()}/usuarios/${uid}${tramo ? '/analisis/' + tramo : ''}`;
const fs = async (uid, cola, o) => { const h = { Authorization: 'Bearer ' + await ficha(uid) }, u = `https://firestore.googleapis.com/v1/${RUTA()}${cola}`; return pide(u, o ? json(o, h) : { headers: h, cache: 'no-store' }); };
async function traerDocs(uid, nombres) {   // → Map nombre → { datos (null: no se puede leer), vez }
  const m = new Map();
  for (let i = 0; i < nombres.length; i += 100) for (const x of await fs(uid, ':batchGet', { documents: nombres.slice(i, i + 100) })) if (x.found) m.set(x.found.name, { datos: leerDatos(((x.found.fields || {}).datos || {}).stringValue), vez: x.found.updateTime });
  return m;
}
const poneDoc = (name, datos, vez) => Object.assign({ update: { name, fields: { datos: { stringValue: JSON.stringify(datos) } } } }, vez === undefined ? {} : { currentDocument: vez ? { updateTime: vez } : { exists: false } });

/* ───── Sincronizar: traer, unir y subir lo que falte ───── */
let reloj = 0, enMarcha = null, otra = false, estado = '';   // estado: '' | 'subiendo' | 'bien' | 'parte' | 'red' | 'sesion' | 'roto' | 'fallo'
const ponEstado = e => { if (estado !== e) { estado = e; avisar('cuenta-estado'); } };
function pronto(ms) { if (!enNube() || !configurada()) return; clearTimeout(reloj); reloj = setTimeout(() => sincronizar().catch(() => {}), ms); }
function sincronizar() {
  if (!enNube() || !configurada()) return Promise.resolve(false);
  if (enMarcha) { otra = true; return enMarcha; }
  clearTimeout(reloj); ponEstado('subiendo');
  enMarcha = (async () => {
    try { let entero; do { otra = false; entero = await unaVuelta(reg.activa); } while (otra); ponEstado(entero === false ? 'parte' : 'bien'); return true; }
    catch (e) { ponEstado(['red', 'sesion', 'roto'].includes(e.cod) ? e.cod : 'fallo'); throw e; }
    finally { enMarcha = null; }
  })();
  return enMarcha;
}
async function unaVuelta(uid) {   // → false si algún tramo de análisis se ha quedado sin subir
  const sigue = () => reg.activa === uid && (lee(REG, reg).activa === uid);   // otra pestaña puede haber cambiado de cuenta
  const P = root.Partidas;   // los análisis, solo en las páginas que cargan partidas.js
  for (let intento = 0; intento < 5; intento++) {
    const d = (await traerDocs(uid, [docu(uid)])).get(docu(uid)); if (!sigue()) return;
    if (d && !sano(d.datos)) throw new Fallo('No puedo leer el avance de la nube. No lo toco: lo de este aparato sigue aquí.', 'roto');
    if (!d) {   // antes de crear la ficha: si la cuenta se borró desde otro aparato, este permiso aún vale una hora y la volvería a crear
      try { await auth('lookup', { idToken: await ficha(uid) }); } catch (e) { if (/USER_NOT_FOUND|USER_DISABLED|INVALID_ID_TOKEN|TOKEN_EXPIRED/.test(e.cod)) { quitaSesion(uid); throw new Fallo('Vuelva a entrar en su cuenta.', 'sesion'); } throw e; }
      if (!sigue()) return;
    }
    const nube = Object.assign({ v: {}, t: {}, tramos: {} }, d && d.datos), mio = local(uid), junto = fundir(mio, nube);
    if (firme(junto) !== firme(mio)) { escribir(junto); if (firme(junto.v) !== firme(mio.v)) avisar('progreso'); }
    const tramos = Object.assign({}, nube.tramos), escribe = [], fuera = new Set(); let subidos = [];
    if (P) {
      const s = sincDe(uid), todos = P.porTramo && await P.porTramo(tramoDe), bajar = Object.keys(tramos).filter(k => !s.sinRival || tramos[k] !== s.tramos[k]);   // sinRival: este aparato ya quitó los nombres subidos antes
      const suben = new Set([...s.sucios, ...(s.todo ? Object.keys(todos) : [])].filter(k => todos[k])), pedir = [...new Set([...bajar, ...[...suben].filter(k => tramos[k])])];
      const ds = pedir.length ? await traerDocs(uid, pedir.map(k => docu(uid, k))) : new Map(); if (!sigue()) return;
      const nuevos = [], une = {};
      for (const k of new Set([...pedir, ...suben])) {
        const doc = ds.get(docu(uid, k)); if (doc && !doc.datos) { fuera.add(k); continue; }   // ilegible: no se escribe encima
        const r = Object.assign({}, doc && doc.datos); for (const id in r) if (r[id] && 'rival' in r[id]) { r[id] = sinRival(r[id]); suben.add(k); }
        const m = todos[k] || {}; for (const id in r) if (mejorQue(r[id], m[id])) nuevos.push(r[id]);
        for (const id in m) if (mejorQue(m[id], r[id])) { r[id] = sinRival(m[id]); suben.add(k); }
        une[k] = r; if (suben.has(k) && JSON.stringify(r).length > MAX_TRAMO) fuera.add(k);   // las reglas no lo admiten
      }
      if (nuevos.length) { await P.recibirAnalisis(nuevos, uid); if (!sigue()) return; avisar('progreso'); }
      { const s2 = sincDe(uid); for (const k of bajar) if (!suben.has(k) && !fuera.has(k)) s2.tramos[k] = tramos[k]; s2.sucios = [...new Set([...s2.sucios, ...[...fuera].filter(k => suben.has(k))])]; pon(SINC + uid, s2); }
      for (const k of fuera) { console.warn('Análisis sin subir:', k); suben.delete(k); }   // lo demás sí se guarda; estos quedan pendientes
      subidos = [...suben].slice(0, 20); if (suben.size > 20) otra = true;   // el resto, en la siguiente vuelta
      for (const k of subidos) { tramos[k] = Date.now().toString(36) + Math.random().toString(36).slice(2, 6); escribe.push(poneDoc(docu(uid, k), une[k])); }
      if (s.todo && suben.size > 20) { const s2 = sincDe(uid); s2.sucios = [...new Set([...s2.sucios, ...suben])]; s2.todo = 0; pon(SINC + uid, s2); }
    }
    const sale = conAjeno(nube, junto, tramos);
    if (escribe.length || !d || firme(sale) !== firme(nube)) {
      // va todo junto, y solo si nadie ha escrito entre medias; si no, se vuelve a empezar
      try { await fs(uid, ':commit', { writes: [poneDoc(docu(uid), sale, d ? d.vez : null), ...escribe] }); }
      catch (e) { if (/FAILED_PRECONDITION|ABORTED|ALREADY_EXISTS|^409$/.test(e.cod)) { await new Promise(ok => setTimeout(ok, 200 + Math.random() * 600)); continue; } throw e; }
      if (!sigue()) return;
    }
    if (P) { const s = sincDe(uid); for (const k of subidos) s.tramos[k] = tramos[k]; s.sucios = s.sucios.filter(k => !subidos.includes(k)); if (!otra) { s.todo = 0; if (!fuera.size) s.sinRival = 1; } pon(SINC + uid, s); }
    return !fuera.size;
  }
  throw new Fallo('No he podido guardar en la nube. Lo intentaré otra vez.', 'ocupado');
}

/* ───── Entrar, registrarse y salir ───── */
/* Se lleva a la cuenta que entra lo que hay en la que está puesta (si no es de correo) */
async function pasar(id, p, llevar) {
  const de = reg.activa, mio = local(), lleva = llevar && !enNube() && de !== id;
  poner(id, p);
  if (lleva) {
    escribir(fundir(local(), mio)); if (root.Partidas) await root.Partidas.pasarAnalisis(de, id);
    if (reg.viejas === de) reg.viejas = id; quita(FOTO + de); quita(SINC + de); delete reg.perfiles[de]; guardaReg();
  }
  const s = sincDe(id); if (enNube()) { s.todo = 1; pon(SINC + id, s); }
}
/* El usuario de chess.com tal como lo escribe chess.com. Error si no existe; sin conexión se da por bueno */
async function mirarChess(u) {
  u = String(u || '').trim().replace(/^@/, ''); if (!u) return '';
  if (!/^[\w-]{2,40}$/.test(u)) throw new Fallo('Ese usuario de chess.com no está bien escrito.', 'usuario');
  let r; try { r = await fetch('https://api.chess.com/pub/player/' + encodeURIComponent(u.toLowerCase())); } catch (e) { return u; }
  if (r.status === 404) throw new Fallo(`chess.com no conoce a «${u}». Mire cómo está escrito.`, 'usuario'); if (!r.ok) return u;
  const j = await r.json().catch(() => ({})); return String(j.url || '').split('/').pop() || u;
}
const usuario = () => lee(PRE + 'usuario', {}).chesscom || '';
function ponUsuario(u) { const us = lee(PRE + 'usuario', {}); us.chesscom = u; pon(PRE + 'usuario', us); pon(PRE + 'fuente', 'chesscom'); if (lee(PRE + 'stats', null)) { pon(PRE + 'stats', { de: u.toLowerCase(), ritmos: {} }); cambio('stats'); } cambio('usuario'); cambio('fuente'); if (perfil() && perfil().tipo === 'local') { perfil().nombre = u; guardaReg(); } }
const deNube = correo => ({ tipo: 'nube', correo, nombre: correo.split('@')[0] });
const CLAVE_MIN = 8;   // solo para cuentas nuevas: las de antes pueden tener 6
async function registrar({ correo, clave, chess, llevar }) {
  if (!registro()) throw new Fallo('Ahora no se pueden crear cuentas con correo.', 'OPERATION_NOT_ALLOWED');
  if (String(clave || '').length < CLAVE_MIN) throw new Fallo(`La contraseña necesita al menos ${CLAVE_MIN} caracteres.`, 'WEAK_PASSWORD');
  const u = await mirarChess(chess), r = await auth('signUp', { email: correo, password: clave, returnSecureToken: true });
  guardaSesion(r.localId, r.idToken, r.refreshToken, r.expiresIn); await pasar(r.localId, deNube(correo), llevar); if (u && u !== usuario()) ponUsuario(u);
  auth('sendOobCode', { requestType: 'VERIFY_EMAIL', idToken: r.idToken }).catch(() => {});
  await sincronizar().catch(() => {});   // la cuenta ya existe: si falla, se sube luego
}
async function entrar({ correo, clave, llevar }) {
  const r = await auth('signInWithPassword', { email: correo, password: clave, returnSecureToken: true });
  guardaSesion(r.localId, r.idToken, r.refreshToken, r.expiresIn); await pasar(r.localId, deNube(r.email || correo), llevar);
  await sincronizar().catch(() => {});
}
async function entrarLocal(u, llevar) { u = await mirarChess(u); if (!u) throw new Fallo('Escriba su usuario de chess.com.', 'usuario'); await pasar('cc:' + u.toLowerCase(), { tipo: 'local', nombre: u }, llevar); if (usuario() !== u) ponUsuario(u); }
/* Antes de salir se sube lo último. Lo de esta cuenta queda guardado aquí por si no había conexión */
async function salir() {
  const id = reg.activa; if (id === 'invitado') return;
  if (enNube()) { await Promise.race([sincronizar().catch(() => {}), new Promise(ok => setTimeout(ok, 6000))]); quitaSesion(id); }
  poner('invitado'); estado = '';
}
const olvidada = correo => auth('sendOobCode', { requestType: 'PASSWORD_RESET', email: correo });
/* ¿Ha confirmado el correo? null si no se sabe (sin conexión, o sin cuenta de correo) */
async function confirmado() { if (!enNube() || !configurada()) return null; try { const r = await auth('lookup', { idToken: await ficha(reg.activa) }); return !!(r.users && r.users[0] && r.users[0].emailVerified); } catch (e) { return null; } }
const reenviar = async () => auth('sendOobCode', { requestType: 'VERIFY_EMAIL', idToken: await ficha(reg.activa) });
/* Todo lo que se guarda de la cuenta activa, para que se lo pueda llevar: lo de este aparato y, si tiene correo, lo que hay en la nube tal cual */
async function datos() {
  const id = reg.activa, p = perfil() || { tipo: 'invitado' }, r = { app: 'Aprende Chess', fecha: new Date().toISOString(), cuenta: { tipo: p.tipo, correo: p.correo, nombre: p.nombre }, avance: local().v, analisis: root.Partidas ? await root.Partidas.analisis() : [] };
  if (!enNube()) return r;
  const u = ((await auth('lookup', { idToken: await ficha(id) })).users || [])[0] || {}, dia = x => x ? new Date(+x).toISOString() : undefined;
  Object.assign(r.cuenta, { id, correoConfirmado: !!u.emailVerified, creada: dia(u.createdAt), ultimaEntrada: dia(u.lastLoginAt) });
  const lee1 = d => { const t = d.fields && d.fields.datos && d.fields.datos.stringValue; try { return JSON.parse(t); } catch (e) { return t; } };
  r.nube = { avance: null, analisis: {} };
  try { r.nube.avance = lee1(await fs(id, `/usuarios/${id}`)); } catch (e) { if (!/NOT_FOUND|^404$/.test(e.cod)) throw e; }
  let pag = ''; do { const l = await fs(id, `/usuarios/${id}/analisis?pageSize=100${pag && '&pageToken=' + encodeURIComponent(pag)}`); for (const d of l.documents || []) r.nube.analisis[d.name.split('/').pop()] = lee1(d); pag = l.nextPageToken || ''; } while (pag);
  return r;
}
/* Suma a la cuenta activa una copia descargada con «datos». No quita nada de lo que ya hay */
async function cargar(texto) {
  let c = null; try { c = limpiarCopia(JSON.parse(texto)); } catch (e) {} if (!c) throw new Fallo('Ese archivo no es una copia de Aprende Chess.', 'copia');
  const u = usuario(); if (u && c.usuario && u.toLowerCase() !== c.usuario.toLowerCase()) throw new Fallo(`Esa copia es de «${c.usuario}» y aquí está puesto «${u}». Entre primero con «${c.usuario}».`, 'copia');
  const P = root.Partidas, ya = new Map(P ? (await P.analisis()).map(e => [e.id, e]) : []), nuevos = c.analisis.filter(e => mejorQue(e, ya.get(e.id)));
  escribir(fundir(local(), { v: c.avance, t: {} })); if (!u && c.usuario) ponUsuario(c.usuario); if (P && nuevos.length) { await P.recibirAnalisis(nuevos, reg.activa); cambioAnalisis(nuevos); }
  seguirSin(); avisar('progreso'); pronto(500); return { analisis: nuevos.length };
}
async function borrarCuenta(clave) {   // la nube y este aparato
  const id = reg.activa; if (!enNube()) return; const r = await auth('signInWithPassword', { email: perfil().correo, password: clave, returnSecureToken: true });
  if (r.localId !== id) throw new Fallo('El correo o la contraseña no son correctos.', 'INVALID_PASSWORD'); guardaSesion(id, r.idToken, r.refreshToken, r.expiresIn);
  clearTimeout(reloj); if (enMarcha) await enMarcha.catch(() => {}); clearTimeout(reloj);
  for (;;) {
    const l = (await fs(id, `/usuarios/${id}/analisis?pageSize=300&mask.fieldPaths=nada`)).documents || []; if (!l.length) break;
    await fs(id, ':commit', { writes: l.map(d => ({ delete: d.name })) });
  }
  await fs(id, ':commit', { writes: [{ delete: docu(id) }] }); await auth('delete', { idToken: r.idToken });
  const suyos = [usuario(), ...(root.Partidas ? (await root.Partidas.analisis().catch(() => [])).map(e => e.de) : [])].filter(x => x && !x.startsWith('li:'));   // pudo cambiar de usuario: las de todos
  quitaSesion(id); poner('invitado'); quita(FOTO + id); quita(SINC + id); delete reg.perfiles[id]; guardaReg(); estado = '';
  if (root.Partidas) {   // también sus partidas, menos las que use otra cuenta de este aparato
    const deOtra = f => { try { return JSON.parse(f.usuario).chesscom; } catch (e) { return ''; } }, otros = [usuario(), ...Object.keys(reg.perfiles).map(k => deOtra(lee(FOTO + k, {})))].filter(Boolean);
    await root.Partidas.borrarAnalisis(id); await root.Partidas.borrarPartidas(suyos, otros, !Object.keys(reg.perfiles).length && !hay());
  }
}
/* Las cuentas que hay en este aparato, sin la que está puesta */
const otras = () => Object.entries(reg.perfiles).filter(([id]) => id !== reg.activa).map(([id, p]) => Object.assign({ id }, p));
const cambiarA = id => { if (reg.perfiles[id] && reg.perfiles[id].tipo === 'local') poner(id); };
function seguirSin() { reg.empezado = 1; guardaReg(); }

root.addEventListener('storage', e => { if (e.key === REG && e.newValue && JSON.parse(e.newValue).activa !== reg.activa) location.reload(); });   // cambió de cuenta en otra pestaña
root.addEventListener('online', () => pronto(500));
document.addEventListener('visibilitychange', () => { if (enNube()) sincronizar().catch(() => {}); });   // al salir sube lo último; al volver trae lo de otro aparato
root.addEventListener('load', () => pronto(100));
root.Cuenta = { activa, perfil, viejas: () => reg.viejas, empezado: () => !!reg.empezado, configurada, enNube, hayAvance: hay, registro, cambio, cambioAnalisis, visto, estaVisto, hecho, racha, segundo, usuario, ponUsuario, mirarChess, registrar, entrar, entrarLocal, salir, olvidada, confirmado, reenviar, datos, cargar, borrarCuenta, CLAVE_MIN, otras, cambiarA, seguirSin, sincronizar, estado: () => estado };
})(typeof self !== 'undefined' ? self : this);
