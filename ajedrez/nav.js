/* La cabecera del profesor: el título y las pestañas de sus secciones. También registra ../sw.js (sin internet).
   Cada página la carga al principio del <body>: <script src="nav.js" data-aqui="clases"></script>
   Para añadir una sección basta con su línea en SECCIONES (y su archivo en sw.js). */
(function () {
'use strict';
const SECCIONES = [
  { id: 'partidas', txt: 'Partidas', url: 'profesor.html' },
  { id: 'clases', txt: 'Clases', url: 'clases.html' },
  { id: 'teoria', txt: 'Teoría', url: 'teoria.html' },
  { id: 'repertorio', txt: 'Repertorio', url: 'repertorio.html' }
];
const aqui = document.currentScript.dataset.aqui, q = new URLSearchParams(location.search), pasa = new URLSearchParams();
for (const k of ['plat', 'app']) if (q.get(k)) pasa.set(k, q.get(k));   // en qué aparato está: se conserva al cambiar de sección
const cola = pasa.toString() ? '?' + pasa : '';

const css = document.createElement('style');
css.textContent = `
.nv{position:sticky; top:0; z-index:5; padding:calc(env(safe-area-inset-top,0px) + 8px) 12px 0; background:rgba(9,10,20,.96); border-bottom:1px solid rgba(94,232,255,.22); color:#fff; font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",Roboto,system-ui,sans-serif}
.nv-a{min-height:44px; display:flex; align-items:center; gap:10px; max-width:720px; margin:0 auto}
.nv-a b{font-size:17px; flex:1}
.nv a.nv-c{flex:none; min-width:44px; min-height:44px; padding:12px 14px; font-size:14px; line-height:18px; font-weight:600; color:#5ee8ff; border:1px solid rgba(94,232,255,.4); border-radius:999px}
.nv a.nv-c.si{width:44px; min-width:44px; height:44px; padding:0; line-height:42px; background:#5ee8ff; color:#090a14; font-size:16px}
.nv nav{display:flex; max-width:720px; margin:4px auto 0; overflow-x:auto; scrollbar-width:none}
.nv nav::-webkit-scrollbar{display:none}
.nv a{flex:1 0 auto; text-align:center; padding:12px 8px 10px; color:rgba(235,235,245,.7); text-decoration:none; font-size:15px; border-bottom:3px solid transparent; -webkit-tap-highlight-color:transparent}
.nv a[aria-current]{color:#fff; font-weight:600; border-color:#5ee8ff}
.nv :focus-visible{outline:2px solid #5ee8ff; outline-offset:-2px}`;
document.head.appendChild(css);

const h = document.createElement('header'); h.className = 'nv';
h.innerHTML = '<div class="nv-a"><b>Profesor de ajedrez</b><a class="nv-c" href="cuenta.html' + cola + '"' + (aqui === 'cuenta' ? ' aria-current="page"' : '') + '></a></div><nav aria-label="Secciones del profesor">' +
  (aqui === 'empezar' ? [] : SECCIONES).map(s => `<a href="${s.url + cola}"${s.id === aqui ? ' aria-current="page"' : ''}>${s.txt}</a>`).join('') + '</nav>';
if (aqui === 'empezar') h.querySelector('nav').remove();   // la bienvenida: sin pestañas, solo «Ya tengo cuenta»
document.currentScript.after(h);
// arriba a la derecha, su cuenta (1.2.0): la inicial si ha entrado; si no, «Entrar»
{ const a = h.querySelector('.nv-c'), p = self.Cuenta && Cuenta.perfil(); a.textContent = p ? (p.nombre || '?').slice(0, 1).toUpperCase() : 'Entrar'; a.classList.toggle('si', !!p); a.setAttribute('aria-label', p ? 'Su cuenta: ' + p.nombre : 'Entrar en su cuenta');
  if (aqui === 'empezar') { a.textContent = 'Ya tengo cuenta'; a.removeAttribute('aria-label'); a.href = 'cuenta.html' + (cola ? cola + '&' : '?') + 'entrar=1'; a.hidden = !(self.Cuenta && Cuenta.configurada()); } }
// replace: cambiar de pestaña no llena el historial, y «atrás» sale del profesor
h.querySelectorAll('a').forEach(a => { a.onclick = e => { e.preventDefault(); if (!a.hasAttribute('aria-current')) location.replace(a.href); }; });
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('../sw.js').catch(() => {});
})();
