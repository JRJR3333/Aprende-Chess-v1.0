// Clase 15 (aperturas), en 3D: la Siciliana con negras, por ideas y sin memorizar. Cómo se escribe un guion: ../tres/guion.js.
// Cómo se llega, el trato (peón de lado por peón de centro), tres familias (g6, a6 con e5, e6), un montaje para empezar (e6, Cc6, Dc7, a6, Cf6),
// los dos enroques de las blancas, el salto a b5, lo que juegan para evitarla (c3, Ac4, Cc3 con g3, el gambito d4), dos errores, dos trucos y qué estudiar.
// Stockfish del repo (profundidad 18, desde las blancas): 1...c5 +0,4 · 2.Cf3: d6 +0,3, Cc6 +0,4, e6 +0,4 · 5...a6 (d6) +0,3, 5...g6 +0,6 ·
// 2...e6 3.d4 cxd4 4.Cxd4 Cc6 5.Cc3 Dc7 +0,4 · 6.Cdb5 Db8 7.Ae3 a6 +0,3 · 6.Ae2 a6 7.O-O Cf6 8.Ae3 Ae7 9.f4 d6 10.Rh1 O-O +0,5 · 11.De1 Cxd4 12.Axd4 b5 +0,3 ·
// 9...b5? 10.e5 Cd5 11.Cxd5 exd5 12.Cf5 +2,6 · 8.f4? Cxd4 9.Dxd4 Ac5 -5,3 (9.e5 Cxe2+ -4,4) ·
// 6.Ae3 a6 7.Dd2 Cf6 8.O-O-O Ae7 9.f3 b5 10.g4 Cxd4 11.Axd4 Ab7 +0,4 ·
// 5.Cb5 d6 6.c4 Cf6 7.C1c3 a6 8.Ca3 Ae7 9.Ae2 O-O 10.O-O b6 11.Ae3 Ab7 +0,2 · 5...Cge7?? 6.Cd6 mate ·
// 2.c3 d5 3.exd5 Dxd5 4.d4 Cf6 5.Cf3 e6 6.Ae2 cxd4 7.cxd4 Cc6 8.O-O Ae7 9.Cc3 Dd6 +0,2 · 2.Ac4 e6 3.Cf3 d5 4.exd5 exd5 0,0 ·
// 2.Cc3 Cc6 3.g3 g6 4.Ag2 Ag7 5.d3 d6 6.Cf3 Cf6 7.O-O O-O 8.h3 Tb8 9.a4 a6 10.Ae3 b5 -0,1 ·
// 2.d4 cxd4 3.Dxd4 Cc6 0,0 · 3.Cf3 e5 +0,2: 4.Cxe5?? Da5+ -3,3 · 2.Cf3 d6 3.c3 Cf6 4.Ae2 Cxe4?? 5.Da4+ +4,1
const S = ['e4', 'c5'], A = S.concat(['Nf3', 'e6', 'd4', 'cxd4', 'Nxd4']), N = A.concat(['Nc6']), T = N.concat(['Nc3', 'Qc7']),
  E = T.concat(['Be2', 'a6', 'O-O', 'Nf6']), V = E.concat(['Be3', 'Be7', 'f4']);
