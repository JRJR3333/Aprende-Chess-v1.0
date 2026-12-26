/* La animación al abrir la app (1.8.0, la pidió el dueño): un peón salta y se pone una corona, y el icono se va a su sitio en la cabecera.
   Una vez por apertura (sessionStorage), 1,5 segundos, y se salta tocando; la página se carga debajo mientras tanto. Con «reducir movimiento» no sale.
   La página la carga después de nav.js. El mismo dibujo es el icono: ../icono.svg (los PNG salen de él). */
(function () {
'use strict';
try { if (sessionStorage.getItem('arana.profesor.abierta')) return; sessionStorage.setItem('arana.profesor.abierta', '1'); } catch (e) { return; }
if (matchMedia('(prefers-reduced-motion:reduce)').matches || !Element.prototype.animate) return;
const PEON = 'M50 36a13 13 0 0 1 8.6 22.7h2.9a2.8 2.8 0 0 1 0 5.6h-3.8c.6 7.2 3.6 11.7 8.8 15.2 2.5 1.7 3.5 3.7 3.5 6.500v2H30v-2c0-2.8 1-4.8 3.5-6.5 5.2-3.5 8.2-8 8.8-15.200h-3.800a2.8 2.8 0 0 1 0-5.600h2.900A13 13 0 0 1 50 36z', CORONA = 'M35.5 19.5l7 6.600L50 14l7.5 12.1 7-6.6-2.3 17.200a22 22 0 0 1-24.4 0z';
const d = document.createElement('div'); d.id = 'entrada'; d.setAttribute('aria-hidden', 'true');
d.innerHTML = `<style>#entrada{position:fixed; inset:0; z-index:40; background:#fff; display:grid; place-items:center; align-content:center; gap:20px; overflow:hidden} #entrada svg{width:148px; height:148px; overflow:visible} #entrada p{margin:0; font:800 30px/1 var(--tit); color:var(--ink)} #entrada g{transform-box:fill-box; transform-origin:50% 100%} #entrada .fo{transform-origin:50% 50%}</style>
<svg viewBox="0 0 100 100"><defs><linearGradient id="enG" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#17a673"/><stop offset="1" stop-color="#0b7a53"/></linearGradient><clipPath id="enC"><rect width="100" height="100" rx="23"/></clipPath><clipPath id="enD"><path d="M50 0h50v100H50z"/></clipPath></defs>
<g class="fo"><rect width="100" height="100" rx="23" fill="url(#enG)"/><path class="so" clip-path="url(#enC)" d="M70 88L48 40 62 36 120 94v14H58z" fill="#075c3e" opacity=".45"/></g>
<g class="pe"><path d="${PEON}" fill="#fff"/><path d="${PEON}" fill="#d5e8de" clip-path="url(#enD)"/></g><g class="co"><path d="${CORONA}" fill="#ffc53d"/><path d="${CORONA}" fill="#eda915" clip-path="url(#enD)"/></g></svg><p>Aprende Chess</p>`;
document.body.appendChild(d);
const $ = s => d.querySelector(s), A = (e, k, o) => (typeof e === 'string' ? $(e) : e).animate(k, { fill: 'both', ...o }).finished, baja = 'cubic-bezier(.5,0,.9,.5)', sube = 'cubic-bezier(.2,.9,.3,1)', fin = () => d.remove();
d.onclick = fin; const seguro = setTimeout(fin, 2500);   // pase lo que pase, se quita
(async () => {
  A('.fo', [{ transform: 'scale(.5)', opacity: 0 }, { transform: 'scale(1.06)', opacity: 1, offset: .7 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'ease-out' });
  A('.so', [{ opacity: 0 }, { opacity: .45 }], { duration: 150, delay: 330 });
  A('.pe', [{ transform: 'translateY(-150px)', opacity: 0, easing: baja }, { transform: 'none', opacity: 1, offset: .26 }, { transform: 'scale(1.16,.8)', offset: .34 }, { transform: 'none', offset: .42, easing: sube }, { transform: 'translateY(-14px) scale(.96,1.05)', offset: .56, easing: baja }, { transform: 'none', offset: .7 }, { transform: 'scale(1.1,.88)', offset: .78 }, { transform: 'none' }], { duration: 780, delay: 120 });
  A('.co', [{ transform: 'translateY(-150px) rotate(-30deg)', opacity: 0 }, { transform: 'translateY(-90px) rotate(-22deg)', opacity: 1, offset: .2, easing: baja }, { transform: 'none', offset: .5 }, { transform: 'translateY(7px) scale(1.06,.9)', offset: .62 }, { transform: 'rotate(6deg)', offset: .78 }, { transform: 'none', opacity: 1 }], { duration: 560, delay: 500 });
  await A('p', [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 220, delay: 720, easing: 'ease-out' }); await new Promise(ok => setTimeout(ok, 210));
  const l = document.querySelector('.nv-l'), b = l && !l.hidden && l.getBoundingClientRect(), a = $('svg').getBoundingClientRect();
  A('p', [{ opacity: 1 }, { opacity: 0 }], { duration: 120 }); d.style.pointerEvents = 'none';
  A(d, [{ backgroundColor: '#ffffff' }, { backgroundColor: 'rgba(255,255,255,0)' }], { duration: 300, delay: 40 });
  await A('svg', b && b.width ? [{ transform: 'none' }, { transform: `translate(${b.x + b.width / 2 - a.x - a.width / 2}px,${b.y + b.height / 2 - a.y - a.height / 2}px) scale(${b.width / a.width})` }] : [{ opacity: 1 }, { opacity: 0 }], { duration: 340, easing: 'cubic-bezier(.6,0,.2,1)' });
  clearTimeout(seguro); fin();
})().catch(fin);
})();
