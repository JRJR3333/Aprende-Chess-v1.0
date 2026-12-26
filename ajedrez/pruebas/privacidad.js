// La página de privacidad: que diga quién responde y nombre todo lo que se sube. node ajedrez/pruebas/privacidad.js
'use strict';
const assert = require('assert'), fs = require('fs'), path = require('path'), A = path.join(__dirname, '..'), lee = f => fs.readFileSync(path.join(A, f), 'utf8');
const h = lee('privacidad.html'), c = lee('cuenta.js');
// lo que se sube, y con qué palabras se cuenta. Una clave nueva hace fallar la prueba hasta que se explique
const DICHO = { usuario: 'usuario de chess.com', fuente: 'Lichess', prof: 'preferencias', periodo: 'preferencias', ritmo: 'preferencias', stats: 'Elos', clases: 'vídeos vistos', teoria: 'ejercicios', 'teoria.grupo': 'preferencias', repertorio: 'repertorio', 'repertorio.ritmo': 'preferencias', vistos: 'vídeos vistos', dias: 'qué días ha practicado', segundos: 'por dónde va' };
for (const k of eval(/const NUBE_CLAVES = (\[[^\]]*\])/.exec(c)[1])) assert.ok(DICHO[k] && h.includes(DICHO[k]), `«${k}» se sube y la página de privacidad no lo cuenta`);
assert.ok(!/rival:/.test(/apuntarAnalisis\(\{ id, link[^\n]*/.exec(lee('profesor.html'))[0]), 'el nombre del rival no se guarda');
for (const [, f] of h.matchAll(/href="((?!https?:|#)[^"]+)"/g)) assert.ok(fs.existsSync(path.join(A, f)), 'no existe ' + f);
assert.ok(lee('cuenta.html').includes('href="privacidad.html"')); assert.ok(lee('../sw.js').includes("'./ajedrez/privacidad.html'"));
console.log('✓ la página cuenta lo que se guarda');
const [, nombre, correo] = /RESPONSABLE = \{ nombre: '([^']*)', correo: '([^']*)' \}/.exec(h);
const abierto = /registro: true/.test(lee('nube.js'));
if (abierto) assert.ok(nombre && /^\S+@\S+\.\S+$/.test(correo), 'NO SE PUEDE PUBLICAR: con el registro abierto hay que decir quién responde de los datos (RESPONSABLE en privacidad.html)');
console.log(abierto ? '✓ dice quién responde' : '✓ registro cerrado: no se guardan datos de nadie nuevo');
