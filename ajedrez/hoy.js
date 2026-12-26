/* La tarjeta «Hoy» (1.3.0, lo pidió Juan): la racha de días y el objetivo de cada día, un vídeo y tres ejercicios.
   Un día cuenta para la racha con que haga una sola cosa. Lo apunta cuenta.js (Cuenta.hecho); aquí solo se enseña.
   La página pone <section id="hoy"></section> y carga este archivo detrás. Con data-linea sale en una sola línea (1.7.0, en Partidas), y no sale
   si aún no ha hecho nada: siete círculos vacíos no animan a nadie. */
(function () {
'use strict';
const css = document.createElement('style');
css.textContent = `
#hoy{background:rgba(16,20,33,.94); border:1px solid rgba(94,232,255,.22); border-radius:14px; padding:14px 16px; margin:0 0 12px; color:#fff}
#hoy .hy-r{margin:0; font-size:19px; font-weight:700; line-height:1.3}
#hoy .hy-n{margin:2px 0 0; color:rgba(235,235,245,.7); font-size:15px; line-height:1.4}
#hoy ol{display:grid; grid-template-columns:repeat(7,1fr); gap:4px; list-style:none; margin:12px 0; padding:0; text-align:center; font-size:13px; color:rgba(235,235,245,.7)}
#hoy li{position:relative} #hoy li span{position:absolute; left:0; width:1px; height:1px; overflow:hidden; clip-path:inset(50%)}
#hoy li i{display:block; width:28px; height:28px; line-height:26px; margin:0 auto 4px; border-radius:50%; border:1px solid rgba(235,235,245,.3); font-style:normal; font-weight:800; font-size:15px; color:#14160f}
#hoy li.si i{background:#3dff99; border-color:#3dff99} #hoy li.hoy{color:#fff; font-weight:700} #hoy li.hoy i{border-color:#5ee8ff}
#hoy a{display:flex; align-items:center; gap:10px; min-height:44px; color:#fff; text-decoration:none; border-top:1px solid rgba(94,232,255,.16); font-size:16px}
#hoy a b{margin-left:auto; font-weight:600; color:#5ee8ff; font-variant-numeric:tabular-nums} #hoy a.ya b{color:#3dff99}
#hoy[data-linea]{padding:0 16px} #hoy[data-linea] a{border:0; justify-content:space-between; flex-wrap:wrap; gap:0 12px} #hoy[data-linea] b{margin:0; color:#fff} #hoy[data-linea] span{color:rgba(235,235,245,.7); font-size:15px}
#hoy a:focus-visible{outline:2px solid #5ee8ff; outline-offset:2px}`;
document.head.appendChild(css);
const caja = document.getElementById('hoy'), q = new URLSearchParams(location.search), mas = new URLSearchParams();
for (const k of ['plat', 'app']) if (q.get(k)) mas.set(k, q.get(k)); const cola = mas.toString() ? '?' + mas : '';
function pintar() {
  const r = Cuenta.racha(), { v, e } = r.hoy, listo = v >= 1 && e >= 3;
  if ('linea' in caja.dataset) {
    caja.hidden = !r.semana.some(d => d.si);
    caja.innerHTML = `<a href="cuenta.html${cola}"><b>${r.dias ? `${r.dias} ${r.dias === 1 ? 'día' : 'días'} de racha` : 'Racha parada'}</b><span>Hoy: ${v ? 'vídeo ✓' : 'falta un vídeo'} · ${e >= 3 ? 'ejercicios ✓' : `${e} de 3 ejercicios`}</span></a>`; return;
  }
  const tit = r.dias ? `${r.dias} ${r.dias === 1 ? 'día' : 'días'} de racha` : 'Empiece hoy su racha';
  const nota = listo ? 'Objetivo de hoy cumplido. ¡Muy bien!' : v + e ? 'Hoy ya cuenta. Le falta un poco para el objetivo.' : r.dias ? 'Haga algo hoy para no perderla.' : 'Vea un vídeo o resuelva un ejercicio y el día cuenta.';
  const meta = (url, txt, n, de) => `<a href="${url + cola}"${n >= de ? ' class="ya"' : ''}>${txt}<b>${n >= de ? '✓ Hecho' : `${n} de ${de}`}</b></a>`;
  caja.innerHTML = `<p class="hy-r">${tit}</p><p class="hy-n">${nota}</p>
    <ol aria-label="Los últimos siete días">${r.semana.map((d, i) => `<li class="${d.si ? 'si' : ''}${i === 6 ? ' hoy' : ''}"><i aria-hidden="true">${d.si ? '✓' : ''}</i>${i === 6 ? 'Hoy' : 'DLMXJVS'[d.sem]}<span>${d.si ? ' hecho' : ' sin hacer'}</span></li>`).join('')}</ol>
    ${meta('clases.html', 'Ver un vídeo', v, 1)}${meta('teoria.html', 'Resolver 3 ejercicios', e, 3)}`;
}
pintar(); addEventListener('progreso', pintar); addEventListener('hecho', pintar);
document.addEventListener('visibilitychange', () => { if (!document.hidden) pintar(); });   // si pasó la medianoche
})();
