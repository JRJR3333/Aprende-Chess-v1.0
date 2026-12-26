// Clase 1 (aperturas): negras contra la Italiana. Rehecha en 3D y con la voz de todas el 2026-12-26 (antes era plana). Cómo se escribe un guion: ../tres/guion.js.
// Todas las líneas comprobadas con el Stockfish del repo (profundidad 18, evaluación desde las blancas):
// plan tranquilo +0,16 · 5.exd5 +0,07; 5...Cxd5 +0,90 (6.Cxf7 Rxf7 7.Df3+ Re6 8.Cc3 +0,91); 5...Ca5 +0,13, y con Ae2 h6 Cf3 e4 −0,35 · 4.d3 Ac5 +0,17
const I = ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4'], T = I.concat(['Bc5', 'c3', 'Nf6', 'd3', 'd6', 'O-O', 'O-O']), D = I.concat(['Nf6']), G = D.concat(['Ng5', 'd5', 'exd5']);
module.exports = { formato: 3, n: 1, tema: 'Aperturas', titulo: 'Clase 1 · Aperturas', nombre: 'Con negras contra la Italiana', yo: 1, escenas: [
  { truco: 'DE QUÉ VA', titulo: 'La Italiana, con negras', fijate: 'Todo gira alrededor de una casilla: f7.', golpes: [
    { voz: 'La apertura italiana es de las más jugadas del mundo. Hoy la vas a ver desde el lado de las negras: dos formas de contestarla, y la trampa más famosa.', cam: 'general' },
    { voz: 'Se llega así. |Peón a e4, |peón a e5. |Caballo a f3, |caballo a c6. Y |alfil a c4.', an: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4'], cam: 'medio' },
    { voz: 'Ese alfil *apunta a f7. Es la casilla más débil de las negras, porque *solo la defiende el rey.', senala: [['c4-f7 r', 'f7 r Punto débil'], ['e8-f7 a']], cam: 'cerca' }] },
  { truco: 'TUS OPCIONES', titulo: 'Dos formas de contestar', fijate: 'Alfil a c5: tranquila. Caballo a f6: con más pelea.', pre: I, golpes: [
    { voz: 'Tienes dos respuestas buenas. Una es *alfil a c5: sacas una pieza y evitas líos.', senala: [['f8-c5 g', 'c5 g Tranquila']], cam: 'medio' },
    { voz: 'La otra es *caballo a f6, que ataca el peón de e4. También es muy buena, pero hay que saberse una jugada de memoria.', senala: [['g8-f6 o', 'f6 o Con pelea']] },
    { voz: 'Vamos a ver las dos, y al final te digo cuál elegir según el reloj que tengas.', cam: 'general' }] },
  { truco: 'OPCIÓN 1', titulo: 'Alfil a c5', fijate: 'Caballo a f6, peón a d6 y enroque.', tono: 'v', pre: I, golpes: [
    { voz: 'Empezamos por la tranquila. |Alfil a c5. Tu alfil hace lo mismo que el suyo: *mira a f2, que es su punto débil.', an: ['Bc5'], senala: [['c5-f2 g', 'f2 g']] },
    { voz: 'Él suele jugar |peón a c3, para avanzar luego en el centro. Tú, |caballo a f6, y *atacas e4.', an: ['c3', 'Nf6'], senala: [['f6-e4 g', 'e4 g']] },
    { voz: '|Él defiende con peón a d3, y |tú sostienes e5 con peón a d6. |Se enroca, y |te enrocas.', an: ['d3', 'd6', 'O-O', 'O-O'], cam: 'medio' },
    { voz: 'Fíjate en lo que has conseguido: rey seguro, el centro firme, y todas las piezas con salida. La posición está igualada, y no has tenido que calcular nada.', cam: 'general' }] },
  { truco: 'OPCIÓN 1', titulo: 'Cuida tu alfil', fijate: 'Dale una casilla a tu alfil antes de que lo echen.', tono: 'v', pre: T.concat(['Re1']), golpes: [
    { voz: 'Ahora hay un detalle importante. Las blancas quieren *avanzar el peón a b4 para echar a tu alfil, y quitártelo de esa diagonal.', senala: [['b2-b4 r', 'b4-c5 r', 'c5 o']], cam: 'medio' },
    { voz: 'Por eso es útil |peón a a6. Parece una jugada pequeña, pero *le abre a tu alfil la casilla a7.', an: ['a6 !'], senala: [['c5-a7 g', 'a7 g Su refugio']] },
    { voz: 'Así, si |juega peón a b4, |te retiras a a7, y *tu alfil sigue apuntando a f2 desde lejos.', an: ['b4', 'Ba7'], senala: [['a7-f2 g', 'f2 g']], cam: 'medio' },
    { voz: 'El plan, a partir de aquí, es sacar *este alfil, y buscar algún día *el golpe peón a d5.', senala: [['c8-e6 g'], ['d6-d5 g', 'd5 g Tu golpe']], cam: 'general' }] },
  { truco: 'OPCIÓN 2', titulo: 'Caballo a f6', fijate: 'Si llega caballo a g5, contesta en el centro.', pre: I, golpes: [
    { voz: 'Vamos con la segunda. |Caballo a f6. Atacas e4, y dejas que él elija.', an: ['Nf6'], senala: [['f6-e4 g']] },
    { voz: 'La jugada que asusta es |caballo a g5. *El caballo y *el alfil atacan juntos f7, y tu rey solo no la puede defender.', an: ['Ng5'], senala: [['g5-f7 r'], ['c4-f7 r', 'f7 r Dos ataques']], cam: 'cerca' },
    { voz: 'La respuesta es |peón a d5. *Cortas la diagonal del alfil, y de paso lo atacas. Así ya solo queda un atacante.', an: ['d5 !'], senala: [['d5-c4 g', 'd5 g Corta el paso']], cam: 'medio' },
    { voz: 'Y él |come con el peón. Aquí está el momento clave de toda la clase.', an: ['exd5'], cam: 'medio' }] },
  { truco: 'LA TRAMPA', titulo: 'Comer con el caballo', fijate: 'Aquí, lo natural es lo peligroso.', tono: 'r', pre: G, golpes: [
    { voz: 'Lo que sale solo es |caballo come en d5. Recuperas el peón, y parece que todo está bien. Pero es un error.', an: ['Nxd5 ?'] },
    { voz: 'Las blancas entregan una pieza: |caballo come en f7. *Ataca tu dama y tu torre a la vez, así que |tu rey tiene que comer.', an: ['Nxf7 !', 'Kxf7'], senala: [['f7-d8 r', 'f7-h8 r']] },
    { voz: 'Y ahora, |dama a f3, con jaque. *También ataca tu caballo de d5, que ya tenía encima al alfil.', an: ['Qf3+ !'], senala: [['f3-f7 r', 'f3-d5 r', 'c4-d5 r']], cam: 'cerca' },
    { voz: 'La única forma de no perderlo es |salir con el rey a e6. Y él trae |otra pieza más, el caballo a c3.', an: ['Ke6', 'Nc3'], cam: 'medio' },
    { voz: 'Mira *dónde está tu rey: en medio del tablero, con todas las piezas blancas alrededor. Se llama el ataque del hígado frito, y en una partida rápida es muy difícil de defender.', senala: [['e6 r Rey al aire']], cam: 'cerca' }] },
  { truco: 'LA BUENA', titulo: 'Caballo a a5', fijate: 'No recuperes el peón: ataca su alfil.', tono: 'v', pre: G, golpes: [
    { voz: 'Volvemos atrás. La buena es |caballo a a5. No recuperas el peón: *atacas su alfil, que es la pieza que sostiene todo el ataque.', an: ['Na5 !'], senala: [['a5-c4 g', 'c4 g']] },
    { voz: 'Lo normal es que dé |jaque en b5. Tú |tapas con el peón a c6. |Él come, y |tú recuperas, *atacando otra vez el alfil.', an: ['Bb5+', 'c6', 'dxc6', 'bxc6'], senala: [['c6-b5 g', 'b5 g']] },
    { voz: '|El alfil se va a e2, y ahora le toca al caballo: |peón a h6. *También tiene que irse.', an: ['Be2', 'h6 !'], senala: [['h6-g5 g', 'g5 g ¡Fuera!']], cam: 'medio' },
    { voz: '|El caballo vuelve a f3, y |avanzas a e4. *Lo atacas una vez más.', an: ['Nf3', 'e4 !'], senala: [['e4-f3 g', 'f3 g']], cam: 'medio' },
    { voz: 'Haz la cuenta. Tienes un peón menos, pero él ha gastado casi todas sus jugadas en huir. A cambio de ese peón, tú tienes espacio y piezas rápidas.', cam: 'general' }] },
  { truco: 'LA IDEA', titulo: 'Por qué una sí y otra no', fijate: 'Antes de recapturar, mira qué deja tu jugada.', pre: G.concat(['Nxd5']), golpes: [
    { voz: 'Compara las dos. Al comer en d5, tu caballo *se mete justo en la diagonal del alfil, y *f7 sigue atacada por el caballo.', senala: [['c4-d5 r', 'd5 r'], ['g5-f7 r', 'f7 r']], cam: 'medio' },
    { voz: 'Con caballo a a5, el alfil se tiene que mover, y el ataque se deshace. La primera gana un peón. La segunda quita el problema.' },
    { voz: 'Y esto vale en cualquier apertura: recuperar la pieza o el peón no es obligatorio. Primero mira qué quiere hacer él después.', cam: 'general' }] },
  { truco: 'SI ES TRANQUILO', titulo: '¿Y si juega peón a d3?', fijate: 'Las mismas jugadas valen contra casi todo.', tono: 'v', pre: D, golpes: [
    { voz: 'Después de caballo a f6, muchos no atacan: juegan |peón a d3, y ya está. Entonces, |alfil a c5.', an: ['d3', 'Bc5'] },
    { voz: '|Si se enroca, |peón a d6. Y mira: has llegado *a la misma posición de la primera opción, por otro camino.', an: ['O-O', 'd6'], senala: [['c5 g', 'f6 g', 'd6 g', 'e5 g']], cam: 'medio' },
    { voz: 'Por eso las aperturas se aprenden por ideas, y no por listas de jugadas.', cam: 'general' }] },
  { truco: 'CÓMO USARLO', titulo: 'Cuál elegir', pre: T, golpes: [
    { voz: 'Entonces, cuál juegas tú. *Con poco tiempo en el reloj, alfil a c5: no hay trampas que recordar. *Con más tiempo, caballo a f6, si te aprendes bien caballo a a5.', lista: [['Poco reloj', 'Alfil a c5 y enroque'], ['Más tiempo', 'Caballo a f6 y, si ataca, d5']], cam: 'general' },
    { voz: 'Resumen. *Su alfil mira a f7: tenlo siempre en cuenta. *Dale una casilla a tu alfil con peón a a6. *Y contra caballo a g5, peón a d5 y caballo a a5. ¡Hasta la próxima!', lista: [['Vigila f7', 'Solo la defiende tu rey'], ['Peón a a6', 'Un refugio para tu alfil'], ['Contra Cg5', 'Peón a d5 y caballo a a5']], cam: 'general' }] }
] };