module.exports = { formato: 3, n: 15, tema: 'Aperturas', titulo: 'Clase 15 · Aperturas', nombre: 'La Siciliana con negras', yo: 1, escenas: [
  { truco: 'CÓMO SE LLEGA', titulo: 'La Siciliana, con negras', fijate: 'Contra el peón de rey, peón a c5.', tono: 'v', golpes: [
    { voz: 'Hoy, la defensa siciliana con negras. Tiene fama de difícil, porque hay libros enteros de jugadas. Aquí la vas a entender por sus ideas.', cam: 'general' },
    { voz: 'Las blancas juegan |peón a e4, y tú respondes con |peón a c5. *No copias su jugada: vigilas la casilla d4 desde un lado.', an: ['e4', 'c5 !'], senala: [['c5-d4 g', 'd4 o']], cam: 'medio' }] },
  { truco: 'EL TRATO', titulo: 'Un peón de lado por uno central', fijate: 'Cambias tu peón c por su peón d.', tono: 'v', pre: S, golpes: [
    { voz: 'Lo normal es que siga así. |Él saca el caballo a f3, y tú puedes mover |el peón a e6. |Peón a d4, |te lo comes, y |recupera con el caballo.', an: ['Nf3', 'e6', 'd4', 'cxd4 !', 'Nxd4'], cam: 'medio' },
    { voz: 'Mira qué has cambiado: un peón de lado por uno del centro. *A ti te quedan dos peones centrales, y *a él solo uno.', senala: [['d7 g', 'e6 g'], ['e4 r']], cam: 'medio' },
    { voz: 'Y has ganado algo más: *la columna c está abierta para tu dama y tu torre.', senala: [['d8-c7 g', 'c7-c2 g', 'c2 o']], cam: 'medio' },
    { voz: '¿El precio? *Él saca las piezas antes que tú. Así que, al principio, cuidado. Y si aguantas bien, a la larga tus peones valen más.', senala: [['d4 r', 'f1-c4 r', 'c1-e3 r']], cam: 'general' }] },
  { truco: 'TU OBJETIVO', titulo: 'Las tres ideas de siempre', fijate: 'Columna c, peón a b5 y golpe en d5.', tono: 'v', pre: A, golpes: [
    { voz: 'Con negras buscas siempre tres cosas. La primera, *apretar por la columna c. La segunda, *avanzar con peón a b5, y ganar sitio en ese lado.', senala: [['d8-c7 g', 'c7-c2 g'], ['b7-b5 g']], cam: 'medio' },
    { voz: 'Y la tercera es la mejor: *romper el centro con peón a d5. Si consigues jugarlo sin perder nada, *desaparece su único peón central, y ya no tienes problemas.', senala: [['d7-d5 g', 'd5 g'], ['d5-e4 g', 'e4 r']], cam: 'cerca' }] },
  { truco: 'TUS OPCIONES', titulo: 'El Dragón', fijate: 'Alfil a g7: toda la diagonal larga es suya.', tono: '', pre: S, golpes: [
    { voz: 'Hay muchas sicilianas, pero se agrupan en tres familias. La primera empieza con |caballo a f3, |peón a d6. |Peón a d4, |cambias, |recupera, |caballo a f6, |caballo a c3. Y ahora, |peón a g6.', an: ['Nf3', 'd6', 'd4', 'cxd4', 'Nxd4', 'Nf6', 'Nc3', 'g6'], cam: 'medio' },
    { voz: 'Es el Dragón. *El alfil va a g7 y apunta al centro. Es muy agresiva, pero *si él enroca largo y ataca tu rey, necesitas saberte la teoría.', senala: [['f8-g7 g', 'g7-d4 g'], ['h2-h4 r', 'h4-h5 r']], cam: 'medio' }] },
  { truco: 'TUS OPCIONES', titulo: 'La Najdorf', fijate: 'Ganas sitio con e5, pero dejas d5.', tono: '', pre: S.concat(['Nf3', 'd6', 'd4', 'cxd4', 'Nxd4', 'Nf6', 'Nc3']), golpes: [
    { voz: 'La segunda es la Najdorf: |peón a a6, para que nadie salte a b5. Si juega |alfil a e2, puedes seguir con |peón a e5.', an: ['a6', 'Be2', 'e5'], senala: [['a6-b5 a']], cam: 'medio' },
    { voz: 'Echas a su caballo, y ganas espacio. A cambio, *la casilla d5 ya no la defiende ningún peón tuyo. Es excelente, pero la que más hay que estudiar.', senala: [['c3-d5 r', 'd5 r Débil']], cam: 'medio' }] },
  { truco: 'PARA EMPEZAR', titulo: 'El montaje de e6', fijate: 'e6, caballo c6, dama c7, a6 y caballo f6.', tono: 'v', pre: A, golpes: [
    { voz: 'Y la tercera es la de peón a e6, la que te recomiendo para empezar. Casi siempre colocas las piezas en los mismos sitios.', cam: 'general' },
    { voz: '|Caballo a c6. |Él, caballo a c3. |Tu dama va a c7. |Saca el alfil, y |peón a a6. |Se enroca, y |caballo a f6.', an: ['Nc6', 'Nc3', 'Qc7 !', 'Be2', 'a6 !', 'O-O', 'Nf6'], cam: 'medio' },
    { voz: 'Cada una de estas jugadas sirve para algo. *La dama mira por la columna c, y también controla e5. *El peón de a6 prohíbe los saltos a b5. Y *el caballo ataca e4.', senala: [['c7-c3 g', 'c7-e5 g'], ['a6-b5 a', 'b5 a'], ['f6-e4 g']], cam: 'medio' }] },
  { truco: 'SI ENROCA CORTO', titulo: 'Primero d6, luego b5', fijate: 'Alfil a e7, peón a d6 y enroque.', tono: 'v', pre: E, golpes: [
    { voz: 'Seguimos. |Alfil a e3, |alfil a e7. |Peón a f4, *con la idea de avanzar a e5. Y tú, |peón a d6: *la puerta queda cerrada.', an: ['Be3', 'Be7', 'f4', 'd6 !'], senala: [['e4-e5 r'], ['d6-e5 a', 'e5 a Cerrada']], cam: 'medio' },
    { voz: '|Él aparta el rey, y |tú te enrocas. Tus peones de d6 y e6 parecen tímidos, pero *no dejan pasar a nadie.', an: ['Kh1', 'O-O !'], senala: [['d6-e5 a', 'e6-d5 a']], cam: 'medio' },
    { voz: 'Ahora te toca jugar a ti. Si |lleva la dama a e1, para atacar, |cambias los caballos, |recupera, y |peón a b5.', an: ['Qe1', 'Nxd4', 'Bxd4', 'b5 !'], cam: 'medio' },
    { voz: 'El plan sale solo: *alfil a b7, mirando a e4; *torre a c8; y *peón a b4, para echar al caballo.', senala: [['c8-b7 g', 'b7-e4 g'], ['a8-c8 g'], ['b5-b4 g', 'b4-c3 g']], cam: 'general' }] },
  { truco: 'SI ENROCA LARGO', titulo: 'Una carrera: corre tú también', fijate: 'Enroques opuestos: gana quien llega antes.', tono: 'v', pre: T.concat(['Be3', 'a6', 'Qd2', 'Nf6']), golpes: [
    { voz: 'A veces se enroca al otro lado. |Enroque largo, |alfil a e7. |Peón a f3, |peón a b5. |Y peón a g4. *Él va a por tu rey, y *tú vas a por el suyo.', an: ['O-O-O', 'Be7', 'f3', 'b5 !', 'g4'], senala: [['g4-g5 r'], ['b5-b4 g', 'c7-c2 g']], cam: 'medio' },
    { voz: 'Aquí no se puede perder el tiempo. |Cambias en d4, |recupera, y |alfil a b7. *Con peón a b4 echas a su caballo, y su rey nota la columna c.', an: ['Nxd4', 'Bxd4', 'Bb7 !'], senala: [['b5-b4 g', 'b4-c3 g', 'c1 r']], cam: 'medio' }] },
  { truco: 'OJO AL SALTO', titulo: 'El caballo a b5', fijate: 'Contra el salto a b5: peón a d6, y luego a6.', tono: 'v', pre: N, golpes: [
    { voz: 'Hay un salto que tienes que conocer. Antes de que juegues a6, él puede meter |el caballo en b5. *Quiere llegar a d6, con jaque.', an: ['Nb5'], senala: [['b5-d6 r', 'd6 r']], cam: 'medio' },
    { voz: 'Lo paras avanzando |el peón de dama hasta d6. *La casilla queda tapada, y el salto ya no da miedo.', an: ['d6 !'], senala: [['d6 a Tapada']], cam: 'cerca' },
    { voz: 'Si sigue con |peón a c4, |caballo a f6. |Defiende e4 con el otro caballo, y |peón a a6. |Tiene que irse al borde.', an: ['c4', 'Nf6', 'N1c3', 'a6 !', 'Na3'], senala: [['a3 o En el borde']], cam: 'medio' },
    { voz: 'Luego, *alfil a e7, enroque, *peón a b6, y alfil a b7. Se llama el erizo: pequeño, pero pincha si te acercas.', senala: [['f8-e7 g'], ['b7-b6 g', 'c8-b7 g']], cam: 'general' }] },
  { truco: 'ERROR TÍPICO 1', titulo: 'Un mate en la jugada seis', fijate: 'No encierres a tu rey: ojo al salto a d6.', tono: 'r', pre: N.concat(['Nb5']), golpes: [
    { voz: '¿Y si no juegas d6? Muchos sacan |este caballo a e7, pensando en desarrollarse. Parece una jugada sana.', an: ['Nge7 ??'], cam: 'medio' },
    { voz: 'Y entonces, |caballo a d6, jaque… y mate.', an: ['Nd6#'], cam: 'cerca' },
    { voz: 'Tu rey no tiene ni una casilla. *La dama, el alfil, el caballo y los peones le cierran el paso. Y *tu alfil no puede comer, porque tu caballo le tapa el camino.', senala: [['d8 r', 'f8 r', 'd7 r', 'f7 r', 'e7 r'], ['f8-d6 o']], cam: 'cerca' }] },
  { truco: 'ERROR TÍPICO 2', titulo: 'Jugar b5 sin mirar el centro', fijate: 'Con su peón en f4, antes de b5 juega d6.', tono: 'r', pre: V, golpes: [
    { voz: 'El segundo error es jugar de memoria. Él acaba de avanzar a f4, y tú, sin mirar, |peón a b5. Es tu plan, sí, pero no toca.', an: ['b5 ?'], cam: 'medio' },
    { voz: '|Peón a e5, y *tu caballo está atacado. |Saltas a d5, |él cambia, y |recuperas con el peón.', an: ['e5 !', 'Nd5', 'Nxd5', 'exd5'], senala: [['e5-f6 r']], cam: 'medio' },
    { voz: 'Y ahora, |caballo a f5. *Ataca g7 y e7, *tu peón de d5 está flojo, y *tu rey sigue en el centro.', an: ['Nf5 !'], senala: [['f5-g7 r', 'f5-e7 r'], ['d1-d5 r'], ['e8 r Sin enrocar']], cam: 'cerca' },
    { voz: 'Por una jugada de orden, pasas de estar cómodo a estar casi perdido. Primero d6 y enroque. Después, b5.', cam: 'general' }] },
  { truco: 'SI LA EVITA', titulo: 'Con peón a c3', fijate: 'Peón a d5: su caballo no puede ir a c3.', tono: 'v', pre: S, golpes: [
    { voz: 'Muchos rivales no quieren entrar en todo esto. El sistema más serio es |peón a c3, *para montar dos peones en el centro.', an: ['c3'], senala: [['d2-d4 r', 'c3-d4 r']], cam: 'medio' },
    { voz: 'Golpea enseguida, con |peón a d5. |Él come, y |recuperas con la dama. Normalmente ahí te la atacarían con el caballo, *pero su propio peón ocupa c3.', an: ['d5 !', 'exd5', 'Qxd5'], senala: [['c3 g Ocupada', 'b1-c3 o']], cam: 'cerca' },
    { voz: '|Peón a d4, |caballo a f6. |Caballo a f3, y |peón a e6. Después cambias en d4, y *presionas ese peón.', an: ['d4', 'Nf6', 'Nf3', 'e6'], senala: [['c5-d4 g', 'd5-d4 g', 'd4 o']], cam: 'medio' }] },
  { truco: 'SI LA EVITA', titulo: 'Con alfil a c4', fijate: 'Peón a e6, y luego peón a d5.', tono: 'v', pre: S, golpes: [
    { voz: 'Otro clásico es |alfil a c4, como en la Italiana. Responde |peón a e6, y *su alfil ya no ve nada.', an: ['Bc4', 'e6 !'], senala: [['c4-e6 o', 'e6 a Un muro']], cam: 'medio' },
    { voz: 'Si |saca el caballo, |peón a d5. *Ocupas el centro, y además atacas el alfil. Ya has igualado, sin saber ninguna teoría.', an: ['Nf3', 'd5 !'], senala: [['d5-c4 g', 'd5-e4 g', 'c4 r']], cam: 'medio' }] },
  { truco: 'SI LA EVITA', titulo: 'La Siciliana cerrada', fijate: 'Alfil a g7, torre a b8 y peón a b5.', tono: 'v', pre: S, golpes: [
    { voz: 'Y está la cerrada: |caballo a c3, y nunca abre con d4. |Caballo a c6. |Peón a g3, y |tú haces lo mismo. |Él pone su alfil en la diagonal larga, y |tú el tuyo.', an: ['Nc3', 'Nc6', 'g3', 'g6', 'Bg2', 'Bg7 !'], cam: 'medio' },
    { voz: 'Aquí nadie tiene prisa. *Tu alfil manda en d4. Te enrocas, *pones la torre en b8, y *avanzas con peón a b5. Otra vez, tu lado es ese.', senala: [['g7-d4 g', 'd4 g'], ['a8-b8 g'], ['b7-b5 g', 'b5-b4 g']], cam: 'medio' }] },
  { truco: 'COMPARACIÓN', titulo: 'Todas, de un vistazo', pre: S, golpes: [
    { voz: 'Las comparamos. *Si abre con d4: el montaje de e6. *Si juega peón a c3: peón a d5. *Si saca el alfil a c4: peón a e6, y luego d5. *Y contra la cerrada: alfil a g7, y peón a b5.', lista: [['Abre con d4', 'e6, Cc6, Dc7, a6 y Cf6'], ['Peón a c3', 'd5 enseguida'], ['Alfil a c4', 'e6, y luego d5'], ['La cerrada', 'Ag7, Tb8 y b5']], cam: 'general' }] },
  { truco: 'TRUCO 1', titulo: 'El jaque que gana un caballo', fijate: 'Si come en e5: dama a a5, con jaque.', tono: 'v', pre: S, golpes: [
    { voz: 'Ahora, dos trucos a tu favor. Algunos juegan |peón a d4 muy pronto. |Te lo comes, y |saca el caballo para recuperar.', an: ['d4', 'cxd4', 'Nf3'], cam: 'medio' },
    { voz: 'Defiéndelo con |peón a e5. Parece un regalo, y muchos |se lo comen con el caballo.', an: ['e5 !', 'Nxe5 ??'], cam: 'medio' },
    { voz: '¡|Dama a a5, con jaque! *Atacas al rey, y *también al caballo, por la misma fila. Él tapa el jaque, y tú te llevas el caballo.', an: ['Qa5+ !!'], senala: [['a5-e1 g'], ['a5-e5 g', 'e5 r Perdido']], cam: 'cerca' }] },
  { truco: 'TRUCO 2', titulo: 'La dama que cae en c5', fijate: 'Con su peón en f4, mira la diagonal a g1.', tono: 'v', pre: E, golpes: [
    { voz: 'El segundo sale en nuestro montaje. Él quiere atacar deprisa, y juega |peón a f4 antes de sacar el alfil. *Ha abierto la diagonal de su rey.', an: ['f4 ?'], senala: [['g1 r', 'f2 r', 'e3 r', 'd4 r']], cam: 'medio' },
    { voz: '|Cambias los caballos, y si |recupera con la dama, ¡|alfil a c5!', an: ['Nxd4 !', 'Qxd4', 'Bc5 !!'], cam: 'medio' },
    { voz: '*La dama está clavada: detrás tiene a su rey, y no puede salir de esa diagonal. *Aunque se coma el alfil, tu dama recupera. Has ganado la dama.', senala: [['c5-d4 g', 'd4-g1 g', 'd4 r Clavada'], ['c7-c5 a']], cam: 'cerca' }] },
  { truco: 'Y UNO EN CONTRA', titulo: 'El peón de e4 con veneno', fijate: 'Antes de comer en e4, mira el jaque en a4.', tono: 'r', pre: S.concat(['Nf3', 'd6', 'c3', 'Nf6']), golpes: [
    { voz: 'Cuidado, porque este truco te lo pueden hacer a ti. Si juegas con peón a d6, y él pone |el alfil en e2, parece que se deja el peón. |Te lo comes…', an: ['Be2', 'Nxe4 ??'], cam: 'medio' },
    { voz: 'Y |dama a a4, con jaque. *Ataca a tu rey, y *a tu caballo. Es el mismo truco de antes, pero del revés.', an: ['Qa4+ !!'], senala: [['a4-e8 r'], ['a4-e4 r', 'e4 r Perdido']], cam: 'cerca' }] },
  { truco: 'ESTUDIA ESTO', titulo: 'Por dónde empezar', pre: E, golpes: [
    { voz: 'Si la quieres jugar, apréndela en este orden. *Uno: el montaje de e6, y para qué sirve cada jugada. *Dos: qué hacer si salta a b5. *Tres: la respuesta a peón a c3, y a alfil a c4. Cuando te sientas cómodo, prueba el Dragón o la Najdorf.', lista: [['El montaje de e6', 'Cc6, Dc7, a6 y Cf6'], ['El salto a b5', 'd6, y luego a6'], ['Las que la evitan', 'Contra c3 y Ac4: d5']], cam: 'general' }] },
  { truco: 'VALE SIEMPRE', titulo: 'Úsalo en otras partidas', pre: E, golpes: [
    { voz: 'Y esto te sirve en cualquier apertura. *Un peón del centro vale más que uno de lado: cámbialos siempre que puedas. *Antes de atacar en un lado, asegúrate de que el centro está cerrado. *Y en partidas rápidas, juega siempre el mismo montaje, y ahorra tiempo para después. ¡Hasta la próxima!', lista: [['Peón de lado por central', 'Es un buen cambio'], ['Antes de atacar', 'Cierra el centro'], ['En rápidas', 'Siempre el mismo montaje']], cam: 'general' }] }
] };
