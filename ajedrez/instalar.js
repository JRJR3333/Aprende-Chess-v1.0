/* La tarjeta «Tenerlo como una app» (1.5.0, la pidió Juan): enseña a poner el profesor en la pantalla de inicio. Sale abajo cuando la
   persona ya ha analizado una partida o ha visto un vídeo, y si la cierra no vuelve. En Android el botón lo da el navegador
   (beforeinstallprompt); en iPhone se explican los pasos. No sale si ya está instalada. Se carga después de cuenta.js y visor.js. */
(function (root) {
'use strict';
/* En el iPhone el icono no ve lo guardado en Safari, y Safari lo borra si pasa una semana sin entrar. Por eso en la bienvenida (la página pone
   <div id="instalarAqui">) se explica antes de que haya avance que perder, y tras el primer fallo se dice otra vez (Instalar.aviso) */
const CLAVE = 'arana.profesor.instalar';   // de este aparato, no de la cuenta
const puesta = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const cerrada = () => { try { return !!localStorage.getItem(CLAVE); } catch (e) { return true; } };
const UA = navigator.userAgent, iOS = /iPhone|iPad|iPod/.test(UA) || (/Mac/.test(UA) && navigator.maxTouchPoints > 1);
const PASOS = 'Pulse Compartir (a veces está dentro de «···») y luego «Añadir a pantalla de inicio»', enSafari = /Safari\//.test(UA) && !/CriOS|FxiOS|EdgiOS/.test(UA), nube = () => !!root.Cuenta && Cuenta.enNube();
/* Dónde queda su avance, y qué hacer para no perderlo */
root.Instalar = { aviso: () => nube() ? '' : 'Su avance se guarda solo en este aparato.' + (iOS && !puesta() ? ` Safari puede borrarlo si pasa una semana sin entrar. Para evitarlo, téngalo como una app. ${PASOS}. El icono empieza de cero: vuelva a escribir allí su usuario.` : '') };
const aqui = document.getElementById('instalarAqui');
if (aqui) { if (iOS && !puesta()) aqui.innerHTML = `<section class="card"><h2>En el iPhone, póngalo antes en su pantalla de inicio</h2><p class="nota">${enSafari ? PASOS + '. Ábralo desde el icono y empiece allí: lo que haga en Safari no pasa.' : 'Abra esta página en Safari y podrá ponerla como una app. Empiece desde el icono: lo que haga aquí no pasa.'}</p></section>`; return; }
if (puesta() || cerrada()) return;
let boton = null, caja = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); boton = e; mirar(); });
addEventListener('appinstalled', quitar);
function quitar() { try { localStorage.setItem(CLAVE, '1'); } catch (e) {} if (caja) caja.remove(); caja = null; }
async function haHecho() {
  if (root.Cuenta && Cuenta.racha().dias) return true;
  try { return !!root.Partidas && (await Partidas.analisis()).some(e => !e.vacia); } catch (e) { return false; }
}
async function mirar() { if (caja || cerrada() || !(boton || iOS) || !await haHecho() || caja) return; pintar(); }
function pintar() {
  const st = document.createElement('style');
  st.textContent = `
#instalar{position:fixed; z-index:15; left:12px; right:12px; bottom:calc(env(safe-area-inset-bottom,0px) + 12px); max-width:496px; margin:0 auto; background:#10142a; color:#fff; border:1px solid rgba(94,232,255,.45); border-radius:14px; padding:14px 16px; box-shadow:0 8px 30px rgba(0,0,0,.6); font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",Roboto,system-ui,sans-serif}
#instalar b{display:block; font-size:17px} #instalar p{margin:4px 0 0; font-size:15px; line-height:1.4; color:rgba(235,235,245,.8)}
#instalar div{display:flex; gap:8px; margin-top:12px}
#instalar button{flex:1; display:flex; align-items:center; justify-content:center; min-height:44px; padding:0 12px; border-radius:12px; border:1px solid rgba(94,232,255,.4); background:none; color:#fff; font:inherit; font-size:15px; font-weight:600; text-align:center; text-decoration:none; cursor:pointer}
#instalar .si{background:#5ee8ff; border-color:#5ee8ff; color:#090a14}
#instalar :focus-visible{outline:2px solid #fff; outline-offset:2px}`;
  document.head.appendChild(st);
  const txt = !iOS ? 'Con su icono, a pantalla completa y también sin conexión.'
    : !enSafari ? 'Abra esta página en Safari y podrá ponerla en su pantalla de inicio.'
    : `${PASOS}. ${nube() ? 'Al abrir el icono, entre con su correo y sale todo su avance.' : 'El icono empieza de cero, así que cuanto antes, mejor. Safari puede borrar su avance si pasa una semana sin entrar.'}`;
  caja = document.createElement('section'); caja.id = 'instalar'; caja.setAttribute('aria-label', 'Tenerlo como una app');
  caja.innerHTML = `<b>Téngalo como una app</b><p>${txt}</p><div>${!iOS ? '<button type="button" class="si" data-q="poner">Instalar</button>' : ''}<button type="button" data-q="no">${iOS ? 'Entendido' : 'Ahora no'}</button></div>`;
  document.body.appendChild(caja);
  caja.querySelector('[data-q=no]').onclick = quitar;
  const p = caja.querySelector('[data-q=poner]'); if (p) p.onclick = async () => { const b = boton; boton = null; b.prompt(); await b.userChoice; quitar(); };
}
addEventListener('hecho', mirar); mirar();   // tras analizar no sale hasta la próxima vez que abra la página: taparía el informe
})(self);
