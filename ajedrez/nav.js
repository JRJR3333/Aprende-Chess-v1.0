/* La cabecera de cada página y la barra de abajo con las cuatro pestañas (1.8.0). También registra ../sw.js (sin internet).
   Cada página la carga al principio del <body>: <script src="nav.js" data-aqui="aprender" data-tit="Clases" data-atras="aprender.html"></script>
     data-aqui: su pestaña (vacío: sin barra) · data-tit: el título · data-atras: a dónde lleva «‹»; sin él, no sale
   Nav.titulo(txt), Nav.marcar(pestaña) y Nav.acciones(html), Nav.atras(url) la cambian después. Una sección nueva va dentro de «Aprender» (aprender.html), no aquí. */
(function (root) {
'use strict';
const SECCIONES = [
  ['inicio', 'Hoy', 'profesor.html', 'M4 11l8-7 8 7v9h-5v-6H9v6H4z'],
  ['partidas', 'Partidas', 'profesor.html#partidas', 'M4 4h16v16H4zM12 4v16M4 12h16'],
  ['aprender', 'Aprender', 'aprender.html', 'M12 6c-2-1.6-5-2-9-2v14c4 0 7 .4 9 2 2-1.6 5-2 9-2V4c-4 0-7 .4-9 2zM12 6v14'],
  ['ajustes', 'Ajustes', 'cuenta.html', 'M4 7h9M17 7h3M4 17h3M11 17h9M13 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0M7 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0']
];
const { aqui, tit, atras } = document.currentScript.dataset, q = new URLSearchParams(location.search), pasa = new URLSearchParams();
for (const k of ['plat', 'app']) if (q.get(k)) pasa.set(k, q.get(k));   // en qué aparato está: se conserva al cambiar de sección
const con = url => { const [u, h] = url.split('#'), [a, b] = u.split('?'), p = new URLSearchParams(b); pasa.forEach((v, k) => p.set(k, v)); return a + (p.toString() ? '?' + p : '') + (h ? '#' + h : ''); };
const ICONO = { atras: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>', mas: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h.01M12 12h.01M19 12h.01" style="stroke-width:4"/></svg>', filtro: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M7 12h10M10 17h4"/></svg>' };

const css = document.createElement('style');
css.textContent = `
.nv{max-width:560px; margin:0 auto; padding:calc(env(safe-area-inset-top,0px) + 12px) 20px 10px; display:flex; align-items:center; gap:12px; min-height:56px}
.nv h1{flex:1; margin:0; font-size:30px; font-weight:800; line-height:1.1; letter-spacing:-.01em; overflow-wrap:break-word}
.nv-l{flex:none; width:40px; height:40px; border-radius:10px} .nv-m{display:flex; gap:8px; min-width:0} .nv-m .ib{flex:none} .nv-m .chip{min-width:0; line-height:1.15; text-align:left}
@media(max-width:400px){.nv-m .chip{padding:0 12px} .nv-m .chip svg{display:none}} @media(max-width:340px){.nv h1{font-size:27px} .nv{gap:8px}}
.nt{position:fixed; inset:auto 0 0; z-index:10; background:var(--home); border-top:1px solid var(--line); padding-bottom:env(safe-area-inset-bottom,0px)}
.nt div{display:grid; grid-template-columns:repeat(4,1fr); max-width:560px; margin:0 auto}
.nt a{display:grid; justify-items:center; align-content:center; gap:3px; min-height:66px; font-size:13px; font-weight:600; color:var(--muted); text-decoration:none}
.nt svg{width:26px; height:26px; fill:none; stroke:currentColor; stroke-width:2; stroke-linejoin:round; stroke-linecap:round}
.nt a[aria-current]{color:var(--cyan)} .nt a[aria-current] svg{fill:var(--suave)} .nt a:focus-visible{outline-offset:-3px}`;
document.head.appendChild(css);

const h = document.createElement('header'); h.className = 'nv';
h.innerHTML = (atras ? `<a class="ib" href="${con(atras)}" aria-label="Volver">${ICONO.atras}</a>` : '<img class="nv-l" src="../icon-192.png" alt="" hidden>') + '<h1></h1><div class="nv-m"></div>';
h.querySelector('h1').textContent = tit || ''; document.currentScript.after(h);
const b = document.createElement('nav'); b.className = 'nt'; b.setAttribute('aria-label', 'Secciones'); b.hidden = !aqui;
b.innerHTML = '<div>' + SECCIONES.map(([id, txt, url, d]) => `<a href="${con(url)}" data-tab="${id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>${txt}</a>`).join('') + '</div>';
h.after(b);
const marcar = id => { b.querySelectorAll('a').forEach(a => { if (a.dataset.tab === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }); const l = h.querySelector('.nv-l'); if (l) l.hidden = id !== 'inicio'; };
marcar(aqui);
// replace: cambiar de pestaña no llena el historial, y «atrás» sale de la app. Tocar la pestaña en la que ya está, desde una lista de dentro, vuelve a su principio
// si se llegó desde la página a la que lleva «‹», se vuelve a ella: así el «atrás» del móvil no se queda un paso sin hacer nada
const vino = url => { try { const r = new URL(document.referrer); return history.length > 1 && r.origin === location.origin && r.pathname === new URL(url).pathname && r.pathname !== location.pathname; } catch (e) { return false; } };
const ir = a => { if (new URL(a.href).href !== location.href) location.replace(a.href); else scrollTo(0, 0); };
b.onclick = e => { const a = e.target.closest('a'); if (a) { e.preventDefault(); ir(a); } };
{ const a = h.querySelector('a.ib'); if (a) a.onclick = e => { e.preventDefault(); if (vino(a.href)) history.back(); else location.replace(a.href); }; }
root.Nav = { ICONO, con, marcar, titulo: t => { h.querySelector('h1').textContent = t; }, acciones: t => { const m = h.querySelector('.nv-m'); m.innerHTML = t; return m; }, atras: url => { const a = h.querySelector('a.ib'); if (a) a.href = con(url); }, cabecera: si => { h.hidden = !si; }, barra: si => { b.hidden = !si; } };
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('../sw.js').catch(() => {});
})(self);
