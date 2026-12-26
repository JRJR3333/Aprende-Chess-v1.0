// ¿Funcionan la web publicada y las cuentas? Lo ejecuta GitHub al publicar y una vez al día (.github/workflows/vigilancia.yml).
//   node ajedrez/pruebas/vigilar.js            una mirada, con reintentos
//   node ajedrez/pruebas/vigilar.js --publicado  espera hasta 12 minutos a que esté publicado lo mismo que hay en esta carpeta
// No escribe nada ni usa ninguna cuenta: intenta entrar con una que no existe y leer un avance ajeno, y las dos cosas tienen que rechazarse.
'use strict';
const fs = require('fs'), path = require('path'), RAIZ = path.join(__dirname, '../..'), WEB = process.env.WEB || 'https://jrjr3333.github.io/Aprende-Chess-v1.0/';
const lee = f => fs.readFileSync(path.join(RAIZ, f)), espera = s => new Promise(ok => setTimeout(ok, s * 1000)), publicado = process.argv.includes('--publicado');
const self = {}; new Function('self', lee('ajedrez/nube.js').toString())(self); const { proyecto, clave } = self.NUBE;
const pide = (u, o) => fetch(u, Object.assign({ cache: 'no-store', signal: AbortSignal.timeout(20000) }, o));
const FILES = [...new Set(/const FILES = \[(.*?)\];/s.exec(lee('sw.js').toString())[1].match(/'[^']+'/g).map(x => x.slice(3, -1) || 'index.html'))].concat('sw.js', 'version.json', 'ajedrez/clases/indice.json');
const MIRAR = {
  async 'la web'() {
    const mal = [];
    for (const f of FILES) { const r = await pide(WEB + f + '?vigila=' + Date.now()), d = Buffer.from(await r.arrayBuffer()); if (!r.ok) mal.push(`${f} (${r.status})`); else if (!d.equals(lee(f))) mal.push(`${f} (no es el de master)`); }
    if (mal.length) throw new Error(mal.slice(0, 6).join(', ') + (mal.length > 6 ? ` y ${mal.length - 6} más` : ''));
  },
  async 'entrar en las cuentas'() {
    const r = await pide(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${clave}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'vigilancia@example.com', password: 'no-existe', returnSecureToken: true }) });
    const m = ((await r.json().catch(() => ({}))).error || {}).message || r.status; if (!/^(INVALID_LOGIN_CREDENTIALS|EMAIL_NOT_FOUND)/.test(m)) throw new Error(`Firebase contesta «${m}»`);
  },
  async 'el avance guardado'() {
    const r = await pide(`https://firestore.googleapis.com/v1/projects/${proyecto}/databases/(default)/documents/usuarios/vigilancia`);
    if (r.status !== 403) throw new Error(r.ok || r.status === 404 ? 'se puede leer sin permiso: revisar las reglas de Firestore YA' : `Firestore contesta ${r.status}`);
  }
};
(async () => {
  const fallos = [], fin = Date.now() + 12 * 60e3;
  for (const [que, mira] of Object.entries(MIRAR)) {
    let error;
    for (let n = 1; ; n++) {
      error = null; try { await mira(); } catch (e) { error = e; }
      if (!error || (publicado && que === 'la web' ? Date.now() > fin : n >= 3)) break;
      await espera(process.env.SIN_ESPERA ? 0 : 20);
    }
    console.log(error ? '✗' : '✓', que, error ? error.message : ''); if (error) fallos.push(`- **${que}**: ${error.message}`);
  }
  if (process.env.INFORME) fs.writeFileSync(process.env.INFORME, fallos.join('\n')); if (fallos.length) process.exit(1);
})().catch(e => { console.error('✗', e); process.exit(1); });
