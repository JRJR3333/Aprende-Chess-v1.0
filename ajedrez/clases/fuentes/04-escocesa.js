// Clase 4 (aperturas), en 3D: la Escocesa entera, a lo ancho. Cómo se escribe un guion: ../tres/guion.js.
// Las clases de aperturas van anchas y poco hondas: cómo se llega, objetivo clave, formas de jugarla, respuestas del rival,
// comparación, trucos, qué estudiar y qué ideas valen en otras partidas. Rehecha el 2026-12-26: más explicada y para cualquier jugador.
// Stockfish del repo (profundidad 15-16, desde las blancas): 4.Cxd4 +0,3 · 4.Ac4 0,0 · 4.c3 0,0 · 4...Cxd4 5.Dxd4 +0,7 · 4...Ac5 5.Ae3 Df6 6.c3 +0,2 ·
// 4...Df6 5.Ae3 +0,3 · 4...Cf6 5.Cxc6 bxc6 6.e5 +0,2 · 4...Dh4 5.Cc3 +0,8 · 3...d6 4.d5 +0,9 · 3...Cf6 4.dxe5 +1,0
// 6...Ae7? 7.Dxg7 +2,9 · 5...Cf6? 6.Cxc6 +6,0
const L = ['e4', 'e5', 'Nf3', 'Nc6', 'd4'], X = L.concat(['exd4']), E = X.concat(['Nxd4']);
module.exports = { formato: 3, n: 4, tema: 'Aperturas', titulo: 'Clase 4 · Aperturas', nombre: 'La Escocesa, entera', yo: 0, escenas: [
  { truco: 'CÓMO SE LLEGA', titulo: 'La Escocesa, entera', fijate: 'Peón, caballo y peón: e4, Cf3 y d4.', tono: 'v', golpes: [
    { voz: 'Hoy, la apertura escocesa, con blancas. Es directa, tiene poca teoría, y te da piezas activas desde el principio.', cam: 'general' },
    { voz: '|Peón a e4, |peón a e5. |Caballo a f3, |caballo a c6. Y ahora, ¡|peón a d4!', an: ['e4', 'e5', 'Nf3', 'Nc6', 'd4 !'], cam: 'medio' },
    { voz: 'Esa es toda la idea: abrir el centro en la tercera jugada, *antes de que él esté preparado.', senala: [['d4-e5 g', 'd2-d4 g']], cam: 'medio' }] },
  { truco: 'OBJETIVO', titulo: 'Centro abierto y piezas fuera', fijate: 'Quieres piezas activas antes que él.', tono: 'v', pre: E, golpes: [
    { voz: 'Normalmente él come en d4, y tú recuperas con el caballo. Tu objetivo es este: *un caballo fuerte en d4, *los dos alfiles libres, y enrocarte pronto.', senala: [['d4 g Tu pieza clave'], ['c1-g5 g', 'f1-c4 g']], cam: 'medio' },
    { voz: 'El rival va a por *d4 y a por *e4. Casi todas sus respuestas atacan uno de los dos puntos.', senala: [['d4 r Ataca aquí'], ['e4 r O aquí']] },
    { voz: 'Si te quedas con eso, ya sabes la mitad de la apertura: en cada jugada, pregunta cuál de los dos te está atacando.', cam: 'general' }] },
  { truco: 'TUS OPCIONES', titulo: 'Tres formas de jugarla', fijate: 'Elige una y juégala siempre.', tono: '', pre: X, golpes: [
    { voz: 'Cuando él come, tienes tres caminos. El primero: *recuperar con el caballo. Es el principal.', senala: [['f3-d4 g', 'd4 g Principal']], cam: 'medio' },
    { voz: 'El segundo: *alfil a c4, el gambito escocés. Dejas el peón a cambio de atacar antes.', senala: [['f1-c4 o', 'c4 o Gambito escocés']] },
    { voz: 'El tercero: *peón a c3, el gambito Göring. Es el más arriesgado. Hoy vamos con el principal.', senala: [['c2-c3 r', 'c3 r Gambito Göring']] }] },
  { truco: 'RESPUESTA 1', titulo: 'Cambia los caballos', fijate: 'Come con la dama: nadie puede echarla.', tono: 'v', pre: E, golpes: [
    { voz: 'Primera respuesta, y muy común: |cambia los caballos, y |tú recuperas con la dama.', an: ['Nxd4', 'Qxd4 !'] },
    { voz: 'Sacar la dama tan pronto suele ser malo, porque te la atacan. Aquí no: *el caballo que podía echarla ya no está.', senala: [['d4 g Dama segura', 'c6 o']], cam: 'cerca' },
    { voz: 'Tu plan es *caballo a c3, *alfil a g5, y enroque largo. Tienes más espacio, y tus piezas salen solas.', senala: [['b1-c3 g'], ['c1-g5 g']], cam: 'medio' }] },
  { truco: 'RESPUESTA 2', titulo: 'Alfil a c5: ataca d4', fijate: 'Alfil a e3 defiende y amenaza a la vez.', tono: 'v', pre: E, golpes: [
    { voz: 'Segunda: |alfil a c5. *Ataca tu caballo de d4.', an: ['Bc5'], senala: [['c5-d4 r', 'd4 r']] },
    { voz: 'Contestas con |alfil a e3. *Defiendes el caballo sacando una pieza. Y además, *miras a su alfil, que no lo defiende nadie.', an: ['Be3 !'], senala: [['e3-d4 a'], ['c5 o Sin defensa']], cam: 'medio' },
    { voz: 'Eso esconde una amenaza: si tu caballo se mueve, tu alfil ataca al suyo. Luego lo vemos, porque es una trampa muy buena.' }] },
  { truco: 'RESPUESTA 3', titulo: 'Dama a f6: ataca otra vez', fijate: 'Alfil a e3 y peón a c3: d4 aguanta.', tono: 'v', pre: E, golpes: [
    { voz: 'Tercera: |dama a f6. *Ahora son dos piezas las que atacan d4.', an: ['Qf6'], senala: [['f6-d4 r', 'c6-d4 r', 'd4 r Dos ataques']], cam: 'medio' },
    { voz: 'La respuesta es la misma de antes: |alfil a e3. Si él trae |el alfil a c5, tú añades otro defensor, |peón a c3.', an: ['Be3 !', 'Bc5', 'c3 !'], cam: 'medio' },
    { voz: 'Cuenta. *Él ataca con tres piezas, y *tú defiendes con tres: el alfil, la dama y el peón. Si se lanza a cambiar, recuperas, y te quedas con el centro.', senala: [['f6-d4 r', 'c6-d4 r', 'c5-d4 r'], ['e3-d4 a', 'd1-d4 a', 'c3-d4 a']], cam: 'cerca' }] },
  { truco: 'RESPUESTA 4', titulo: 'Caballo a f6: ataca e4', fijate: 'Primero cambias; luego avanzas y lo echas.', tono: 'v', pre: E, golpes: [
    { voz: 'Cuarta: |caballo a f6. *Así ataca el peón de e4.', an: ['Nf6'], senala: [['f6-e4 r', 'e4 r']] },
    { voz: 'Aquí hay un truco de orden. Primero |cambias en c6, y |él recupera con el peón. Y ahora sí, |peón a e5.', an: ['Nxc6', 'bxc6', 'e5 !'], cam: 'medio' },
    { voz: 'El peón que él atacaba *ahora echa a su caballo. Si avanzas sin cambiar antes, *su caballo de c6 se comería ese peón.', senala: [['e5-f6 g', 'f6 r ¡Fuera!'], ['c6 o']], cam: 'cerca' }] },
  { truco: 'RESPUESTA 5', titulo: 'Dama a h4: sale muy pronto', fijate: 'Desarrolla atacando y su dama sufrirá.', tono: 'v', pre: E, golpes: [
    { voz: 'Quinta, y más rara: |dama a h4, otra vez contra e4. |Caballo a c3, y lo defiendes desarrollando.', an: ['Qh4', 'Nc3 !'] },
    { voz: 'Tu idea es *saltar a b5 y atacar c7. Desde ahí darías jaque al rey, y además atacarías *la torre.', senala: [['d4-b5 g', 'c7 r Punto débil'], ['c7-a8 o', 'a8 o']], cam: 'medio' }] },
  { truco: '¿Y SI NO COME?', titulo: 'Si no come en d4', fijate: 'Si no resuelve el centro, ganas espacio.', tono: 'v', pre: L, golpes: [
    { voz: 'También puede no comer en d4. Si juega |peón a d6, avanza: |peón a d5. *Echas al caballo, y ganas espacio.', an: ['d6', 'd5 !'], senala: [['d5-c6 g', 'c6 r ¡Fuera!']] }] },
  { truco: '¿Y SI NO COME?', titulo: 'Si contraataca e4', fijate: 'Come en e5: atacas su caballo.', tono: 'v', pre: L, golpes: [
    { voz: 'Y si saca |el caballo a f6, |come en e5. *Atacas ese caballo, y él tiene que gastar otra jugada en moverlo.', an: ['Nf6', 'dxe5 !'], senala: [['e5-f6 g', 'f6 r Atacado']] }] },
  { truco: 'COMPARACIÓN', titulo: 'Todas, de un vistazo', pre: E, golpes: [
    { voz: 'Vamos a compararlas. *Cambiar caballos te da una dama fuerte en el centro. *Alfil a c5 y caballo a f6 son las mejores para él. *Dama a f6 se contesta igual que alfil a c5. *Y dama a h4 es la que más te ayuda.', lista: [['Cambia en d4', 'Come con la dama'], ['Ac5 y Cf6', 'Las mejores: Ae3, o cambio y e5'], ['Df6', 'Lo mismo: Ae3 y c3'], ['Dh4', 'Dama temprana: Cc3']], cam: 'general' }] },
  { truco: 'TRUCO 1', titulo: 'Tu dama vigila g7', fijate: 'Si su alfil se mueve, mira g7.', tono: 'v', pre: E.concat(['Nxd4', 'Qxd4', 'd6', 'Nc3']), golpes: [
    { voz: 'Ahora, dos trucos. El primero, después de cambiar caballos. *Tu dama mira a g7 por toda la diagonal, y solo *ese alfil defiende el peón.', senala: [['d4-g7 g', 'g7 o'], ['f8-g7 a']], cam: 'medio' },
    { voz: 'Sacar |el alfil a e7 parece lo más natural del mundo. Pero suelta g7. |La dama come, y *ahora ataca la torre.', an: ['Be7 ?', 'Qxg7 !'], senala: [['g7-h8 g', 'g7 g Peón gratis']], cam: 'cerca' }] },
  { truco: 'TRUCO 2', titulo: 'El ataque escondido', fijate: 'Al irse el caballo, tu alfil ataca c5.', tono: 'v', pre: E.concat(['Bc5', 'Be3']), golpes: [
    { voz: 'Y el segundo es la amenaza de antes. Si aquí él saca |el caballo a f6, |tu caballo come en c6.', an: ['Nf6 ?', 'Nxc6 !'], cam: 'medio' },
    { voz: 'Mira cuántas cosas pasan. *Tu caballo ataca la dama, y *tu alfil, con el camino libre, ataca al suyo. No puede salvar las dos.', senala: [['c6-d8 g', 'd8 r Ataque 1'], ['e3-c5 g', 'c5 r Ataque 2']], cam: 'cerca' }] },
  { truco: 'ESTUDIA ESTO', titulo: 'Por dónde empezar', pre: E, golpes: [
    { voz: 'Si la quieres jugar, aprende esto por orden. *Uno: comer con la dama en d4. *Dos: alfil a e3 y peón a c3. *Tres: cambiar los caballos en c6 y empujar el peón a e5.', lista: [['Dama a d4', 'Si cambia caballos'], ['Ae3 y c3', 'Contra Ac5 y contra Df6'], ['Cxc6 y e5', 'Contra Cf6']], cam: 'general' }] },
  { truco: 'VALE SIEMPRE', titulo: 'Úsalo en otras partidas', pre: E, golpes: [
    { voz: 'Y esto te vale en cualquier apertura. *Cuenta quién ataca y quién defiende. *Echa sus piezas con tus peones. *Y si su dama sale pronto, desarrolla atacándola. ¡Hasta la próxima!', lista: [['Cuenta', 'Atacantes y defensores'], ['Gana tiempo', 'Echa sus piezas con peones'], ['¿Dama pronto?', 'Desarrolla atacándola']], cam: 'general' }] }
] };
