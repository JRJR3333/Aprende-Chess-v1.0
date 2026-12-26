/* La fila «Póngala en su pantalla de inicio» (1.5.0; desde la 1.8.0 ya no tapa la pantalla: va en <div id="instalarFila">). Sale cuando la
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
  const txt = !iOS ? 'Con su icono, a pantalla completa y también sin conexión.'
    : !enSafari ? 'Abra esta página en Safari y podrá ponerla en su pantalla de inicio.'
    : `${PASOS}. ${nube() ? 'Al abrir el icono, entre con su correo y sale todo su avance.' : 'El icono empieza de cero, así que cuanto antes, mejor. Safari puede borrar su avance si pasa una semana sin entrar.'}`;
  const sitio = document.getElementById('instalarFila'); if (!sitio) return;
  caja = document.createElement('details'); caja.id = 'instalar'; caja.className = 'card'; caja.style.cssText = 'margin-top:14px;padding:6px 18px';
  caja.innerHTML = `<summary>Póngala en su pantalla de inicio</summary><p class="nota" style="margin-top:0">${txt}</p><div class="fila" style="padding:6px 0 12px">${!iOS ? '<button type="button" class="btn" data-q="poner">Instalar</button>' : ''}<button type="button" class="btn sec" data-q="no">${iOS ? 'Entendido' : 'Ahora no'}</button></div>`;
  sitio.appendChild(caja);
  caja.querySelector('[data-q=no]').onclick = quitar;
  const p = caja.querySelector('[data-q=poner]'); if (p) p.onclick = async () => { const b = boton; boton = null; b.prompt(); await b.userChoice; quitar(); };
}
addEventListener('hecho', mirar); mirar();   // tras analizar no sale hasta la próxima vez que abra la página: taparía el informe
})(self);
