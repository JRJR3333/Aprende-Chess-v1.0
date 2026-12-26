/* Las partidas de Juan, guardadas en el aparato (0.66.0, lo pidió él): se traen solas de la API pública de chess.com.
   IndexedDB «arana-profesor»: partidas (los datos de cada una), pgn (sus jugadas), analisis (el resumen de Stockfish) y estado.
   chess.com da las partidas por meses y corta a quien pide muchos seguidos: se piden de uno en uno, con pausa, solo los que
   hacen falta para el periodo elegido, y los meses ya cerrados se guardan y no se vuelven a pedir.
   Funciona en el navegador (self.Partidas) y en Node (require; sin IndexedDB guarda en memoria). */
(function (root) {
'use strict';
const DIA = 86400;
const PERIODOS = [
  { id: '7', txt: '7 días', dias: 7 }, { id: '30', txt: '1 mes', dias: 30 }, { id: '90', txt: '90 días', dias: 90 },
  { id: '365', txt: '1 año', dias: 365 }, { id: '1095', txt: '3 años', dias: 1095 }, { id: 'todo', txt: 'Siempre', dias: 0 }
];
const ahoraS = () => Math.floor(Date.now() / 1000);
/* Desde cuándo cuenta un periodo, en segundos (0 = siempre) */
function desdeDe(id, ahora) { const p = PERIODOS.find(x => x.id === id) || PERIODOS[1]; return p.dias ? (ahora || ahoraS()) - p.dias * DIA : 0; }

/* ───── El almacén ───── */
const CLAVES = { partidas: 'url', pgn: 'url', analisis: 'id', estado: 'k' };
let bd = null;
const mem = {}; for (const s in CLAVES) mem[s] = new Map();   // si no hay IndexedDB (navegación privada, Node)
function abrir() {
  if (bd) return bd;
  bd = new Promise(ok => {
    if (!root.indexedDB) return ok(null);
    let r; try { r = root.indexedDB.open('arana-profesor', 1); } catch (e) { return ok(null); }
    r.onupgradeneeded = () => { for (const s in CLAVES) if (!r.result.objectStoreNames.contains(s)) r.result.createObjectStore(s, { keyPath: CLAVES[s] }); };
    r.onsuccess = () => ok(r.result); r.onerror = () => ok(null);
  });
  return bd;
}
async function poner(cosas) {   // cosas: { almacén: [objetos] }, todo en una sola transacción
  const d = await abrir(), ss = Object.keys(cosas);
  if (!d) { for (const s of ss) for (const o of cosas[s]) mem[s].set(o[CLAVES[s]], o); return; }
  await new Promise((ok, no) => {
    const t = d.transaction(ss, 'readwrite'); for (const s of ss) for (const o of cosas[s]) t.objectStore(s).put(o);
    t.oncomplete = ok; t.onerror = t.onabort = () => no(t.error || new Error('No queda sitio para guardar las partidas.'));
  });
}
async function pedir(s, metodo, clave) {
  const d = await abrir();
  if (!d) return metodo === 'get' ? mem[s].get(clave) : metodo === 'getAllKeys' ? [...mem[s].keys()] : [...mem[s].values()];
  return new Promise((ok, no) => { const o = d.transaction(s).objectStore(s), r = clave === undefined ? o[metodo]() : o[metodo](clave); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
}

/* ───── De chess.com a lo que se guarda ───── */
const tag = (pgn, k) => (new RegExp('\\[' + k + ' "([^"]*)"\\]').exec(pgn) || ['', ''])[1];
const nombreAp = u => decodeURIComponent(String(u || '').split('/').pop() || '').replace(/-?\d+\..*$/, '').replace(/-/g, ' ').trim();
function deChessCom(g, usuario) {
  const w = g.white || {}, b = g.black || {}, res = w.result === 'win' ? '1-0' : b.result === 'win' ? '0-1' : w.result ? '1/2-1/2' : tag(g.pgn, 'Result') || '*';
  return { url: g.url, usuario, fin: g.end_time, ritmo: g.time_class, blancas: w.username || '?', negras: b.username || '?', eloB: w.rating || 0, eloN: b.rating || 0,
    res, eco: tag(g.pgn, 'ECO'), apertura: nombreAp(g.eco || tag(g.pgn, 'ECOUrl')), link: tag(g.pgn, 'Link') || g.url,
    lado: String(w.username).toLowerCase() === usuario ? 0 : 1 };
}
const norma = u => String(u || '').trim().toLowerCase();
/* El mes de un archivo («…/2026/12») → cuándo empieza el siguiente, en segundos */
function finMes(url) { const m = /(\d{4})\/(\d\d)$/.exec(url); return m ? Date.UTC(+m[1], +m[2], 1) / 1000 : Infinity; }
const pausaMs = ms => new Promise(ok => setTimeout(ok, ms));
class Freno extends Error {}

/* Trae lo que falte desde «desde» (segundos; 0 = todas). avisa({ hechos, meses, nuevas }) tras cada mes; para() → true lo corta.
   Devuelve { nuevas, completo }. Lanza un error con el motivo en español si no puede. */
let cola = Promise.resolve();
function sincronizar(usuario, opc) { const t = cola.then(() => traer(norma(usuario), opc || {})); cola = t.catch(() => {}); return t; }
async function traer(u, { desde = 0, avisa, para, fetch: f, pausa = 1500 }) {
  f = f || ((x, o) => fetch(x, o));
  const est = (await pedir('estado', 'get', 'sync:' + u)) || { k: 'sync:' + u, meses: {}, ultima: 0 };
  const baja = async x => {
    const r = await f(x, { cache: 'no-cache' });   // el navegador pregunta con ETag: si no ha cambiado, no se descarga
    if (r.status === 404) throw new Error('chess.com no conoce a «' + u + '».');
    if (r.status === 403 || r.status === 429) throw new Freno('chess.com me ha pedido que vaya más despacio. Lo que ya tengo está guardado; siga en unos minutos.');
    if (!r.ok) throw new Error('chess.com no contesta (' + r.status + ').');
    return r.json();
  };
  const arch = ((await baja(`https://api.chess.com/pub/player/${encodeURIComponent(u)}/games/archives`)).archives || []).slice().reverse();
  const faltan = arch.filter(m => !est.meses[m] && finMes(m) > desde), ya = new Set(await pedir('partidas', 'getAllKeys'));
  let nuevas = 0, completo = true;
  for (let i = 0; i < faltan.length; i++) {
    if (para && para()) { completo = false; break; }
    if (i) await pausaMs(pausa);
    const gs = ((await baja(faltan[i])).games || []).filter(g => g.rules === 'chess' && g.pgn && g.url && (g.white || {}).result !== 'aborted')   // las anuladas no cuentan
      , ps = gs.map(g => deChessCom(g, u));
    nuevas += ps.filter(p => !ya.has(p.url)).length;
    // un mes está cerrado dos días después de acabar (por la hora de cada país y las que acaban tarde)
    if (finMes(faltan[i]) + 2 * DIA < ahoraS()) est.meses[faltan[i]] = 1;
    await poner({ partidas: ps, pgn: gs.map(g => ({ url: g.url, pgn: g.pgn })), estado: [est] });
    if (avisa) avisa({ hechos: i + 1, meses: faltan.length, nuevas });
  }
  if (completo) { est.ultima = Date.now(); await poner({ estado: [est] }); }
  return { nuevas, completo };
}
/* Una vez al día, al abrir Araña: solo si ya se usa el profesor en este aparato, y solo lo reciente */
async function alDia(usuario, opc) {
  const u = norma(usuario), e = await pedir('estado', 'get', 'sync:' + u); if (!e || !e.ultima) return null;
  if (new Date(e.ultima).toDateString() === new Date().toDateString()) return null;
  return sincronizar(u, Object.assign({ desde: Math.floor(e.ultima / 1000) - 2 * DIA }, opc));
}
async function ultima(usuario) { const e = await pedir('estado', 'get', 'sync:' + norma(usuario)); return e ? e.ultima : 0; }
/* De la más nueva a la más vieja. { desde: segundos, ritmo: 'rapid', usuario } — todo es opcional */
async function lista({ desde = 0, ritmo = '', usuario = '' } = {}) {
  const u = norma(usuario);
  // una partida entre dos personas que usan este aparato es de las dos (1.2.0): el lado es el de quien mira
  return (await pedir('partidas', 'getAll')).filter(p => p.fin >= desde && (!ritmo || p.ritmo === ritmo) && (!u || p.usuario === u || norma(p.blancas) === u || norma(p.negras) === u))
    .map(p => !u || p.usuario === u ? p : Object.assign({}, p, { usuario: u, lado: norma(p.blancas) === u ? 0 : 1 })).sort((a, b) => b.fin - a.fin);
}
async function pgn(url) { const r = await pedir('pgn', 'get', url); return r ? r.pgn : ''; }
/* Los análisis son de cada cuenta (1.2.0, cuenta.js). Los de antes no dicen de quién son: son de Cuenta.viejas(). Su clave en el almacén
   lleva la cuenta detrás («…@cuenta»); fuera de aquí se ve siempre la de siempre */
const quien = () => root.Cuenta ? root.Cuenta.activa() : 'invitado', duenno = e => e.cuenta || (root.Cuenta ? root.Cuenta.viejas() : 'invitado');
const limpia = e => { const x = Object.assign({}, e, { id: e.base || e.id }); delete x.base; delete x.cuenta; delete x.rival; return x; };   // rival: hasta la 1.3.0 se guardaba el nombre; no hace falta y no se sube
const marca = (e, c) => c === 'invitado' && duenno({}) === c ? e : Object.assign({}, e, { id: e.id + '@' + c, base: e.id, cuenta: c });
async function analisis() {
  const yo = quien(), m = new Map(); for (const e of await pedir('analisis', 'getAll')) if (duenno(e) === yo) { const x = limpia(e), y = m.get(x.id); if (!y || (x.fecha || 0) >= (y.fecha || 0)) m.set(x.id, x); }
  return [...m.values()];
}
/* De qué jugador es cada análisis: en una cuenta se puede cambiar de usuario, y los fallos de uno no son del otro. Va en «de»: su usuario
   de chess.com en minúsculas, o «li:usuario» en Lichess. Los de antes no lo llevan: se saca de la partida guardada y se apunta */
const jugadorDe = (u, fuente) => u ? (fuente === 'lichess' ? 'li:' : '') + norma(u) : '';
function jugadorPuesto() {   // el que está elegido en «Partidas»
  const lee = k => { try { return JSON.parse(root.localStorage.getItem('arana.profesor.' + k)); } catch (e) { return null; } }, us = lee('usuario') || {};
  return lee('fuente') === 'lichess' ? jugadorDe(us.lichess, 'lichess') : jugadorDe(us.chesscom);
}
function deQuien(e, p) {   // e: un análisis sin «de»; p: su partida
  if (!p) return ''; const b = norma(p.blancas), n = norma(p.negras), r = norma(e.rival);
  return r && r === b && r !== n ? n : r && r === n && r !== b ? b : p.usuario === b || p.usuario === n ? p.usuario : '';
}
/* Los análisis de un jugador. Los que no se sabe de quién son no se borran, y solo salen si en esta cuenta no hay de nadie más */
async function historialDe(jugador) {
  if (!jugador) return analisis();
  const yo = quien(), sin = (await pedir('analisis', 'getAll')).filter(e => !e.de && duenno(e) === yo);
  if (sin.length) {
    const ps = new Map(); for (const p of await pedir('partidas', 'getAll')) { ps.set(p.url, p); if (p.link) ps.set(p.link, p); }
    const sabidos = sin.map(e => { const x = limpia(e), de = deQuien(e, ps.get(e.link || String(x.id).split(/\d{4}\.\d\d\.\d\d/)[0])); return de && Object.assign(x, { de }); }).filter(Boolean);
    if (sabidos.length && quien() === yo) await guardarAnalisis(sabidos);
  }
  const es = await analisis(), hay = new Set(es.map(e => e.de).filter(Boolean)), solo = hay.size === 1 && hay.has(jugador);
  return es.filter(e => e.de ? e.de === jugador : solo);
}
async function porTramo(tramoDe) { const r = {}; for (const e of await analisis()) { const k = tramoDe(e); (r[k] || (r[k] = {}))[e.id] = e; } return r; }
const recibirAnalisis = (es, cuenta) => poner({ analisis: es.map(e => marca(e, cuenta)) });
const pasarAnalisis = async (de, a) => poner({ analisis: (await pedir('analisis', 'getAll')).filter(e => duenno(e) === de).map(e => Object.assign({}, e, { base: e.base || e.id, cuenta: a })) });
async function borrarAnalisis(cuenta) {
  const ids = (await pedir('analisis', 'getAll')).filter(e => duenno(e) === cuenta).map(e => e.id), d = await abrir(); if (!d) { ids.forEach(i => mem.analisis.delete(i)); return; }
  await new Promise((ok, no) => { const t = d.transaction('analisis', 'readwrite'); ids.forEach(i => t.objectStore('analisis').delete(i)); t.oncomplete = ok; t.onerror = t.onabort = () => no(t.error); });
}
/* Al borrar una cuenta (después de borrarAnalisis): las partidas de esos usuarios, sus jugadas y sus análisis enteros. Se quedan las que también son de «otros»
   (los usuarios de las demás cuentas de este aparato). todo: no hay nadie más, así que se van también los de partidas pegadas */
async function borrarPartidas(usuarios, otros, todo) {
  const os = [...(otros || []).map(norma), ...(await pedir('analisis', 'getAll')).map(e => e.de).filter(Boolean)], us = [...new Set([].concat(usuarios).map(norma))].filter(u => u && !os.includes(u)), es = (p, x) => p.usuario === x || norma(p.blancas) === x || norma(p.negras) === x;
  const ps = us.length ? (await pedir('partidas', 'getAll')).filter(p => us.some(u => es(p, u)) && !os.some(o => es(p, o))) : [], urls = ps.map(p => p.url), links = ps.map(p => p.link || p.url);
  const enteros = (await pedir('estado', 'getAllKeys')).filter(k => k.startsWith('entero:') && (todo || links.some(l => k.startsWith('entero:' + l + '20')))), ix = await pedir('estado', 'get', 'enteros');   // detrás del enlace va la fecha
  const quita = { partidas: urls, pgn: urls, estado: [...enteros, ...us.map(u => 'sync:' + u)] }, d = await abrir();
  if (ix) await poner({ estado: [{ k: 'enteros', ids: ix.ids.filter(x => !enteros.includes('entero:' + x)) }] });
  if (!d) { for (const s in quita) quita[s].forEach(k => mem[s].delete(k)); return; }
  await new Promise((ok, no) => { const t = d.transaction(Object.keys(quita), 'readwrite'); for (const s in quita) for (const k of quita[s]) t.objectStore(s).delete(k); t.oncomplete = ok; t.onerror = t.onabort = () => no(t.error); });
}
/* El análisis entero de una partida abierta (0.70.0): al volver a ella, sus errores y vídeos salen al momento. Se guardan los 40 últimos */
async function guardarEntero(id, an) {
  const ix = (await pedir('estado', 'get', 'enteros')) || { k: 'enteros', ids: [] }, sobra = ix.ids.filter(x => x !== id); ix.ids = [id, ...sobra].slice(0, 40);
  await poner({ estado: [{ k: 'entero:' + id, an }, ix, ...sobra.slice(39).map(x => ({ k: 'entero:' + x }))] });
}
const entero = async id => { const r = await pedir('estado', 'get', 'entero:' + id); return r && r.an || null; };
const guardarAnalisis = async es => {
  es = await Promise.all([].concat(es).map(async e => {   // la misma partida, analizada por los dos que la jugaron: cada uno guarda el suyo
    const y = e.de && await pedir('analisis', 'get', marca(e, quien()).id); return y && y.de && y.de !== e.de ? Object.assign({}, e, { id: e.id + '~' + e.de }) : e;
  }));
  await poner({ analisis: es.map(e => marca(e, quien())) }); if (root.Cuenta) root.Cuenta.cambioAnalisis(es);
};

/* ───── Cómo le va: en total, con cada color y con cada apertura (sin Stockfish, al momento) ───── */
const puntosDe = p => p.res === '1/2-1/2' ? .5 : (p.res === '1-0') === (p.lado === 0) ? 1 : 0;
const AP_ES = { 'Caro Kann Defense': 'Caro-Kann', 'Queens Pawn Opening': 'Peón de dama', 'Scotch Game': 'Escocesa', 'French Defense': 'Francesa', 'Kings Pawn Opening': 'Peón de rey',
  'Scandinavian Defense': 'Escandinava', 'Sicilian Defense': 'Siciliana', 'Closed Sicilian Defense': 'Siciliana', 'Alapin Sicilian Defense': 'Siciliana', 'Ruy Lopez Opening': 'Española (Ruy López)', 'Philidor Defense': 'Philidor', 'Italian Game': 'Italiana',
  'Giuoco Piano Game': 'Italiana', 'English Opening': 'Inglesa', 'Queens Gambit': 'Gambito de dama', 'Four Knights Game': 'Cuatro caballos', 'Three Knights Opening': 'Tres caballos', 'Petrovs Defense': 'Petrov',
  'Pirc Defense': 'Pirc', 'Bishops Opening': 'Apertura del alfil', 'Van t Kruijs Opening': "Van 't Kruijs (1.e3)", 'Reti Opening': 'Réti', 'Vienna Game': 'Vienesa', 'Indian Game': 'India', 'Kings Indian Defense': 'India de rey',
  'Kings Indian Attack': 'Ataque indio de rey', 'Nimzo Indian Defense': 'Nimzoindia', 'Old Indian Defense': 'India antigua', 'Ponziani Opening': 'Ponziani', 'Nimzowitsch Defense': 'Nimzowitsch', 'Slav Defense': 'Eslava', 'London System': 'Sistema Londres',
  'Modern Defense': 'Moderna', 'Center Game': 'Apertura del centro', 'Englund Gambit': 'Gambito Englund', 'Alekhines Defense': 'Alekhine', 'Kings Gambit': 'Gambito de rey', 'Nimzowitsch Larsen Attack': 'Larsen (1.b3)', 'Kings Fianchetto Opening': 'Fianchetto de rey (1.g3)',
  'Dutch Defense': 'Holandesa', 'Owens Defense': 'Owen (1…b6)', 'Birds Opening': 'Bird (1.f4)', 'Colle System': 'Sistema Colle', 'Budapest Gambit': 'Gambito Budapest', 'Danish Gambit': 'Gambito danés', 'Tarrasch Defense': 'Tarrasch', 'Undefined': 'Sin nombre', '': 'Sin nombre' };
function familia(ap) { const n = (/^(.*?\b(?:Defense|Game|Opening|Gambit|Attack|System))\b/.exec(ap || '') || [0, ap || ''])[1]; return AP_ES[n] || n; }
function resumen(ps) {
  const cuenta = () => ({ n: 0, g: 0, t: 0, p: 0 }), mas = (x, p) => { const v = puntosDe(p); x.n++; v === 1 ? x.g++ : v ? x.t++ : x.p++; x.pct = Math.round(100 * (x.g + x.t / 2) / x.n); };
  const r = { total: cuenta(), color: [cuenta(), cuenta()], aperturas: [{}, {}] };
  for (const p of ps) { mas(r.total, p); mas(r.color[p.lado], p); const f = familia(p.apertura); mas(r.aperturas[p.lado][f] || (r.aperturas[p.lado][f] = cuenta()), p); }
  r.aperturas = r.aperturas.map(a => Object.entries(a).map(([nombre, x]) => Object.assign({ nombre }, x)).sort((a, b) => b.n - a.n));
  return r;
}

const API = { PERIODOS, desdeDe, sincronizar, alDia, ultima, lista, pgn, analisis, jugadorDe, jugadorPuesto, historialDe, guardarAnalisis, porTramo, recibirAnalisis, pasarAnalisis, borrarAnalisis, borrarPartidas, guardarEntero, entero, resumen, familia, nombreAp, puntosDe, deChessCom, Freno };
if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.Partidas = API;
})(typeof self !== 'undefined' ? self : this);
