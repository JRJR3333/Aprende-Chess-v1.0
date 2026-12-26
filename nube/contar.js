/* Cuántas personas usan la app: solo totales. Ni correos, ni nombres, ni usuarios, ni nada que se guarde.
   Lo ejecuta el dueño del proyecto de Firebase con su propio acceso, desde https://shell.cloud.google.com (gratis, sin instalar nada ni
   crear llaves), en una copia de este repositorio. SIN: sus usuarios de chess.com, separados por comas, para no contarse a sí mismo:
     SIN=usuario TOKEN=$(gcloud auth print-access-token) node nube/contar.js
   Cuenta los días en que alguien vio un vídeo o hizo un ejercicio («dias», ver cuenta.js). No salen quienes entran sin cuenta de correo:
   lo suyo no sale de su aparato. */
'use strict';
const PROYECTO = process.env.PROYECTO || 'profesor-ajedrez', SERVIDOR = process.env.SERVIDOR || 'https://firestore.googleapis.com';
/* textos: los «datos» de cada ficha. hoy: 'AAAA-MM-DD'. sin: usuarios que no se cuentan */
function contar(textos, hoy, sin) {
  const r = { cuentas: 0, algunaVez: 0, dosDias: 0, sieteDias: 0, apartadas: 0, ilegibles: 0 }, fuera = (sin || []).map(u => u.trim().toLowerCase()).filter(Boolean), corte = new Date(Date.parse(hoy) - 6 * 864e5).toISOString().slice(0, 10);
  for (const x of textos) {
    let v; try { v = JSON.parse(x).v || {}; } catch (e) { r.ilegibles++; continue; }
    if (fuera.includes(String((v.usuario || {}).chesscom || '').toLowerCase())) { r.apartadas++; continue; }
    const dias = Object.keys(v.dias || {}); r.cuentas++; if (dias.length) r.algunaVez++; if (dias.length > 1) r.dosDias++; if (dias.some(d => d >= corte)) r.sieteDias++;
  }
  return r;
}
async function fichas(token) {
  const t = []; let sigue = '';
  do {
    const r = await fetch(`${SERVIDOR}/v1/projects/${PROYECTO}/databases/(default)/documents/usuarios?pageSize=300&mask.fieldPaths=datos${sigue && '&pageToken=' + encodeURIComponent(sigue)}`, { headers: { Authorization: 'Bearer ' + token, 'x-goog-user-project': PROYECTO } });
    if (!r.ok) throw new Error(`Firebase ha contestado ${r.status}. Compruebe que ha entrado con la cuenta de Google del proyecto.`);
    const j = await r.json(); for (const d of j.documents || []) t.push(((d.fields || {}).datos || {}).stringValue); sigue = j.nextPageToken || '';
  } while (sigue);
  return t;
}
module.exports = { contar };
if (require.main === module) (async () => {
  if (!process.env.TOKEN) throw new Error('Falta el permiso. Cómo se ejecuta: arriba de este archivo.');
  const r = contar(await fichas(process.env.TOKEN), new Date().toISOString().slice(0, 10), (process.env.SIN || '').split(','));
  console.log(`Cuentas con correo:                  ${r.cuentas}${r.apartadas ? ` (y ${r.apartadas} apartadas)` : ''}\nHan hecho algo alguna vez:           ${r.algunaVez}\nHan hecho algo en 2 días o más:      ${r.dosDias}\nHan hecho algo en los últimos 7 días: ${r.sieteDias}${r.ilegibles ? `\nFichas que no se pueden leer:        ${r.ilegibles}` : ''}`);
})().catch(e => { console.error(e.message); process.exit(1); });
