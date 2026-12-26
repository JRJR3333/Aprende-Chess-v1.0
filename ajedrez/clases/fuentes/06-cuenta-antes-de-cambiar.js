// Clase 6 (estrategia): cambiar piezas sin contar lo que queda. Tres posiciones, las tres con negras.
// Cómo se escribe un guion: ../tres/guion.js. Todo comprobado con el Stockfish del repo a profundidad 18-22 (evaluación desde las negras):
// A · Dxe6+? +0,1 (Rxe6 Tf2 Tg1 Txb2 Txg6 Tf2 Rxf5, −0,2). La única buena, Df8+ +3,4: Df7 Dh8+ Dg7 Dh4+ Rf7 Dxc4+ Rf8 Dc8+ Rf7 Dc7+ Rg8 Dd8+ Df8 Dxf8+ Rxf8 g5, +2,6.
//     Si Re5, Te2+ +10,9 y cae la dama.
// B · Txg6?? −7,6 (Rxg6 Rxc4 f4 b5 f5 b4 axb4 Rxb4 f6 a5 f7 a4 f8=D+). Buenas: Tb3 0,0 (f4 Txa3 Tg7 b6 Re4 Rxc4 f5 Rc5 f6 Rd6, 0,0), Tb1 −0,1 (f4 Rxc4 Tg3 Tf1, 0,0) y Tb2.
// C · Txc8? +0,9 (Txc8+ Df8 Txf8+ Rxf8, +0,8). Buenas: g5 +6,1, h6 +5,6 (Cf3 Txc8 Txc8+ Rh7, +5,9), g6 +5,8 (Cf3 Txc8 Txc8+ Rg7, +6,1).
const A = { desde: '1k6/pp6/3qQKp1/5p2/2P5/P4P2/1P4r1/1R6 b - - 10 41', ult: 'f7e6' };
const B = { desde: '8/pp6/1r4R1/2k2K2/2P5/P4P2/8/8 b - - 0 47', ult: 'e6f5' };
const C = { desde: '2R2rk1/p4ppp/1p1q1n2/3p1p2/8/P3P3/1P1N1PPP/2R3K1 b - - 2 23', ult: 'a1c1' };
module.exports = { formato: 3, n: 6, tema: 'Estrategia', titulo: 'Clase 6 · Estrategia', nombre: 'Cuándo cambiar piezas y cuándo no', yo: 1, escenas: [
  { truco: 'DE QUÉ VA', titulo: 'Cambiar sin contar', fijate: 'Antes de cambiar: ¿qué queda en el tablero después?', tono: 'r', ...A, golpes: [
    { voz: 'Hay partidas ganadas que se pierden por un cambio de piezas. Hoy vas a ver cómo contar antes de cambiar.', cam: 'general' },
    { voz: 'Llevas negras. Tu rival te ofrece *cambiar las damas. Parece un cambio normal, pero te quita la victoria.', senala: [['e6-d6 o', 'd6-e6 o']], cam: 'cerca' },
    { voz: 'Vamos a ver tres cambios. En cada uno te cuento *por qué está mal, *qué pista había, y *cuál era la jugada buena, con su idea.', lista: [['Por qué está mal', 'Lo que queda después'], ['La pista', 'Lo que se podía ver'], ['La buena', 'Y la idea que sigue']], cam: 'general' }] },
  { truco: 'CAMBIO 1 · EL ERROR', titulo: 'Sueltas a un rey perdido', fijate: 'Si su rey está al aire, no cambies tu dama.', tono: 'r', ...A, golpes: [
    { voz: 'Primer cambio. Tenéis las mismas piezas, pero *su rey está solo en medio del tablero.', senala: [['f6 r Rey al aire']], cam: 'medio' },
    { voz: 'Lo natural es |dama por dama, y |su rey recupera. Es un error: pasas de estar ganando a estar igualado.', an: ['Qxe6+ ?', 'Kxe6'] },
    { voz: 'Mira qué ha cambiado. Sin damas, ese rey ya no corre peligro. Ahora *es una pieza fuerte que va a por *tus peones.', senala: [['e6 r Ya no sufre'], ['e6-f5 r', 'f5 r', 'g6 r']], cam: 'cerca' },
    { voz: 'Por ejemplo, |tu torre ataca, y |la suya va a g1. |Tú te comes un peón, y |él se come el de g6.', an: ['Rf2', 'Rg1', 'Rxb2', 'Rxg6'], cam: 'medio' },
    { voz: 'Después caerá también *el peón de f5. Su rey y su torre trabajan juntos, y *el tuyo sigue muy lejos.', senala: [['e6-f5 r', 'f5 r'], ['b8 o Lejos']], cam: 'medio' }] },
  { truco: 'CAMBIO 1 · LA PISTA', titulo: '¿A quién le conviene?', fijate: 'Si él ofrece el cambio, mira de qué se libra.', ...A, golpes: [
    { voz: 'Volvemos atrás. La pista estaba en su última jugada. Le diste jaque, y él tapó con *la dama en e6, ofreciendo el cambio.', senala: [['e6 o Te lo ofrece él']] },
    { voz: 'Lo hace porque lo necesita. *Tu dama y *tu torre rodean a un rey que no tiene ni un peón delante.', senala: [['d6-f6 g', 'd6 g'], ['g2 g', 'g2-g6 g']], cam: 'cerca' },
    { voz: 'Tu dama es la pieza que hace daño a ese rey. Si la cambias, le quitas el problema.', mira: ['d6', 'e6', 'f6', 'g2'], cam: 'medio' }] },
  { truco: 'CAMBIO 1 · LA BUENA', titulo: 'Jaque sin cambiar la dama', fijate: 'Con su rey al aire, busca otro jaque antes de cambiar.', tono: 'v', ...A, golpes: [
    { voz: 'Aquí solo había una jugada buena: |dama a f8, con jaque. La dama *se aparta del cambio, y *sigue persiguiendo al rey.', an: ['Qf8+ !'], senala: [['d6 o'], ['f8-f6 g', 'f6 r']] },
    { voz: 'Si el rey se va a |e5, |tu torre da jaque en e2. *La dama blanca queda detrás de su rey, y te la llevas.', an: ['Ke5', 'Re2+ !'], senala: [['e2-e5 g', 'e6 g Cae la dama']], cam: 'cerca' }] },
  { truco: 'CAMBIO 1 · LA BUENA', titulo: 'Cada jaque te da algo', fijate: 'Un jaque bueno mueve al rey y gana algo.', tono: 'v', ...A, pre: ['Qf8+'], golpes: [
    { voz: 'Lo mejor para él es |tapar con la dama en f7. Tú sigues: |jaque en h8, |vuelve a tapar, y |jaque en h4.', an: ['Qf7', 'Qh8+ !', 'Qg7', 'Qh4+ !'] },
    { voz: 'El rey |se va a f7, y ahora |tu dama se come el peón de c4, otra vez con jaque. *Ya tienes un peón de más.', an: ['Kf7', 'Qxc4+ !'], senala: [['c4-f7 g', 'c4 g Peón ganado']], cam: 'medio' }] },
  { truco: 'CAMBIO 1 · LA IDEA', titulo: 'El mismo cambio, pero ganando', fijate: 'No es «no cambiar». Es cambiar en el buen momento.', tono: 'v', desde: '1k3K2/pp4Q1/6p1/5p2/2q5/P4P2/1P4r1/1R6 b - - 1 45', ult: 'f7f8', golpes: [
    { voz: 'El rey se esconde en f8. Le das |otro jaque, y |vuelve a f7. |Le das otro más, y |se mete en g8.', an: ['Qc8+', 'Kf7', 'Qc7+', 'Kg8'] },
    { voz: '|Jaque en d8, y |tiene que tapar con la dama. Ahora sí: |las cambias, y |su rey recupera.', an: ['Qd8+ !', 'Qf8', 'Qxf8+ !', 'Kxf8'], cam: 'medio' },
    { voz: 'Compara este final con el de antes. *Su rey está en el fondo, lejos de todo, y tú *tienes un peón de más.', senala: [['f8 g Lejos'], ['f5 g', 'g6 g']], cam: 'cerca' },
    { voz: 'El plan es sencillo: |peón a g5, y luego a g4, *para crear un peón pasado que apoya tu torre.', an: ['g5 !'], senala: [['g5-g4 g', 'g2-g4 a']], cam: 'medio' },
    { voz: 'Esa es la diferencia. Los jaques ganan un peón y mandan lejos a su rey. El primer cambio llegaba antes de cobrar nada.', cam: 'general' }] },
  { truco: 'CAMBIO 2 · EL ERROR', titulo: 'Un cambio sin pensar', fijate: 'En un final de peones ya no hay vuelta atrás.', tono: 'r', ...B, golpes: [
    { voz: 'Segundo cambio. Es un final de torres, y estáis igualados. *Las dos torres están frente a frente.', senala: [['g6-b6 o', 'b6-g6 o']], cam: 'medio' },
    { voz: 'Lo que sale solo es |torre por torre, y |su rey recupera. Es el error que pierde la partida.', an: ['Rxg6 ??', 'Kxg6'] },
    { voz: 'Ahora solo quedan reyes y peones, y esto es una carrera. *Su peón tiene el camino libre, y *tu rey está muy lejos para pararlo.', senala: [['f3-f8 r', 'f8 r Corona aquí'], ['c5 o No llega']], cam: 'medio' }] },
  { truco: 'CAMBIO 2 · EL CASTIGO', titulo: 'Él corona mucho antes', fijate: 'Peón libre y tu rey lejos: ese peón corona.', tono: 'r', desde: '8/pp6/6K1/2k5/2P5/P4P2/8/8 b - - 0 48', ult: 'f5g6', golpes: [
    { voz: 'Mira lo que pasa. |Te comes un peón, y |el suyo echa a correr. |Avanzas el tuyo, y |él sigue corriendo.', an: ['Kxc4', 'f4', 'b5', 'f5'] },
    { voz: 'Tú |ofreces otro peón para abrirte camino. |Él se lo come, y |tu rey recupera.', an: ['b4', 'axb4', 'Kxb4'] },
    { voz: 'Mira la carrera. |Él avanza, |tú avanzas, |él avanza, |tú avanzas, y |él corona. ¡Y con jaque!', an: ['f6', 'a5', 'f7', 'a4', 'f8=Q+ !!'], cam: 'medio' },
    { voz: 'A tu peón *todavía le faltan tres pasos. No fue mala suerte: se podía contar antes de cambiar.', senala: [['a4-a1 o', 'a1 o Faltan tres']], cam: 'medio' }] },
  { truco: 'CAMBIO 2 · LA PISTA', titulo: 'Cuenta los pasos', fijate: 'Cuenta los pasos de cada peón antes de cambiar torres.', ...B, golpes: [
    { voz: 'Volvemos a antes del cambio. *Su peón necesita cinco pasos para coronar, y nadie le estorba.', senala: [['f3-f8 r', 'f8 r Cinco pasos']] },
    { voz: 'El tuyo de b7 también necesita cinco. Pero *su peón de c4 vigila b5, y *el de a3 vigila b4. Tienes dos barreras, y él ninguna.', senala: [['c4-b5 r', 'b5 r'], ['a3-b4 r', 'b4 r']], cam: 'cerca' },
    { voz: 'Mismos pasos, pero tu camino está cortado y el suyo no. Con esa cuenta, sabes que la carrera está perdida.', mira: ['f3', 'b7', 'a3', 'c4'], cam: 'medio' }] },
  { truco: 'CAMBIO 2 · LA BUENA', titulo: 'La torre se queda y ataca', fijate: 'Si la carrera la pierdes, no quites las torres.', tono: 'v', ...B, golpes: [
    { voz: 'Tu torre estaba atacada, así que había que moverla. Lo mejor era |torre a b3. *Ataca un peón, y *también el otro.', an: ['Rb3 !'], senala: [['b3-a3 g', 'a3 g'], ['b3-f3 g', 'f3 g']] },
    { voz: 'Si |su peón avanza a f4, |tu torre se come el de a3. *Una de las barreras ya no existe.', an: ['f4', 'Rxa3'], senala: [['a3 g', 'a7-a4 g', 'b7-b4 g']] },
    { voz: 'Él |ataca tu peón, |tú lo defiendes, |su rey se acerca, y |tú te comes el de c4.', an: ['Rg7', 'b6', 'Ke4', 'Kxc4'], cam: 'medio' },
    { voz: 'Su peón |avanza, y |tu rey vuelve. |Avanza otra vez, y |tu rey ya está en d6, *a un paso de pararlo.', an: ['f5', 'Kc5', 'f6', 'Kd6 !'], senala: [['d6-e6 g', 'f6 o Vigilado']], cam: 'medio' },
    { voz: 'Con las torres, la partida está igualada, y tú tienes dos peones pasados. Sin ellas, estaba perdida.', cam: 'general' }] },
  { truco: 'CAMBIO 2 · OTRA BUENA', titulo: 'La torre, detrás del peón', fijate: 'La torre frena mejor a un peón desde atrás.', tono: 'v', ...B, golpes: [
    { voz: 'También valía |torre a b1. La idea es ponerse *detrás de su peón, para frenarlo desde lejos.', an: ['Rb1 !'], senala: [['b1-f1 g', 'f1-f3 g']] },
    { voz: 'Por ejemplo, |él avanza, |tú te comes el peón de c4, |su torre se aparta, y |la tuya llega a f1.', an: ['f4', 'Kxc4', 'Rg3', 'Rf1 !'] },
    { voz: 'Las dos buenas siguen la misma idea: *la torre vigila su peón mientras tu rey trabaja. El cambio quitaba del tablero a la única pieza que podía frenarlo.', senala: [['f1-f4 g', 'f4 o Frenado']], cam: 'medio' }] },
  { truco: 'CAMBIO 3 · EL ERROR', titulo: 'Una torre… y la dama', fijate: 'Después del cambio, mira si te dan jaque.', tono: 'r', ...C, golpes: [
    { voz: 'Tercer cambio. Vas ganando claramente: *tienes una dama, y él solo una torre a cambio.', senala: [['d6 g Tu ventaja']], cam: 'medio' },
    { voz: 'Parece buena idea cambiar |las torres en c8. Es un error, porque |la otra torre recupera, y es jaque.', an: ['Rxc8 ?', 'Rxc8+ !'], senala: [['c8-g8 r', 'g8 r Sin salida']], cam: 'cerca' },
    { voz: 'Tu rey no tiene salida, y tienes que |tapar con la dama. |Su torre se la come, y |tu rey recupera.', an: ['Qf8', 'Rxf8+', 'Kxf8'], cam: 'medio' },
    { voz: 'Has cambiado una torre y la dama por dos torres. De ir ganando con mucha ventaja, *pasas a tener solo un peón de más.', senala: [['f8 r', 'd2 o', 'f6 o']], cam: 'medio' },
    { voz: 'Sigues un poco mejor, pero la partida estaba ganada, y ahora hay que ganarla otra vez.', cam: 'general' }] },
  { truco: 'CAMBIO 3 · LA PISTA', titulo: 'Tu torre era la puerta', fijate: 'Al cambiar, tu pieza deja su sitio. ¿Qué abre?', ...C, golpes: [
    { voz: 'Volvemos atrás. Su última jugada fue *llevar la segunda torre a c1. Así *la primera quedó defendida.', senala: [['a1-c1 o', 'c1 o Acaba de llegar'], ['c1-c8 r', 'c8 r']] },
    { voz: 'Y *tu torre de f8 era la que cerraba la última fila. *Tus tres peones le quitan al rey las demás salidas.', senala: [['f8 a Cierra el paso'], ['f7 o', 'g7 o', 'h7 o']], cam: 'cerca' },
    { voz: 'Si esa torre se va a comer, la puerta se queda abierta. Eso es lo que hay que mirar antes de cambiar.', mira: ['f8', 'g8', 'c8', 'c1'], cam: 'medio' }] },
  { truco: 'CAMBIO 3 · LA BUENA', titulo: 'Primero la ventana', fijate: 'Primero el aire para el rey. Después, el cambio.', tono: 'v', ...C, golpes: [
    { voz: 'Lo bueno era |peón a h6. *Tu rey ya tiene una ventana en h7, y *la torre de f8 sigue en su sitio.', an: ['h6 !'], senala: [['g8-h7 g', 'h7 g Ventana'], ['f8 a']] },
    { voz: 'Si él |mueve el caballo, ahora sí puedes |cambiar las torres. |Te da el mismo jaque, y |tu rey sale a h7.', an: ['Nf3', 'Rxc8 !', 'Rxc8+', 'Kh7'] },
    { voz: 'Mismo cambio, pero *tu dama sigue en el tablero. Te quedas con dama y caballo contra torre y caballo.', senala: [['d6 g Sigue aquí']], cam: 'medio' }] },
  { truco: 'CAMBIO 3 · OTRA BUENA', titulo: 'La ventana por el otro lado', fijate: 'Una jugada con dos tareas vale por dos.', tono: 'v', ...C, golpes: [
    { voz: 'También valía |peón a g6. *Abre la casilla g7 para el rey, y además *defiende tu peón de f5.', an: ['g6 !'], senala: [['g8-g7 g', 'g7 g Ventana'], ['g6-f5 a', 'f5 a']] },
    { voz: 'El plan es el mismo. |Mueve el caballo, y |cambias las torres. |Te da el mismo jaque, y |tu rey sale a g7.', an: ['Nf3', 'Rxc8 !', 'Rxc8+', 'Kg7'] },
    { voz: 'Las dos buenas arreglan primero al rey y cambian después. Si cambias primero, el rey lo paga con la dama.', cam: 'general' }] },
  { truco: 'CÓMO USARLO', titulo: 'Tres cuentas antes de cambiar', ...A, golpes: [
    { voz: 'Cambiar piezas cuando vas ganando suele ser bueno. Pero antes, haz tres cuentas. *Qué línea se abre al irse tu pieza. *Qué rey queda mejor. *Y quién corona antes.', lista: [['Qué línea se abre', '¿Hay un jaque después?'], ['Qué rey queda mejor', 'El suyo, ¿deja de sufrir?'], ['Quién corona antes', 'Cuenta los pasos']], cam: 'general' },
    { voz: 'Y si el cambio te lo ofrece él, sospecha un poco más. Muchas veces te lo ofrece porque lo necesita.' },
    { voz: 'Resumen. *Rey rival al aire: guarda tu dama. *Antes de un final de peones, cuenta los pasos. *Y en bala, abre pronto la ventana del rey, y luego cambia tranquilo. ¡Hasta la próxima!', lista: [['Su rey al aire', 'Guarda tu dama'], ['Final de peones', 'Cuenta los pasos'], ['En bala: ventana', 'Y luego, el cambio']], cam: 'general' }] }
] };
