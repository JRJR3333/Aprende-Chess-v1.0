// Prueba de unir avances de dos aparatos: node ajedrez/pruebas/cuenta.js
'use strict';
const assert = require('assert'), { fundir, conAjeno, leerDatos, sano, sinRival, mejorQue, tramoDe, firme, rachaDe } = require('../cuenta.js'), DIA = 864e5;
const A = { v: { clases: [1, 3], usuario: { chesscom: 'Uno' }, vistos: { a: 5, b: 9 }, teoria: { mate: { visto: 1, ok: [0] } },
  repertorio: { tarjetas: { x: { c: 2, t: 100 * DIA + 3 * DIA }, y: { c: 0, t: 90 * DIA } }, grupos: {}, ahora: ['p', 'q'], propias: [{ id: 'mia-1', lineas: [1] }, { id: 'mia-2', lineas: [1] }] } }, t: { usuario: 10, repertorio: 5 } };
const B = { v: { clases: [2, 3], usuario: { chesscom: 'Dos' }, vistos: { a: 3 }, teoria: { mate: { visto: 0, ok: [1, 2] }, peon: { visto: 1, ok: [] } },
  repertorio: { tarjetas: { x: { c: 0, t: 101 * DIA }, y: { c: 1, t: 90 * DIA } }, grupos: {}, ahora: ['r', 's'], propias: [{ id: 'mia-1', lineas: [1, 2] }], borradas: ['mia-2'] }, periodo: '90' }, t: { usuario: 20, repertorio: 4 } };
const r = fundir(A, B);
assert.deepStrictEqual(r.v.clases, [1, 2, 3]);                       // se suman
assert.deepStrictEqual(r.v.vistos, { a: 3, b: 9 });
assert.deepStrictEqual(r.v.teoria, { mate: { visto: 1, ok: [0, 1, 2] }, peon: { visto: 1, ok: [] } });
assert.strictEqual(r.v.usuario.chesscom, 'Dos'); assert.strictEqual(r.v.periodo, '90');   // lo último que eligió
const R = r.v.repertorio;
assert.strictEqual(R.tarjetas.x.c, 0);                               // practicada más tarde y fallada: vale el fallo
assert.strictEqual(R.tarjetas.y.c, 0);                               // fallada el día 90, acertada el 89
assert.deepStrictEqual(R.ahora, ['p', 'q']);
assert.deepStrictEqual(R.propias, [{ id: 'mia-1', lineas: [1, 2] }]);   // la que borró no vuelve
// los días y el sitio de cada vídeo
const D = fundir({ v: { dias: { x: ['e:1'], y: 1 }, segundos: { v: [40, 5] } }, t: {} }, { v: { dias: { x: ['v:2', 'e:1'], y: ['e:3'], z: ['e:4'] }, segundos: { v: [0, 9] } }, t: {} }).v;
assert.deepStrictEqual(D, { dias: { x: ['e:1', 'v:2'], y: 1, z: ['e:4'] }, segundos: { v: [0, 9] } });
const lunes = new Date(2026, 2, 30, 0, 30), Q = { '2026-03-29': 1, '2026-03-28': ['e:1'], '2026-03-26': 1 };   // el 29 cambió la hora
assert.strictEqual(rachaDe(Q, lunes).dias, 2); assert.strictEqual(rachaDe(Object.assign({ '2026-03-30': ['v:a', 'e:b', 'e:c'] }, Q), lunes).dias, 3); assert.strictEqual(rachaDe({}, lunes).dias, 0); assert.strictEqual(rachaDe({ '2026-03-28': 1 }, lunes).dias, 0);
assert.deepStrictEqual(rachaDe({ '2026-03-30': ['v:a', 'e:b', 'e:c'] }, lunes).hoy, { v: 1, e: 2 });
// da igual el orden, y repetirlo no cambia nada: así dos aparatos acaban siempre igual
assert.strictEqual(firme(fundir(B, A)), firme(r)); assert.strictEqual(firme(fundir(r, A)), firme(r)); assert.strictEqual(firme(fundir(r, B)), firme(r));
assert.strictEqual(tramoDe({ jugada: Date.UTC(2026, 11, 31, 23) / 1000 }), '2026-12-2'); assert.strictEqual(tramoDe({ jugada: Date.UTC(2026, 0, 10) / 1000 }), '2026-01-0');
assert.strictEqual(tramoDe({ jugada: Date.UTC(1851, 5, 21) / 1000 }), '2007-01-0'); assert.strictEqual(tramoDe({}), '2007-01-0'); assert.strictEqual(tramoDe({ jugada: Date.UTC(2090, 5, 1) / 1000 }), `${new Date().getUTCFullYear() + 1}-12-2`);   // los que admiten las reglas
// lo que guardó una versión más nueva y esta no conoce: vuelve a la nube tal cual, y no entra en lo unido (ni, por tanto, en el aparato)
const nueva = { v: { clases: [9], perfil: { elo: 1200 } }, t: { clases: 1, perfil: 7 }, tramos: { x: 'a' }, formato: 2 }, mio = { v: { clases: [1] }, t: { clases: 2 } }, junto = fundir(mio, nueva);
assert.deepStrictEqual(junto, { v: { clases: [1, 9] }, t: { clases: 2 } });
assert.deepStrictEqual(conAjeno(nueva, junto, { x: 'b' }), { v: { clases: [1, 9], perfil: { elo: 1200 } }, t: { clases: 2, perfil: 7 }, tramos: { x: 'b' }, formato: 2 });
assert.deepStrictEqual(fundir({ v: { teoria: { mate: { visto: 1, ok: [0] } } }, t: { teoria: 9 } }, { v: { teoria: { mate: { visto: 0, ok: [1], nota: 'n' } } }, t: { teoria: 1 } }).v.teoria.mate, { visto: 1, ok: [0, 1], nota: 'n' });
assert.deepStrictEqual(sinRival({ id: 'a', rival: 'ana', fecha: 1 }), { id: 'a', fecha: 1 });
assert.ok(mejorQue({ fecha: 1 }) && mejorQue({ fecha: 2 }, { fecha: 1, de: 'a' }) && mejorQue({ fecha: 1, de: 'a' }, { fecha: 1 }) && !mejorQue({ fecha: 1 }, { fecha: 1, de: 'a' }) && !mejorQue({ de: 'a' }, { de: 'b' }));
// ilegible no es lo mismo que vacío
for (const x of ['{"v":{"clases":[1', 'null', '[]', '"a"', undefined]) assert.strictEqual(leerDatos(x), null); assert.deepStrictEqual(leerDatos('{}'), {});
assert.ok(sano({}) && sano({ v: {} }) && !sano(null) && !sano({ v: [] }) && !sano({ tramos: 'x' }) && !sano({ v: null }));
console.log('✓ unir avances');
// el recuento de personas (nube/contar.js): solo totales
const { contar } = require('../../nube/contar.js'), F = (dias, chesscom) => JSON.stringify({ v: { dias, usuario: { chesscom } } });
assert.deepStrictEqual(contar([F({ '2026-12-20': 1, '2026-12-26': ['v:a'] }, 'ana'), F({ '2026-12-19': 1 }, 'luis'), F({ '2026-12-26': ['e:a'] }), F(undefined), '{}', F({ '2026-12-25': 1, '2026-12-26': 1 }, 'Duenno'), '{"v'], '2026-12-26', ['', ' duenno']),
  { cuentas: 5, algunaVez: 3, dosDias: 1, sieteDias: 2, apartadas: 1, ilegibles: 1 });
console.log('✓ contar personas');
