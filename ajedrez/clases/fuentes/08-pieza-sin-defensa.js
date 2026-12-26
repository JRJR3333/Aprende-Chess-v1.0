// Clase 8 (táctica): la pieza que se queda sin defensa. Tres posiciones, las tres con blancas.
// Cómo se escribe un guion: ../tres/guion.js. Todo comprobado con el Stockfish del repo a profundidad 18 (evaluación desde las blancas):
// A · Rb2? −4,0 (Txe1). Solo hay tres jugadas legales: Rd2 +5,6, Rb2 −3,9 y Rc2 −4,0. Con Rd2: Txe1 Rxe1 Rh7 b5 Af3 Td7, +6,6; o Ta2+ Rc3 Txf2 b5, +5,6.
// B · Dxb7? −7,0 (Txd3 Tc8+ Rg7, −10,7; y si h4?? Td1+ Rh2 Dxh4#). Ya estaba peor: a4 y g3 −2,0, Tc2 −2,1, Ae2 −2,2. Tras Ae2 Dxe5 g3, −2,2. Tras g3 Dxe5 Rg2, −2,3.
// C · De3? −1,8 (Cg4; Axe7 Cxe3 Axd8 Cxd1 Txd1 Txd8, −1,8). Da4 +0,2 (Cg4 Axe7 Dxe7 Td2 a6 Cd5, +0,3); Dc4 −0,6.
//     Una jugada antes, Ac4 +0,9 y c5 Dd3 +1,1 (Cg4? Axe7 Dxe7 Dxd6, +2,8).
const A = { desde: '7k/1p4p1/2b2p1p/8/1PPR4/6P1/5P1P/r1K1R3 w - - 1 26', ult: 'a8a1' };
const B = { desde: '3r2k1/pp3p1p/1b2p1p1/4P1q1/1PR5/P2B1Q1P/5PP1/6K1 w - - 3 25', ult: 'h4g5' };
const C = { desde: 'r1bq1rk1/pp2bppp/3p1n2/2p3B1/3QP3/2NB4/PPP2PPP/2KR3R w - c6 0 10', ult: 'c7c5' };
const C9 = { desde: 'r1bq1rk1/ppp1bppp/3p1n2/6B1/3QP3/2N5/PPP2PPP/2KR1B1R w - - 6 9', ult: 'e8g8' };
module.exports = { formato: 3, n: 8, tema: 'Táctica', titulo: 'Clase 8 · Táctica', nombre: 'La pieza que se queda sin defensa', yo: 0, escenas: [
  { truco: 'DE QUÉ VA', titulo: 'Una pieza sola', fijate: 'Antes de soltar la jugada: ¿qué pieza se queda sola?', tono: 'r', ...A, golpes: [
    { voz: 'Aquí vas ganando, y con una sola jugada puedes perder *esta torre. Te explico por qué.', senala: [['e1 r Se queda sola']], cam: 'medio' },
    { voz: 'Es uno de los fallos más comunes que hay: mueves, y una pieza tuya se queda sin defensa.', cam: 'general' },
    { voz: 'Vamos a ver tres posiciones. En cada una te cuento *por qué la jugada natural está mal, *qué pista había, y *cuál era la buena, con su idea.', lista: [['Por qué está mal', 'Lo que contesta él'], ['La pista', 'Lo que se podía ver'], ['La buena', 'Y la idea que sigue']], cam: 'general' }] },
  { truco: 'POSICIÓN 1 · EL ERROR', titulo: 'Atacas una y pierdes otra', fijate: 'Atacar su torre no sirve si él se come la tuya.', tono: 'r', ...A, golpes: [
    { voz: 'Primera posición, con blancas. Tienes dos torres contra una torre y un alfil. Vas ganando claramente.', cam: 'general' },
    { voz: 'Él te acaba de dar jaque *con la torre. Lo tentador es |rey a b2, para salir del jaque y atacarla.', an: ['Kb2 ??'], senala: [['a1-c1 r'], ['b2-a1 o']] },
    { voz: 'Es un error grave. Ahora le toca a él, y |su torre se come la tuya, gratis.', an: ['Rxe1'], senala: [['e1 r Torre perdida']], cam: 'cerca' },
    { voz: 'Tu rey está lejos y no puede recuperarla. Te quedas con una torre, contra una torre y un alfil. De ganar claramente, a estar perdido.', cam: 'medio' }] },
  { truco: 'POSICIÓN 1 · LA PISTA', titulo: 'Mira detrás de tu rey', fijate: 'Si te dan jaque, mira qué hay detrás de tu rey.', ...A, golpes: [
    { voz: 'Volvemos atrás. El jaque viene por la primera fila. *Sigue esa línea: primero está tu rey, y *justo detrás está tu torre.', senala: [['a1-c1 r', 'c1 o'], ['c1-e1 r', 'e1 r Está detrás']], cam: 'medio' },
    { voz: 'Cuando el rey se aparta, el camino queda libre. Por eso este jaque es tan peligroso: ataca dos piezas en la misma línea.', cam: 'cerca' },
    { voz: 'El rey tenía tres casillas: *la b2, *la c2 y *la d2. Y desde una sola de ellas defiende la torre.', senala: [['b2 r'], ['c2 r'], ['d2 g', 'd2-e1 a']], cam: 'cerca' }] },
  { truco: 'POSICIÓN 1 · LA BUENA', titulo: 'El rey, junto a la torre', fijate: 'Sal del jaque hacia la pieza que está en peligro.', tono: 'v', ...A, golpes: [
    { voz: 'La única buena era |rey a d2. El rey sale del jaque, y a la vez *defiende la torre.', an: ['Kd2 !'], senala: [['d2-e1 a', 'e1 a Defendida']] },
    { voz: 'Además, ahora *tu torre ataca la suya. La que tiene que preocuparse es la de él.', senala: [['e1-a1 g', 'a1 g']], cam: 'medio' },
    { voz: 'Si |cambia las torres, |tu rey recupera. Y te queda una torre contra un alfil.', an: ['Rxe1', 'Kxe1'], cam: 'medio' },
    { voz: 'El plan es sencillo: avanzar los peones de este lado. |Él acerca el rey, y |tú empujas a b5, *atacando el alfil.', an: ['Kh7', 'b5 !'], senala: [['b5-c6 g', 'c6 g']], cam: 'medio' },
    { voz: 'Si |el alfil se va, |tu torre entra en d7, y *apunta al peón de b7. Con eso ganas la partida con calma.', an: ['Bf3', 'Rd7 !'], senala: [['d7-b7 g', 'b7 g']], cam: 'medio' }] },
  { truco: 'POSICIÓN 1 · LA BUENA', titulo: '¿Y si sigue dando jaques?', fijate: 'Compara: una defiende la torre, la otra la abandona.', tono: 'v', ...A, golpes: [
    { voz: 'Después de |rey a d2, él también puede dar |otro jaque, desde a2. Entonces |subes el rey a c3.', an: ['Kd2 !', 'Ra2+', 'Kc3 !'] },
    { voz: 'Tu rey *defiende el peón de b4, y tus dos torres siguen vivas. Él *puede comerse un peón, pero nada más.', senala: [['c3-b4 a', 'b4 a'], ['a2-f2 o']], cam: 'medio' },
    { voz: 'Compara las dos jugadas. Rey a d2 mira la torre que está en peligro. En cambio, el rey en b2 solo mira la torre enemiga.', cam: 'general' }] },
  { truco: 'POSICIÓN 2 · EL ERROR', titulo: 'Un peón que cuesta un alfil', fijate: 'Antes de comer: ¿qué defendía la pieza que mueves?', tono: 'r', ...B, golpes: [
    { voz: 'Segunda posición, otra vez con blancas. Aquí estás algo peor, porque *su dama ataca tu peón de e5. Pero hay partida.', senala: [['g5-e5 r', 'e5 r']], cam: 'medio' },
    { voz: 'Hay un peón suelto: |dama come en b7. Ganas un peón, y es un error grave.', an: ['Qxb7 ??'] },
    { voz: 'Porque |su torre se come tu alfil, y tú no puedes comerte la torre.', an: ['Rxd3'], senala: [['d3 r Alfil perdido']], cam: 'cerca' },
    { voz: 'Haz la cuenta. Has ganado un peón, que vale uno, y has perdido un alfil, que vale tres.', cam: 'medio' }] },
  { truco: 'POSICIÓN 2 · EL FINAL', titulo: 'Y después, el mate', fijate: 'Con la dama lejos, tu rey se queda sin ayuda.', tono: 'r', desde: B.desde, ult: B.ult, pre: ['Qxb7', 'Rxd3'], golpes: [
    { voz: 'Imagina que sigues con |un jaque de torre. |Su rey se aparta, y ya no tienes más jaques buenos.', an: ['Rc8+', 'Kg7'], cam: 'medio' },
    { voz: 'Si ahora |atacas su dama con el peón, él tiene |jaque de torre. |Tu rey sube, y |la dama come en h4.', an: ['h4 ??', 'Rd1+', 'Kh2', 'Qxh4#'] },
    { voz: 'Es jaque mate. *Tu dama está en b7, muy lejos de tu rey. Antes, desde f3, lo protegía.', senala: [['b7 o Muy lejos', 'h2 r']], cam: 'general' }] },
  { truco: 'POSICIÓN 2 · LA PISTA', titulo: 'Tu dama estaba trabajando', fijate: 'Si una pieza defiende algo, no la muevas sin mirar.', ...B, golpes: [
    { voz: 'Volvemos atrás. Mira la columna de su torre. *Desde d8 baja recta hasta tu alfil, sin nada en medio.', senala: [['d8-d3 r', 'd3 o Atacado']], cam: 'medio' },
    { voz: 'El alfil solo tiene un defensor: *tu dama. Es uno contra uno, y por eso aguantaba.', senala: [['f3-d3 a', 'f3 a Lo defiende']], cam: 'cerca' },
    { voz: 'Tu dama no estaba libre: tenía un trabajo. Si se va a b7, ya nadie cuida el alfil.', cam: 'medio' }] },
  { truco: 'POSICIÓN 2 · LA BUENA', titulo: 'Quita el alfil de en medio', fijate: 'Primero salva la pieza atacada. Luego, los peones.', tono: 'v', ...B, golpes: [
    { voz: 'Lo bueno era llevar el |alfil a e2. La idea es *salir de la columna de la torre, y *seguir defendido por la dama.', an: ['Be2 !'], senala: [['d8-d3 o', 'e2 g A salvo'], ['f3-e2 a']], cam: 'medio' },
    { voz: 'Él |se come el peón de e5, y tú |mueves el peón a g3. Así *tu rey tiene una casilla para escapar.', an: ['Qxe5', 'g3 !'], senala: [['g1-g2 g', 'g2 g Una salida']], cam: 'medio' },
    { voz: 'Tienes un peón menos, y te toca defender. Pero conservas todas tus piezas, y la partida sigue.', cam: 'general' }] },
  { truco: 'POSICIÓN 2 · OTRA BUENA', titulo: 'Una salida para el rey', fijate: 'La dama se queda en su sitio y sigue defendiendo.', tono: 'v', ...B, golpes: [
    { voz: 'También valía empezar por |peón a g3. La dama no se mueve, así que *el alfil sigue defendido.', an: ['g3 !'], senala: [['f3-d3 a', 'd3 a Defendido']], cam: 'medio' },
    { voz: 'Si |él se come el peón, |tu rey sube a g2. Ahí *está más seguro, porque ya no lo pillan en la primera fila.', an: ['Qxe5', 'Kg2'], senala: [['g2 g Más seguro']], cam: 'medio' },
    { voz: 'Compara. Las dos buenas cuidan el alfil y el rey. Comer en b7 se lleva la dama a por un peón, y los deja solos.', cam: 'general' }] },
  { truco: 'POSICIÓN 3 · EL ERROR', titulo: 'La dama en mala casilla', fijate: 'Mira a qué casillas puede saltar su caballo.', tono: 'r', ...C, golpes: [
    { voz: 'Tercera posición. Sale de la apertura Escocesa. *Su peón ataca tu dama, y hay que moverla.', senala: [['c5-d4 r', 'd4 r Atacada']], cam: 'medio' },
    { voz: 'Muchos juegan |dama a e3. Parece natural, porque *defiende el alfil. Pero es un error.', an: ['Qe3 ?'], senala: [['e3-g5 a', 'g5 a']] },
    { voz: 'Él contesta |caballo a g4, y hace dos cosas a la vez. *Ataca tu dama, y *deja libre el camino de su alfil hacia el tuyo.', an: ['Ng4 !'], senala: [['g4-e3 r', 'e3 r'], ['e7-g5 r', 'g5 r']], cam: 'cerca' },
    { voz: 'Si |mueves la dama a d2, |su alfil se come el tuyo. Además, *tu dama queda clavada delante de tu rey.', an: ['Qd2', 'Bxg5'], senala: [['g5-d2 r', 'd2 r Clavada', 'c1 o']], cam: 'medio' },
    { voz: 'Y si |mueves un peón, sin ver la clavada, |también pierdes la dama.', an: ['h3 ??', 'Bxd2+'], cam: 'medio' }] },
  { truco: 'POSICIÓN 3 · EL RESCATE', titulo: 'Aún puedes perder menos', fijate: 'Con dos piezas atacadas, mira si una se va comiendo.', tono: 'v', desde: C.desde, ult: C.ult, pre: ['Qe3', 'Ng4'], golpes: [
    { voz: 'Con dos piezas atacadas parece que no hay remedio. Pero sí lo hay: |tu alfil come primero, y *ahora ataca su dama.', an: ['Bxe7 !'], senala: [['e7-d8 g', 'd8 g']], cam: 'medio' },
    { voz: 'Si |él se come tu dama, |tú te comes la suya. |Su caballo se lleva una torre, |tú recuperas, y |él se come el alfil.', an: ['Nxe3', 'Bxd8', 'Nxd1', 'Rxd1', 'Rxd8'], cam: 'medio' },
    { voz: 'Al final él tiene una torre de más, y tú un caballo de más. Estás peor, pero es mucho menos que perder la dama.', cam: 'general' }] },
  { truco: 'POSICIÓN 3 · LA PISTA', titulo: 'El caballo que tapa', fijate: 'Si su caballo salta, ¿qué línea se abre detrás?', ...C, golpes: [
    { voz: 'Volvemos atrás. *Este caballo está en medio de los dos alfiles. Mientras siga ahí, tu alfil no corre peligro.', senala: [['f6 o Tapa el camino', 'e7-g5 r']], cam: 'cerca' },
    { voz: 'Pero el caballo puede saltar *a g4, y desde g4 *llega a e3. Así que e3 era una mala casilla para tu dama.', senala: [['f6-g4 r', 'g4 r'], ['g4-e3 r', 'e3 r Mala casilla']], cam: 'medio' }] },
  { truco: 'POSICIÓN 3 · LA BUENA', titulo: 'Dama a a4', fijate: 'Lleva la dama donde su caballo no la alcance.', tono: 'v', ...C, golpes: [
    { voz: 'La mejor era |dama a a4. La idea es irse *a un lado, donde el caballo no la puede atacar.', an: ['Qa4 !'], senala: [['a4 g Lejos del caballo']], cam: 'medio' },
    { voz: 'Si ahora |salta el caballo, tu dama está tranquila. Así que |cambias los alfiles, y |él recupera. No has perdido nada.', an: ['Ng4', 'Bxe7 !', 'Qxe7'], cam: 'medio' },
    { voz: 'Queda una cosa: *el caballo ataca tu peón de f2. |Torre a d2, y *defendido.', an: ['Rd2 !'], senala: [['g4-f2 r', 'f2 r'], ['d2-f2 a', 'f2 a Defendido']], cam: 'cerca' },
    { voz: 'Si |él mueve un peón, |tu caballo salta a d5, y *ataca su dama. La partida está igualada, y tienes buen juego en el centro.', an: ['a6', 'Nd5 !'], senala: [['d5-e7 g', 'e7 g']], cam: 'medio' }] },
  { truco: 'PARA LA ESCOCESA', titulo: 'Una jugada antes', fijate: 'Escocesa: deja una casilla de vuelta a tu dama.', tono: 'v', ...C9, golpes: [
    { voz: 'Y un consejo para quien juegue la Escocesa. El problema empieza una jugada antes, al poner *el alfil en d3.', senala: [['f1-d3 o', 'd3 o']], cam: 'medio' },
    { voz: 'Ahí le quitas a tu dama *su mejor casilla para volver. Es más fuerte |alfil a c4, que además *apunta a f7.', an: ['Bc4 !'], senala: [['d4-d3 a', 'd3 a La casilla libre'], ['c4-f7 g', 'f7 g']] },
    { voz: 'Si |él ataca la dama con el peón, |vuelves a d3. Y *por detrás la cuida la torre.', an: ['c5', 'Qd3 !'], senala: [['d1-d3 a', 'd3 g']], cam: 'medio' },
    { voz: 'Y si |salta el caballo, |cambias los alfiles, |él recupera, y |te comes el peón de d6. Lo mismo que antes te hacía daño, ahora te da ventaja.', an: ['Ng4', 'Bxe7 !', 'Qxe7', 'Qxd6 !'], cam: 'medio' }] },
  { truco: 'CÓMO USARLO', titulo: 'Tres miradas antes de mover', ...B, golpes: [
    { voz: 'En las tres posiciones se ve en unos segundos. No hace falta más tiempo, hace falta una costumbre. Es esta.', cam: 'general' },
    { voz: 'Antes de mover, mira *qué defiende la pieza que vas a mover. *Qué pieza tuya se queda sola. *Y qué se abre si él mueve su caballo o tu rey se aparta.', lista: [['¿Qué defiende?', 'La pieza que mueves'], ['¿Qué queda solo?', 'Cuenta defensores'], ['¿Qué se abre?', 'Mira las líneas largas']], cam: 'general' },
    { voz: 'Resumen. *Una pieza que defiende ya tiene trabajo. *Con un jaque, mira detrás de tu rey. *Y en bala, no te lleves la dama a por un peón. ¡Hasta la próxima!', lista: [['Ya tiene trabajo', 'No muevas al defensor'], ['Mira detrás del rey', 'Y sal hacia tu pieza'], ['En bala', 'Dama en casa, no a por peones']], cam: 'general' }] }
] };
