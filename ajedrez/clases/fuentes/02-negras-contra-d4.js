// Clase 2 (aperturas): negras contra 1.d4, el Gambito de Dama Rehusado. Rehecha en 3D y con la voz de todas el 2026-12-26 (antes era plana). Cómo se escribe un guion: ../tres/guion.js.
// Todas las líneas comprobadas con el Stockfish del repo (profundidad 18, evaluación desde las blancas):
// 2...e6 +0,2 · plan con Cbd7 +0,2 · liberación con ...Cd5 y ...e5 +0,5 · 3...b5? 4.a4 c6 5.axb5 cxb5 6.Df3 +4,4 · 6.Cxd5?? −4,6 · Londres con ...Ad6 +0,2
const Q = ['d4', 'd5', 'c4', 'e6'], L = Q.concat(['Nc3', 'Nf6', 'Bg5', 'Be7', 'e3', 'O-O', 'Nf3', 'Nbd7']);
const LIBRE = L.concat(['Rc1', 'c6', 'Bd3', 'dxc4', 'Bxc4', 'Nd5']);
module.exports = { formato: 3, n: 2, tema: 'Aperturas', titulo: 'Clase 2 · Aperturas', nombre: 'Con negras contra 1.d4: el plan sólido', yo: 1, escenas: [
  { truco: 'DE QUÉ VA', titulo: 'Un plan contra peón a d4', fijate: 'El peón de d5 es tu ancla: siempre defendido.', golpes: [
    { voz: 'Hoy, qué hacer con negras cuando el rival empieza con el peón de dama. Un solo plan, sólido, que se juega desde hace más de cien años.', cam: 'general' },
    { voz: '|Peón a d4, |peón a d5. Y |peón a c4: es el gambito de dama. *Ese peón quiere quitarte el centro.', an: ['d4', 'd5', 'c4'], senala: [['c4-d5 r', 'd5 o']], cam: 'medio' },
    { voz: 'Tú contestas |peón a e6. *Ahora d5 está bien sujeto: si él come, tú recuperas con otro peón.', an: ['e6 !'], senala: [['e6-d5 a', 'd5 a Tu ancla']], cam: 'medio' }] },
  { truco: 'EL ERROR', titulo: 'Querer guardar el peón', fijate: 'Si comes en c4, no lo defiendas con b5.', tono: 'r', pre: ['d4', 'd5', 'c4'], golpes: [
    { voz: 'Antes, el error típico. El peón de c4 parece gratis, y |te lo puedes comer. Eso no es malo. Lo malo viene ahora.', an: ['dxc4'] },
    { voz: '|Él mueve su peón a e3 para recuperarlo, y tú te empeñas en guardarlo con |peón a b5.', an: ['e3', 'b5 ?'] },
    { voz: '|Él ataca la cadena, |tú la refuerzas, |él cambia, y |tú recuperas. Hasta aquí parece que aguanta.', an: ['a4', 'c6', 'axb5', 'cxb5'] },
    { voz: 'Pero llega |dama a f3. *Toda la diagonal está abierta, y al final está tu torre, sin sitio adonde ir.', an: ['Qf3 !'], senala: [['f3-a8 r', 'a8 r ¡Atrapada!']], cam: 'cerca' },
    { voz: 'Vas a perder una pieza por guardar un peón. Por eso hoy no comemos: defendemos d5, y a desarrollar.', cam: 'general' }] },
  { truco: 'EL PLAN', titulo: 'Cuatro jugadas seguidas', fijate: 'Caballo a f6, alfil a e7, enroque y caballo a d7.', tono: 'v', pre: Q, golpes: [
    { voz: 'El plan son cuatro jugadas, casi siempre en este orden. |Él saca un caballo, y |tú sacas el tuyo a f6. *Los dos miran a d5.', an: ['Nc3', 'Nf6'], senala: [['c3-d5 r', 'f6-d5 a']] },
    { voz: '|Alfil a g5. *Clava tu caballo contra la dama. Y tú, |alfil a e7: *se acabó la clavada.', an: ['Bg5', 'Be7'], senala: [['g5-d8 r'], ['e7-f6 a']], cam: 'medio' },
    { voz: '|Él sigue desarrollando, y |te enrocas. |Sale su otro caballo, y |el tuyo va a d7, *para apoyar al primero.', an: ['e3', 'O-O', 'Nf3', 'Nbd7'], senala: [['d7-f6 a']], cam: 'medio' },
    { voz: 'Mira cómo ha quedado. Tu rey está seguro, y d5 *tiene dos defensores. La posición está casi igualada.', senala: [['e6-d5 a', 'f6-d5 a', 'g8 g Rey seguro']], cam: 'general' }] },
  { truco: 'LO MALO', titulo: 'Un alfil encerrado', fijate: 'Ten un plan para tu peor pieza desde el principio.', pre: L, golpes: [
    { voz: 'Este plan tiene un precio, y hay que saberlo. *Tu alfil de c8 está encerrado detrás de *tu propio peón de e6.', senala: [['c8 r Encerrado'], ['e6 o']], cam: 'cerca' },
    { voz: 'Si no haces nada, juegas toda la partida con una pieza menos. Así que el siguiente objetivo es sacarlo.' },
    { voz: 'Se hace en cuatro pasos: *peón a c6, *comer en c4, *caballo a d5, y *peón a e5.', lista: [['Peón a c6', 'Refuerza el centro'], ['Comer en c4', 'Cuando su alfil ya se movió'], ['Caballo a d5', 'Cambia piezas'], ['Peón a e5', 'Abre la diagonal']], cam: 'general' }] },
  { truco: 'LIBERARSE', titulo: 'Primero, esperar y comer', fijate: 'Come en c4 cuando su alfil ya haya movido.', tono: 'v', pre: L, golpes: [
    { voz: 'Vamos a verlo en el tablero. |Él pone la torre en c1, y tú, |peón a c6. *Refuerzas d5 y esperas.', an: ['Rc1', 'c6'], senala: [['c6-d5 a']] },
    { voz: '¿A qué esperas? A que él |saque el alfil. Y ahora sí, |comes en c4.', an: ['Bd3', 'dxc4 !'], cam: 'medio' },
    { voz: '|El alfil recupera, pero ha necesitado *dos jugadas para llegar a donde podía haber ido en una. Esa jugada la ganas tú.', an: ['Bxc4'], senala: [['f1-d3 o', 'd3-c4 o']], cam: 'medio' }] },
  { truco: 'LIBERARSE', titulo: 'Cambiar y abrir', fijate: 'Si estás apretado, cambiar piezas te da aire.', tono: 'v', pre: L.concat(['Rc1', 'c6', 'Bd3', 'dxc4', 'Bxc4']), golpes: [
    { voz: 'Tercer paso: |caballo a d5. *Al moverse, tu alfil de e7 ataca al suyo. Le ofreces cambios, y con menos piezas respiras mejor.', an: ['Nd5 !'], senala: [['e7-g5 g', 'd5-c3 g']] },
    { voz: '|Él cambia los alfiles, y |recuperas con la dama. |Se enroca, |cambias los caballos, y |él recupera con la torre.', an: ['Bxe7', 'Qxe7', 'O-O', 'Nxc3', 'Rxc3'] },
    { voz: 'Y el último paso, el que buscabas: ¡|peón a e5! *Atacas su centro, y *la diagonal de tu alfil ya no tiene ese peón delante.', an: ['e5 !'], senala: [['e5-d4 g', 'd4 g'], ['c8-e6 g', 'c8 g Libre']], cam: 'cerca' },
    { voz: 'Cuando el caballo de d7 se aparte, tu alfil entra en juego. Él está un poco mejor, pero tú ya no tienes ninguna pieza mala.', cam: 'general' }] },
  { truco: 'A TU FAVOR', titulo: 'La trampa del elefante', fijate: 'Clavado contra la dama: a veces se puede mover.', pre: Q.concat(['Nc3', 'Nf6', 'Bg5']), golpes: [
    { voz: 'Y ahora, una trampa que juega a tu favor. Aquí, en vez del alfil, puedes sacar primero |este caballo a d7.', an: ['Nbd7'] },
    { voz: '|Él cambia en d5, y |recuperas. Y entonces ve un peón gratis: *tu caballo de f6 parece clavado contra la dama.', an: ['cxd5', 'exd5'], senala: [['g5-d8 r', 'f6 o ¿Clavado?']], cam: 'medio' },
    { voz: 'Así que |se lo come. Es un error muy grave.', an: ['Nxd5 ??'], cam: 'cerca' }] },
  { truco: 'A TU FAVOR', titulo: 'Entregas la dama', fijate: 'Un jaque obliga más que una dama perdida.', tono: 'v', pre: Q.concat(['Nc3', 'Nf6', 'Bg5', 'Nbd7', 'cxd5', 'exd5', 'Nxd5']), golpes: [
    { voz: 'Porque el caballo sí se puede mover. ¡|Caballo come en d5! |Él se lleva tu dama, y parece un desastre.', an: ['Nxd5 !!', 'Bxd8'] },
    { voz: 'Pero ahora viene |alfil a b4, con jaque. *Su rey no tiene ninguna casilla, y solo puede tapar con la dama.', an: ['Bb4+ !'], senala: [['b4-e1 g', 'e1 r Sin salida']], cam: 'cerca' },
    { voz: '|La pone en medio, |te la comes con jaque, |el rey recupera, y |tú te comes el alfil de d8.', an: ['Qd2', 'Bxd2+', 'Kxd2', 'Kxd8'], cam: 'medio' },
    { voz: 'Las damas se han ido, y tú tienes un caballo de más por un solo peón. La partida está ganada, si juegas con calma.', cam: 'general' }] },
  { truco: 'SI NO JUEGA c4', titulo: 'Contra el sistema Londres', fijate: 'Su mejor pieza es el alfil de f4: cámbiala.', tono: 'v', pre: ['d4', 'd5'], golpes: [
    { voz: 'Muchos rivales no juegan peón a c4. Sacan |el alfil a f4: es el sistema Londres. Tus piezas van casi a los mismos sitios.', an: ['Bf4'] },
    { voz: '|Caballo a f6. |Él mueve su peón a e3, y |tú el tuyo a e6. |Saca el caballo, y aquí golpeas: |peón a c5.', an: ['Nf6', 'e3', 'e6', 'Nf3', 'c5 !'], senala: [['c5-d4 g', 'd4 g']] },
    { voz: '|Él defiende el centro, y |tú sacas el otro caballo. |Él también, y ahora |alfil a d6.', an: ['c3', 'Nc6', 'Nbd2', 'Bd6 !'] },
    { voz: 'La idea es *cambiar su alfil de f4. Es la pieza con la que suele atacar a tu rey, y sin ella el Londres pierde casi toda su fuerza.', senala: [['d6-f4 g', 'f4 g Su mejor pieza']], cam: 'medio' }] },
  { truco: 'CÓMO USARLO', titulo: 'Tu plan contra peón a d4', pre: L, golpes: [
    { voz: 'Lo bueno de este plan es que ahorra mucho reloj. En bala, contra casi todo lo que no sea peón a e4: *peón a d5, peón a e6, caballo a f6, alfil a e7 y enroque.', lista: [['En bala', 'd5, e6, Cf6, Ae7 y enroque']], cam: 'general' },
    { voz: 'Resumen. *Defiende siempre d5, y no guardes el peón de c4. *Antes de la jugada doce, ten un plan para tu alfil de c8. *Y si comen en d5 con el caballo, mira el jaque de b4. ¡Hasta la próxima!', lista: [['Defiende d5', 'Y no guardes el de c4'], ['Libera tu alfil', 'c6, comer, Cd5 y e5'], ['El elefante', 'Caballo come y jaque en b4']], cam: 'general' }] }
] };
