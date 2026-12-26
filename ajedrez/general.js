/* Desde la 1.8.0 todo el contenido es para cualquier jugador: ya no hay dos versiones de los textos. Este archivo solo mantiene las
   funciones que llaman las páginas, para no romperlas; cuando ninguna las use, se puede quitar (y su línea en sw.js).
   Un texto nuevo no habla de las partidas de nadie ni dice nombres: lo comprueban clases/hacer.js y pruebas/general.js. */
(function (root) {
'use strict';
const igual = x => x, API = { propia: () => false, de: igual, clases: igual, video: igual, aviso: () => '', vigilar() {} };
if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.General = API;
})(typeof self !== 'undefined' ? self : globalThis);
