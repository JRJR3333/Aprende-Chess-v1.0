// Prueba de unir avances de dos aparatos: node ajedrez/pruebas/cuenta.js
'use strict';
const assert = require('assert'), { fundir, tramoDe, firme } = require('../cuenta.js'), DIA = 864e5;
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
// da igual el orden, y repetirlo no cambia nada: así dos aparatos acaban siempre igual
assert.strictEqual(firme(fundir(B, A)), firme(r)); assert.strictEqual(firme(fundir(r, A)), firme(r)); assert.strictEqual(firme(fundir(r, B)), firme(r));
assert.strictEqual(tramoDe({ jugada: Date.UTC(2026, 11, 31, 23) / 1000 }), '2026-12-2'); assert.strictEqual(tramoDe({ jugada: Date.UTC(2026, 0, 10) / 1000 }), '2026-01-0');
console.log('✓ unir avances');
