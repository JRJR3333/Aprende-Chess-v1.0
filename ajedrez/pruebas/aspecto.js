// Que todas las páginas compartan el aspecto y que sus textos se lean bien: node ajedrez/pruebas/aspecto.js
'use strict';
const assert = require('assert'), fs = require('fs'), path = require('path'), A = path.join(__dirname, '..'), lee = f => fs.readFileSync(path.join(A, f), 'utf8');
const css = lee('estilo.css'), color = k => (new RegExp(`--${k}:(#[0-9a-f]{3,6})`).exec(css) || [])[1];
const rgb = h => (h.length === 4 ? [...h.slice(1)].map(c => c + c) : h.slice(1).match(/../g)).map(x => parseInt(x, 16));
const luz = h => rgb(h).map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
const contraste = (a, b) => { const [x, y] = [luz(a), luz(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
for (const [t, f] of [['ink', 'card'], ['cyan', 'card'], ['green', 'card'], ['amber', 'card'], ['red', 'card'], ['muted', 'card'], ['muted', 'home'], ['home', 'cyan'], ['home', 'green'], ['hondo', 'suave'], ['red', 'rojo-suave'], ['sobre-oro', 'oro']])
  assert.ok(contraste(color(t), color(f)) >= 4.5, `${t} sobre ${f}: ${contraste(color(t), color(f)).toFixed(2)}`);
for (const p of ['aprender', 'clases', 'empezar', 'privacidad', 'cuenta', 'profesor', 'repertorio', 'teoria']) {
  const h = lee(p + '.html'); assert.ok(h.includes('<link rel="stylesheet" href="estilo.css">'), p + ': no carga estilo.css');
  assert.ok(!/:root\{|^\.btn\{[^}]*background/m.test(h), p + ': repite colores o botones que ya están en estilo.css'); assert.ok(h.includes('name="theme-color" content="#ffffff"'), p + ': otro color de barra');
  assert.ok(!/#090a14(?!.*video)|rgba\(255,255,255/.test(h), p + ': quedan colores del aspecto oscuro');
}
assert.ok(fs.readFileSync(path.join(A, '../sw.js'), 'utf8').includes("'./ajedrez/estilo.css'"), 'estilo.css no se guarda para verlo sin internet');
console.log('Aspecto: bien');
