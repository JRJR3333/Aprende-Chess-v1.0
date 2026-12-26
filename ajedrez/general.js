/* La versión general (1.6.0). Las clases, la teoría y el repertorio nacieron de las partidas de un jugador, y sus textos le hablan a él:
   «lo que ya juegas», «aquí sacas el 38 %»… Esa persona los ve como siempre; a los demás se les enseñan los textos de abajo.
     General.propia()        true si la cuenta activa es la del jugador de las partidas
     General.de(datos)       los datos (APERTURAS, TEMAS, el .json de un vídeo) con los textos que tocan. No cambia los originales
     General.clases(indice)  las clases que se enseñan, cada una con sus textos y, si hace falta, su «aviso»
     General.aviso(idTema)   el aviso de un tema de teoría, o ''
     General.vigilar()       si llega otra cuenta con la página abierta, la vuelve a cargar (al cerrar el vídeo, si hay uno abierto)
   La página la carga después de cuenta.js. Un texto nuevo que hable de sus partidas necesita aquí su pareja: [cómo empieza, texto general].
   Se compara el principio del texto entero (o de la nota, en las jugadas del repertorio). En los vídeos se conservan | y *, que mueven las piezas.

   Las clases nuevas lo llevan en su guion y hacer.js lo pasa a clases/indice.json:
     comentada: true                    está hecha con sus partidas: lleva aviso y textos generales
     general: { nombre: '…' }           de qué va, sin hablarle a nadie («Contar antes de cambiar»). También valen tema y titulo
     mencion: true                      no son sus partidas, pero la voz las nombra a ratos: solo aviso
     oculta: true                       la voz le llama por su nombre: no sale en la versión general
   Prueba: node ajedrez/pruebas/general.js */
