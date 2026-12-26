/* Las hojas que suben desde abajo (1.8.0): filtros, «···» y todo lo que no hace falta ver siempre.
     <dialog class="hoja" id="hX" data-tit="Título">…</dialog>
     Hoja.abrir('#hX')   la abre · Hoja.cerrar()   la cierra (también la X, tocar fuera, Esc y «atrás»)
     Hoja.dejar()        la cierra para ir a otra cosa: otra pantalla o un vídeo. Un <button data-ir> dentro de la hoja lo hace solo antes de su onclick
   «Atrás» con una hoja abierta la cierra. Se carga antes que visor.js y que el código de la página: así su «popstate» es el primero en enterarse. */
(function (root) {
'use strict';
const X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
let d = null, callar = false, antes = null;
function montar(h) {
  if (h.querySelector('.hj-c')) return;
  h.insertAdjacentHTML('afterbegin', `<div class="hj-c"><h2></h2><button type="button" class="ib" aria-label="Cerrar">${X}</button></div>`); h.querySelector('.hj-c h2').textContent = h.dataset.tit || ''; h.setAttribute('aria-label', h.dataset.tit || 'Opciones');
  h.querySelector('.hj-c .ib').onclick = cerrar; h.addEventListener('cancel', e => { e.preventDefault(); cerrar(); }); h.addEventListener('click', e => { if (e.target === h) cerrar(); });
  h.addEventListener('click', e => { if (e.target.closest('[data-ir]')) dejar(); }, true);
}
function quitar() { if (!d) return; const x = d; d = null; x.close(); if (x.alCerrar) x.alCerrar(); if (antes && antes.isConnected) antes.focus({ preventScroll: true }); }
function abrir(q) {
  const h = typeof q === 'string' ? document.querySelector(q) : q; if (d === h) return; if (d) dejar(); montar(h); antes = document.activeElement;
  if (!(history.state || {}).hoja) history.pushState(Object.assign({}, history.state, { hoja: 1 }), '');
  d = h; if (h.open) h.close(); h.showModal(); h.scrollTop = 0;
}
function cerrar() { if (!d) return; quitar(); if ((history.state || {}).hoja) { callar = true; history.back(); } }
/* La entrada del historial se queda, para no perder el toque (Safari solo deja sonar un vídeo dentro de él); al volver se salta sola */
const dejar = () => { antes = null; quitar(); };
addEventListener('popstate', e => {
  if (callar) { callar = false; e.stopImmediatePropagation(); return; }
  if (d) { e.stopImmediatePropagation(); quitar(); return; }
  if (e.state && e.state.hoja) { callar = true; history.back(); }
});
if ((history.state || {}).hoja) { const s = Object.assign({}, history.state); delete s.hoja; history.replaceState(s, ''); }
root.Hoja = { abrir, cerrar, dejar, abierta: () => d };
})(self);
