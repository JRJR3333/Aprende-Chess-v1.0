/* La racha de días y el objetivo de hoy, un vídeo y tres ejercicios (1.3.0; desde la 1.8.0 solo sale en «Inicio»).
   Un día cuenta para la racha con que haga una sola cosa. Lo apunta cuenta.js (Cuenta.hecho); aquí solo se enseña.
   La página pone <section id="hoy"></section> y carga este archivo detrás. No sale si aún no ha hecho nada: siete círculos vacíos no animan a nadie. */
(function () {
'use strict';
const css = document.createElement('style');
css.textContent = `
#hoy{margin:0 0 18px} #hoy h2{margin:0} #hoy p{margin:2px 0 0}
#hoy ol{display:grid; grid-template-columns:repeat(7,1fr); list-style:none; margin:12px 0 0; padding:0; text-align:center; font-size:14px; color:var(--muted)}
#hoy li{position:relative} #hoy li span{position:absolute; left:0; width:1px; height:1px; overflow:hidden; clip-path:inset(50%)}
#hoy li i{display:grid; place-items:center; width:34px; height:34px; margin:0 auto 4px; border-radius:50%; background:var(--card); color:var(--sobre-oro); font-style:normal; font-weight:800}
#hoy li.si i{background:var(--oro)} #hoy li.hoy{color:var(--ink); font-weight:700} #hoy li.hoy:not(.si) i{background:none; box-shadow:inset 0 0 0 2.5px var(--oro)}`;
document.head.appendChild(css);
const caja = document.getElementById('hoy');
function pintar() {
  const r = Cuenta.racha(), { v, e } = r.hoy; caja.hidden = !r.semana.some(d => d.si);
  caja.innerHTML = `<h2>${r.dias ? `${r.dias} ${r.dias === 1 ? 'día' : 'días'} de racha` : 'Racha parada'}</h2>
    <p class="nota">Hoy: ${v ? 'vídeo ✓' : 'falta un vídeo'} · ${e >= 3 ? 'ejercicios ✓' : `${e} de 3 ejercicios`}</p>
    <ol aria-label="Los últimos siete días">${r.semana.map((d, i) => `<li class="${d.si ? 'si' : ''}${i === 6 ? ' hoy' : ''}"><i aria-hidden="true">${d.si ? '✓' : ''}</i>${i === 6 ? 'Hoy' : 'DLMXJVS'[d.sem]}<span>${d.si ? ' hecho' : ' sin hacer'}</span></li>`).join('')}</ol>`;
}
pintar(); addEventListener('progreso', pintar); addEventListener('hecho', pintar);
document.addEventListener('visibilitychange', () => { if (!document.hidden) pintar(); });   // si pasó la medianoche
})();