(function (root) {
'use strict';
const HUELLA = 3551120137;   // de su usuario de chess.com, en minúsculas: así no hace falta escribirlo aquí. No es un secreto ni protege nada
const huella = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return h; };
const propia = () => !!root.Cuenta && huella(String(root.Cuenta.usuario() || '').trim().toLowerCase()) === HUELLA;

const COMENTADAS = 'Partidas comentadas', DE_OTRO = 'Son partidas de un jugador de nivel intermedio. La voz le habla a él.';
const A_RATOS = 'A ratos, la voz habla de las partidas de otro jugador. La explicación vale igual.', CON_AVISO = ['caro', 'siciliana', 'contrad4', 'doble', 'escocesa'];

const TEXTOS = [
/* ───── Repertorio: por qué esta ───── */
['La elegiste tú y es lo que más juegas con blancas', 'Abre el centro en la jugada 3 y da piezas activas sin mucha teoría. Aquí están las respuestas más importantes.'],
['Lo demás con ideas parecidas a la Escocesa', 'Lo demás con ideas parecidas a la Escocesa: peones en e4 y d4 y a desarrollar. Contra la Francesa y la Caro-Kann, avanzar a e5 da más juego que cambiar en d5.'],
['La elegiste tú y es tu mejor arma', 'Sólida contra 1.e4: un peón firme en d5 y el alfil de c8 fuera de la cadena.'],
['Contra 1.d4 juegas cada vez una cosa', 'Una sola respuesta contra casi todo: …d5, …e6 y desarrollar.'],
['Empieza igual que tu Escocesa', 'Empieza igual que la Escocesa y cambia en la jugada 4: algo nuevo sin partir de cero.'],
['La otra cara de tu clase 1', 'Menos choques al principio y más partida de planes.'],
['Ya viste la Italiana con negras', 'Enseña a jugar posiciones abiertas.'],
['La otra respuesta al avance. Tu …c5', 'La otra respuesta al avance. 3…c5 es igual de buena; esta es más sólida.'],
['Prima hermana de tu Caro-Kann', 'Prima hermana de la Caro-Kann: …c6 y …d5, con el alfil de c8 libre.'],
['La estructura es casi la de tu Caro-Kann', 'La estructura es casi la de la Caro-Kann (…c6 y …e6), pero las negras mandan desde la jugada 1.'],
/* ───── Repertorio: nombres de línea (el mapa las busca por su nombre: se cambian en los dos sitios) ───── */
['4…Cxd4: lo que más te juegan', '4…Cxd4: el cambio en d4'],
['Contra tu propia Caro-Kann', 'Contra la Caro-Kann'],
['2.Cf3 y cambio: la más repetida', '2.Cf3 y cambio'],
/* ───── Repertorio: notas ───── */
['Defiendes d4 y preparas c3. Aquí sacas', 'Defiendes d4 y preparas c3.'],
['Ganas espacio echando al caballo. Ya lo juegas', 'Ganas espacio echando al caballo.'],
['Lo que ya juegas: 59 %', 'Comes el peón de e5.'],
['¡Cómelo! Sueles jugar d4 aquí', '¡Cómelo! d4 también se puede, pero e5 está gratis.'],
['Lo que ya juegas, y muy bien', 'Abres el centro.'],
['Aquí vas al 47 %', 'Juega sencillo y enrócate.'],
['Mejor que tu 2.Cf3 de siempre', 'Los dos peones en el centro.'],
['Lo que ya juegas: centro primero', 'Centro primero.'],
['Lo que ya juegas siempre: 57 %', 'Golpeas la base de su cadena.'],
['Cambia ANTES de sacar el alfil. Con 5…Ag4', 'Cambia ANTES de sacar el alfil.'],
['Cambia antes de sacar el alfil: aquí pierdes puntos', 'Cambia antes de sacar el alfil.'],
['La más repetida: clavas el caballo', 'Clavas el caballo y presionas d4.'],
['Lo que ya juegas. Clavas el caballo', 'Clavas el caballo que defiende d4.'],
['Lo que ya juegas: 67 %', 'Desarrollas y defiendes d5.'],
['Tu …Cc6 no es mala jugada', '…Cc6 no es mala jugada, pero así cambias alfiles y se acabó su presión.'],
['Lo que ya juegas, y te va de maravilla', 'Ocupas el centro y miras a d4.'],
['Contra tu Escocesa: atacas e4', 'Contra la Escocesa: atacas e4.'],
['La defensa que más te molesta a ti', 'Ataca e4 enseguida.'],
['Saca el alfil antes de cerrar con peones: igual que en tu', 'Saca el alfil antes de cerrar con peones: igual que en la Caro-Kann.'],
['Misma estructura, mismos planes: lo de tu', 'Misma estructura, mismos planes: lo de la Caro-Kann vale aquí.'],
/* ───── Teoría: los mapas ───── */
['121 partidas suyas', '121 partidas de un jugador de nivel intermedio'],
['147 partidas suyas', '147 partidas de un jugador de nivel intermedio'],
['190 partidas suyas', '190 partidas de un jugador de nivel intermedio, con 2.d4'],
['186 partidas suyas', '186 partidas de un jugador de nivel intermedio'],
['572 partidas suyas', '572 partidas de un jugador de nivel intermedio'],
['…c5, como ya juega', '…c5, o …Af5 y …e6, más sólido.'],
['d4 y caballo a c3. Aquí saca', 'd4 y caballo a c3.'],
['Lo mismo, y luego Ae2 y enroque. Saca', 'Lo mismo, y luego Ae2 y enroque.'],
['…e6 y desarrollo. Saca', '…e6 y desarrollo.'],
['…c5 y …Db6. Saca', '…c5 y …Db6.'],
/* ───── Teoría: la Caro-Kann ───── */
['La Caro-Kann es tu defensa contra e4', 'La Caro-Kann es una defensa sólida contra e4. Vamos a verla entera, a lo ancho.'],
['e5: lo que tú juegas', 'e5: el golpe es c5'],
['La que más te juegan: |peón a e5', 'La más ambiciosa: |peón a e5. Tú respondes |peón a c5, y *atacas la base de su cadena.'],
['Esto sale de tus partidas', 'Un error de orden muy fácil de cometer. En esta posición apetece sacar |el alfil ya, sin cambiar antes. Y es peor.'],
['La segunda más común: |cambia en d5', 'Otra opción: |cambia en d5, y |comes con el peón. |Él saca el alfil, |y tú el caballo, *atacando d4.'],
['Si |cambia, |comes, |juega d4', 'Si |cambia, |comes, |juega d4, y |alfil a g4. *Clavado.'],
['Te lo juegan más de la mitad', 'Golpea la base de su cadena'],
/* ───── Teoría: la Siciliana ───── */
['La abierta ya se te da bien', 'Son tres caminos: empieza por la abierta.'],
['Tienes tres caminos. La abierta', 'Tienes tres caminos. La abierta: *caballo a f3 y peón a d4. Es la que te recomiendo.'],
['Ahora sí, la buena. Lo que más te juegan', 'Ahora sí, la buena. Empezamos por |caballo a c6. |Peón a d4, |come, y |recuperas con el caballo.'],
['Contra esta sacas el sesenta y dos', 'Y lo mejor: contra casi todo lo demás, las jugadas son las mismas.'],
['Aquí es donde menos puntos sacas', 'Es una de las respuestas más serias, así que esta línea conviene repasarla.'],
['Es más tranquila, y vale contra cualquier Siciliana', 'Es más tranquila, y vale contra cualquier Siciliana. Pero empieza por la abierta, y deja esta para variar.'],
['La más común, y la que mejor te va', 'Peón a d4 y recuperas'],
['La que más te cuesta: repásala', 'Alfil a e2, enroque y f4'],
['Es donde menos puntos sacas', 'Alfil a e2 y enroque'],
['Casi la mitad de tus partidas', 'Las mismas jugadas'],
/* ───── Teoría: contra 1.d4 y el ataque doble ───── */
['Contra peón a d4 has probado de todo', 'Contra peón a d4 hay muchas defensas. Vamos a quedarnos con una sola respuesta, y que valga siempre.'],
['Casi igual de común, y es donde peor te va', 'Otro sistema que verás a menudo. |Alfil a f4. |Caballo a f6, |peón a e3, |y peón a c5, sin esperar.'],
['Donde menos puntos sacas', 'Peón a c5 y dama a b6'],
['El que más te juegan', 'e6, caballo, alfil y enroque'],
['Eso es el ataque doble, y es el golpe que más material gana', 'Eso es el ataque doble, y es uno de los golpes que más material gana.'],
/* ───── Rótulos de las clases en vídeo ───── */
['TU FALLO DE LA SEMANA', 'EL FALLO DE HOY'],
['PARA TU ESCOCESA', 'PARA LA ESCOCESA'],
['Es lo que más te juegan: casi la mitad', 'Come con la dama: se queda en el centro.'],
['Aquí es donde peor te va. Apréndetela', 'Ataca d4 dos veces: defiende con pieza.'],
['La que más te cuesta: Ae3 y c3', 'Ataca d4: Ae3 y c3'],
['La que más te ayuda: Cc3', 'Dama temprana: Cc3']
];

function texto(s, anota) {
  const f = TEXTOS.find(([k]) => s.startsWith(k)); if (f) { if (anota) anota.add(f[0]); return f[1]; }
  if (s.includes('{')) return s.replace(/\{([^|}]*?)(\s*\|[^}]*)?\}/g, (m, nota, resto) => `{${texto(nota, anota)}${resto || ''}}`);   // jugadas con notas
  return s.replace(/ · TU JUGADA$/, ' · LA JUGADA');
}
const minus = t => t ? t[0].toLowerCase() + t.slice(1) : '';
/* Copia con los textos cambiados. El último número de cada fila del mapa del repertorio son las veces que se lo han jugado a él: fuera */
function copia(x, anota) {
  if (typeof x === 'string') return texto(x, anota); if (Array.isArray(x)) return x.map(y => copia(y, anota)); if (!x || typeof x !== 'object') return x;
  const y = {}; for (const k in x) y[k] = copia(x[k], anota); if (Array.isArray(x.lineas) && Array.isArray(y.mapa)) y.mapa = y.mapa.map(f => [...f.slice(0, 4), 0]);
  if (x.voz && x.lista) x.lista.forEach(([, b], i) => { y.voz = y.voz.replace(minus(b), minus(y.lista[i][1])); });   // la voz de una lista repite sus líneas
  return y;
}
const hechas = new WeakMap();
function de(x) { if (propia()) return x; if (!hechas.has(x)) hechas.set(x, copia(x)); return hechas.get(x); }

