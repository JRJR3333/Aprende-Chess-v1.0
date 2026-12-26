/* El siguiente paso (1.7.0): qué le conviene hacer ahora a cada persona. Aquí se decide; se pinta en profesor.html («Ahora le toca»).
     Siguiente.causas(analisis)              los fallos que más se le repiten: [{ causa, veces, partidas }], sin «posicion», que es demasiado general
     Siguiente.temaDe(causa, temas, hechos)  el tema de teoría que trabaja ese fallo: { tema, faltan, repaso }. Usa «causas» de teoria/temas.js; hechos: lo de arana.profesor.teoria
     Siguiente.partida(partidas)             en cuál buscar su primer fallo: la última que perdió, mejor reciente y a ritmo lento
     Siguiente.pasos({ … })                  lo que puede hacer, por orden: se enseña el primero y «Hacer otra cosa» pasa al siguiente
   Prueba: node ajedrez/pruebas/siguiente.js */
(function (root) {
'use strict';
const DIA = 86400, RITMOS = ['rapid', 'daily', 'blitz', 'bullet'];
const perdida = p => (p.res === '1-0' && p.lado === 1) || (p.res === '0-1' && p.lado === 0);
function causas(analisis) {
  const m = {}; for (const e of analisis) for (const k in e.causas || {}) if (k !== 'posicion' && e.causas[k]) { const x = m[k] || (m[k] = { causa: k, veces: 0, partidas: 0 }); x.veces += e.causas[k]; x.partidas++; }
  return Object.values(m).sort((a, b) => b.veces - a.veces);
}
function temaDe(causa, temas, hechos) {
  const ts = temas.filter(t => (t.causas || []).includes(causa)), faltan = t => t.practicas.length - (((hechos || {})[t.id] || {}).ok || []).length;
  const t = ts.find(t => faltan(t) > 0) || ts[0]; return t ? { tema: t, faltan: Math.max(0, faltan(t)), repaso: faltan(t) <= 0 } : null;
}
function partida(partidas, ahora) {
  const n = p => p.jugadas == null ? 99 : p.jugadas, ps = partidas.filter(p => p.lado >= 0 && p.res !== '*').sort((a, b) => b.fin - a.fin), desde = (ahora || Date.now() / 1000) - 30 * DIA;
  const malas = ps.filter(p => perdida(p) && n(p) >= 10), hace = malas.filter(p => p.fin >= desde);
  for (const r of RITMOS) { const p = hace.find(p => p.ritmo === r); if (p) return p; }
  return hace[0] || malas[0] || ps[0] || null;
}
/* todas: sus partidas, de la más nueva a la más vieja · analizada(p): su análisis o null · visto(p): si vio su vídeo · entera: links con el análisis completo guardado */
function pasos({ todas, analizada, analisis, visto, temas, hechos, entera }) {
  const v = [], mias = todas.filter(p => p.lado >= 0), ya = mias.filter(p => { const a = analizada(p); return a && !a.vacia; }), rival = p => p.lado ? p.blancas : p.negras;
  if (!mias.length && !analisis.length) return v;
  if (mias.length && !ya.length) v.push({ que: 'primero', titulo: 'Ver su primer fallo', texto: 'Busco la última partida que perdió y le explico el error que más le costó.', boton: 'Ver mi primer fallo' });
  const p = ya[0], a = p && analizada(p);
  if (p && p.link && a.grave + a.error > 0 && !visto(p)) { const e = !!(entera && entera.has(p.link)); v.push({ que: 'video', p, titulo: `Ver qué falló contra ${rival(p)}`, texto: a.grave + a.error === 1 ? 'Un error importante, con la jugada buena.' : `${a.grave + a.error} errores importantes, con la jugada buena de cada uno.`, boton: e ? '▶ Ver el vídeo' : 'Ver sus errores', video: e }); }
  for (const c of causas(analisis).filter(c => c.partidas > 1)) {
    const t = temaDe(c.causa, temas, hechos); if (!t || t.repaso || v.some(x => x.tema === t.tema)) continue;
    v.push({ que: 'tema', tema: t.tema, titulo: `Practicar: ${t.tema.titulo}`, texto: `Trabaja ${v.some(x => x.que === 'tema') ? 'otro fallo que se le repite' : 'lo que más se le repite'}: en ${c.partidas} de sus ${analisis.length} partidas analizadas.`, boton: `Empezar · ${t.faltan} ${t.faltan === 1 ? 'ejercicio' : 'ejercicios'}` });
  }
  if (ya.length && !analizada(mias[0])) v.push({ que: 'ultima', p: mias[0], titulo: 'Mirar su última partida', texto: `Contra ${rival(mias[0])}. Aún no la he analizado.`, boton: 'Analizar' });
  v.push({ que: 'clase', titulo: v.length ? 'Ver una clase' : 'Por hoy está hecho.', texto: v.length ? 'Una idea explicada en vídeo.' : 'Si le apetece seguir, hay clases en vídeo.', boton: 'Ver una clase' });
  return v;
}
const API = { causas, temaDe, partida, pasos };
if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.Siguiente = API;
})(typeof self !== 'undefined' ? self : globalThis);
