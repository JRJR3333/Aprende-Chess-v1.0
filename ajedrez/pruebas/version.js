// Si una propuesta cambia la web, tiene que subir version.json y «const V» de sw.js: node ajedrez/pruebas/version.js [rama con la que se compara]
// Las clases en vídeo nuevas, las pruebas y los documentos no lo necesitan.
'use strict';
const { execFileSync } = require('child_process'), fs = require('fs'), path = require('path'), RAIZ = path.join(__dirname, '../..');
const base = process.argv[2] || 'origin/master', git = (...a) => execFileSync('git', a, { cwd: RAIZ, encoding: 'utf8' });
const SIN_VERSION = /^(\.github\/|\.gitignore$|nube\/|ajedrez\/pruebas\/|ajedrez\/clases\/(fuentes\/|\d+\.(json|m4a)$|indice\.json$)|.*\.(md|py)$)/;
const cambian = git('diff', '--name-only', '-z', '--no-renames', base, '--').split('\0').filter(f => f && !SIN_VERSION.test(f));
const numero = s => JSON.parse(s).version.split('.').map(Number), cache = s => +/const V = 'profesor-v(\d+)'/.exec(s)[1], aqui = f => fs.readFileSync(path.join(RAIZ, f), 'utf8'), alli = f => git('show', `${base}:${f}`);
const a = numero(alli('version.json')), b = numero(aqui('version.json')), va = cache(alli('sw.js')), vb = cache(aqui('sw.js'));
const k = [0, 1, 2].find(n => a[n] !== b[n]), sube = k !== undefined && b[k] > a[k], mal = [];
if (cambian.length && !sube) mal.push(`version.json tiene que ser mayor que ${a.join('.')} (es ${b.join('.')})`);
if (cambian.length && !(vb > va)) mal.push(`«const V» de sw.js tiene que ser mayor que profesor-v${va} (es profesor-v${vb})`);
if (mal.length) { console.error('✗ ' + mal.join('\n✗ ') + '\n  Cambian la web: ' + cambian.slice(0, 10).join(', ')); process.exit(1); }
console.log(cambian.length ? `version: ${a.join('.')} → ${b.join('.')}, bien` : 'version: no cambia la web, no hace falta subirla');