const comentada = c => !!c.comentada || c.tema === 'Tus partidas';   // lo segundo, por si a una clase nueva se le olvida la marca
function clase(c) {
  if (!comentada(c)) return Object.assign({}, c, { aviso: c.mencion ? A_RATOS : '' });
  return Object.assign({}, c, { tema: COMENTADAS, titulo: `Clase ${c.n} · ${COMENTADAS}`, nombre: COMENTADAS }, c.general, { aviso: DE_OTRO });
}
const clases = ix => propia() ? ix : ix.filter(c => !c.oculta).map(clase);
/* El .json de una clase: los rótulos, y su título del índice */
const video = (C, titulo) => propia() ? C : Object.assign({}, de(C), titulo ? { titulo, nombre: titulo } : {});
const aviso = id => !propia() && CON_AVISO.includes(id) ? A_RATOS : '';

function vigilar() {
  const era = propia(); let espera = 0;
  const mira = () => { if (espera || propia() === era) return; const v = () => root.Visor && root.Visor.abierto(); if (!v()) return location.reload(); espera = setInterval(() => { if (!v()) { clearInterval(espera); location.reload(); } }, 500); };
  addEventListener('progreso', mira); addEventListener('storage', mira); addEventListener('pageshow', e => { if (e.persisted) mira(); });
}
const API = { propia, de, clases, video, aviso, vigilar, TEXTOS, copia };
if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.General = API;
})(typeof self !== 'undefined' ? self : globalThis);
