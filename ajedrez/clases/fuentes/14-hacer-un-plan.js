// Clase 14 (estrategia): acaba la apertura, ¿y ahora qué? Cómo hacer un plan mirando los peones. Cuatro posiciones, con blancas.
// La sección Teoría ya explica la peor pieza, las columnas abiertas y el peón aislado; aquí se elige cuál de esas ideas toca.
// Cómo se escribe un guion: ../tres/guion.js. Todo comprobado con el Stockfish del repo a profundidad 16-18 (evaluación desde las blancas):
// A · India de Rey cerrada. b4 +0,5 (g5 c5 Cg6 a4 h5 Cf2 Tf7 a5, +0,7). h3 +0,1 (g5 −0,1); luego g4?? fxg3 al paso, −2,9 (Rg2 Ch5, −2,8).
// B · Peón débil en c6. Ca4 +0,8 (la mejor; la segunda, +0,4). Ce5 0,0 (c5 dxc5 Txc5, +0,1). Ca4 Ae6 Cc5 Cd7 Cxd7 Axd7 Ce5, +1,1.
// C · Siciliana, Dragón, enroques opuestos. g4 +1,45 (la mejor). b3 +0,2 (Da5 +0,4). g4 Ad7 h4 b5 h5 +2,1 a +2,3; Ce5 Ah6 Axh6 Dxh6 b4 Cd5 +3,9;
//     Cxd5 hxg6 +6,8; fxg6 Dxh7 mate. La mejor defensa tras Cd5 es g5.
// D · Escocesa con cuatro caballos. Df3 +0,1 (la mejor, junto a Te1). Df3 Ae7 Tae1 +0,1: igualado.
const A = { pre: ['d4', 'Nf6', 'c4', 'g6', 'Nc3', 'Bg7', 'e4', 'd6', 'Nf3', 'O-O', 'Be2', 'e5', 'O-O', 'Nc6', 'd5', 'Ne7', 'Ne1', 'Nd7', 'Nd3', 'f5', 'Bd2', 'Nf6', 'f3', 'f4'] };
const B = { desde: '2rqr1k1/3b1pp1/2p2n1p/3p4/3P4/2N1PN1P/2Q2PP1/1RR3K1 w - - 0 21', ult: 'a8c8' };
const C = { pre: ['e4', 'c5', 'Nf3', 'd6', 'd4', 'cxd4', 'Nxd4', 'Nf6', 'Nc3', 'g6', 'Be3', 'Bg7', 'f3', 'O-O', 'Qd2', 'Nc6', 'O-O-O', 'a6'] };
const D = { pre: ['e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nc3', 'Bb4', 'Nxc6', 'bxc6', 'Bd3', 'd5', 'exd5', 'cxd5', 'O-O', 'O-O', 'Bg5', 'c6'] };
module.exports = { formato: 3, n: 14, tema: 'Estrategia', titulo: 'Clase 14 · Estrategia', nombre: 'Cómo hacer un plan tras la apertura', yo: 0, escenas: [
  { truco: 'DE QUÉ VA', titulo: 'Acaba la apertura. ¿Y ahora?', fijate: 'El plan lo dicen los peones, no la inspiración.', ...A, golpes: [
    { voz: 'Ya has sacado las piezas y te has enrocado. Se acaban las jugadas que te sabías, y no hay nada que comer.', cam: 'general' },
    { voz: 'Ahí muchas partidas se tuercen, porque se mueve sin saber para qué. Hoy vas a aprender a encontrar un plan en pocos segundos.', cam: 'medio' },
    { voz: 'Un plan no son diez jugadas calculadas. Es saber en qué lado del tablero juegas, y qué pieza o qué peón mueves primero.' },
    { voz: 'La pista está casi siempre en los peones. Vamos a mirar tres cosas: *si el centro está cerrado, *si hay un peón débil, y *si los reyes están en lados distintos.', lista: [['Centro cerrado', 'Juega por tu lado'], ['Un peón débil', 'Páralo y atácalo'], ['Reyes en lados distintos', 'Peones contra su rey']], cam: 'general' }] },

  { truco: 'PLAN 1 · LA PISTA', titulo: 'Tus peones son una flecha', fijate: 'Juega hacia donde apuntan tus peones.', ...A, golpes: [
    { voz: 'Primera posición. *Los peones del centro están bloqueados. Nadie puede pasar por ahí, así que se juega por los lados.', senala: [['d5 o', 'e4 o', 'e5 o', 'd6 o']], cam: 'medio' },
    { voz: 'Mira tus peones como si fueran una flecha. *Van de e4 a d5, y *señalan el lado izquierdo. Ahí tienes más sitio, y ese es tu lado.', senala: [['e4-d5 g'], ['d5-c6 g', 'c6 g Tu lado']] },
    { voz: 'Ahora los suyos. *Van de e5 a f4, y *señalan a tu rey. Él va a atacar por allí.', senala: [['e5-f4 r'], ['f4-g3 r', 'g1 r Su lado']], cam: 'medio' }] },
  { truco: 'PLAN 1 · EL ERROR', titulo: 'Jugar en el lado del rival', fijate: 'En su lado, cada peón que mueves le abre la puerta.', tono: 'r', ...A, golpes: [
    { voz: 'Lo natural es asustarse, y defender antes de tiempo con |peón a h3. |Él avanza igual.', an: ['h3 ?!', 'g5'], cam: 'medio' },
    { voz: 'Y ahora muchos quieren cerrarlo todo con |peón a g4. Es un error grave, porque |él come al paso.', an: ['g4 ??', 'fxg3 !'], cam: 'cerca' },
    { voz: 'Se ha abierto la posición justo delante de tu rey. *Su alfil ataca el peón de h3, y *tu muro ya no existe.', senala: [['c8-h3 r', 'h3 r Atacado'], ['g1 r', 'g3 r']] },
    { voz: 'Si |el rey defiende, |su caballo salta a h5, *camino de f4. Has jugado dos veces donde él es más fuerte, y le has hecho el trabajo.', an: ['Kg2', 'Nh5'], senala: [['h5-f4 r', 'f4 r']], cam: 'medio' }] },
  { truco: 'PLAN 1 · EL BUENO', titulo: 'Avanza por tu lado', fijate: 'Centro cerrado: peones adelante, pero en tu lado.', tono: 'v', ...A, golpes: [
    { voz: 'El plan bueno empieza con |peón a b4. *Quieres llegar a c5, y golpear su cadena de peones *en d6.', an: ['b4 !'], senala: [['b4-c5 g', 'c4-c5 g'], ['c5-d6 g', 'd6 g El golpe']], cam: 'medio' },
    { voz: 'Él va a lo suyo con |peón a g5, y tú también: |peón a c5. *Ya estás tocando su cadena.', an: ['g5', 'c5 !'], senala: [['c5-d6 g', 'd6 r']] },
    { voz: '|Él trae un caballo, y |tú sumas otro peón. |Él avanza a h5, y amenaza con abrir la posición en g4.', an: ['Ng6', 'a4', 'h5'], senala: [['g5-g4 r', 'g4 r']] },
    { voz: 'Ahora sí defiendes, pero con una pieza, y sin mover los peones de tu rey: |caballo a f2. *Vigila g4.', an: ['Nf2 !'], senala: [['f2-g4 a', 'g4 a Vigilada']], cam: 'cerca' },
    { voz: 'Y en cuanto puedes, vuelves a tu lado. |Él mueve la torre, y |peón a a5. *El siguiente golpe será peón a c6.', an: ['Rf7', 'a5'], senala: [['c5-c6 g', 'c6 g', 'c6-b7 g']], cam: 'medio' },
    { voz: 'Esa es la idea: ataca en tu lado, y en el suyo gasta solo lo justo para que no te dé mate.', cam: 'general' }] },

  { truco: 'PLAN 2 · LA PISTA', titulo: 'Un peón que no se defiende solo', fijate: 'Peón débil: el que ningún otro peón puede defender.', ...B, golpes: [
    { voz: 'Segunda posición. Aquí el plan no es un lado, es un punto. *Mira el peón de c6.', senala: [['c6 r Débil']], cam: 'medio' },
    { voz: '*No hay peones negros en las columnas de al lado que lo puedan defender. Solo lo defienden las piezas, y eso las ata.', senala: [['b7 o', 'c8-c6 o', 'd7-c6 o']], cam: 'cerca' },
    { voz: 'Además, *tu dama y tu torre ya están en su columna. Y fíjate en lo que quiere él: *avanzar a c5, y quitarse el problema.', senala: [['c2-c6 g'], ['c6-c5 r', 'c5 r Su deseo']], cam: 'medio' }] },
  { truco: 'PLAN 2 · EL ERROR', titulo: 'Atacar antes de frenar', fijate: 'Si el peón débil avanza y se cambia, ya no es débil.', tono: 'r', ...B, golpes: [
    { voz: 'Parece muy activo |el caballo a e5, atacando el peón. Pero llega tarde, porque |él avanza a c5.', an: ['Ne5 ?!', 'c5 !'], cam: 'medio' },
    { voz: 'Si |comes, |la torre recupera. *El peón de c6 ha desaparecido, y *su torre, que estaba atada, ahora trabaja.', an: ['dxc5', 'Rxc5'], senala: [['c6 o Ya no está'], ['c5-c3 r', 'c5 r']] },
    { voz: 'No has perdido nada, pero la partida está igualada. Tenías una ventaja para muchas jugadas, y se ha ido en dos.', cam: 'general' }] },
  { truco: 'PLAN 2 · EL BUENO', titulo: 'Primero frena, luego ataca', fijate: 'Pon una pieza delante del peón débil. Después, ve a por él.', tono: 'v', ...B, golpes: [
    { voz: 'El plan bueno tiene dos pasos. El primero es frenar el peón: |caballo a a4. *Controla c5, y *piensa instalarse ahí.', an: ['Na4 !'], senala: [['c5 g'], ['a4-c5 g']], cam: 'medio' },
    { voz: '|Él mueve el alfil, y |tu caballo llega a c5. *Ese peón ya no se mueve, y *ningún peón negro puede echar al caballo.', an: ['Be6', 'Nc5 !'], senala: [['c6 r Parado'], ['c5 g Firme']], cam: 'cerca' },
    { voz: 'Segundo paso: atacar. Si |él ofrece el cambio, |cambias sin problema, y |él recupera.', an: ['Nd7', 'Nxd7', 'Bxd7'], cam: 'medio' },
    { voz: 'Ahora es el momento de llevar |el otro caballo a e5. *El caballo, *la dama y la torre atacan el mismo peón. Las piezas negras tienen que quedarse a defenderlo.', an: ['Ne5 !'], senala: [['e5-c6 g', 'c6 r'], ['c2-c6 g', 'c1-c2 g']] },
    { voz: 'Es la misma jugada de antes, caballo a e5. La diferencia es el orden: primero lo paras, y después lo atacas.', cam: 'general' }] },

  { truco: 'PLAN 3 · LA PISTA', titulo: 'Los reyes, en lados distintos', fijate: 'Enroques opuestos: gana el que llega antes.', ...C, golpes: [
    { voz: 'Tercera posición. *Tu rey está en el lado izquierdo, y *el suyo en el derecho. Eso lo cambia todo.', senala: [['c1 a Tu rey'], ['g8 r Su rey']], cam: 'medio' },
    { voz: '*Los peones de este lado no protegen a tu rey, así que puedes lanzarlos sin miedo. Si los dos estuvierais enrocados aquí, sería muy peligroso.', senala: [['g2 g', 'h2 g', 'g2-g4 g', 'h2-h4 g']] },
    { voz: 'Y hay un gancho. *Su peón está en g6, y cuando el tuyo llegue a h5, *se abrirá la columna de tu torre.', senala: [['g6 o El gancho'], ['h5-g6 g', 'h1-h5 g']], cam: 'cerca' }] },
  { truco: 'PLAN 3 · EL ERROR', titulo: 'Un turno regalado', fijate: 'En una carrera, no muevas los peones de tu rey.', tono: 'r', ...C, golpes: [
    { voz: 'Mucha gente juega aquí |peón a b3, para estar más tranquila. Parece prudente, pero es justo lo contrario.', an: ['b3 ?!'], cam: 'medio' },
    { voz: 'Primero, *tu caballo se queda sin el peón que lo defendía. Y segundo, |su dama sale a a5, y *ya mira hacia tu rey.', an: ['Qa5'], senala: [['c3 r'], ['a5-c3 r', 'a5-a2 r']], cam: 'cerca' },
    { voz: 'Casi toda tu ventaja se ha ido en una jugada. Esto es una carrera, y te has parado a atarte los zapatos.', cam: 'general' }] },
  { truco: 'PLAN 3 · EL BUENO', titulo: 'Peones contra su rey', fijate: 'Abre una columna hacia su rey, y cambia su mejor defensor.', tono: 'v', ...C, golpes: [
    { voz: 'El plan bueno empieza ya: |peón a g4. |Él saca el alfil, y |peón a h4.', an: ['g4 !', 'Bd7', 'h4 !'], cam: 'medio' },
    { voz: '|Él corre por su lado, y |tú llegas a h5. *El gancho está mordido: cuando cambies en g6, tu torre tendrá la columna.', an: ['b5', 'h5 !'], senala: [['h5-g6 g', 'g6 r', 'h1-h5 g']] },
    { voz: '|Su caballo va al centro. Ahora quieres cambiar *el alfil que protege a su rey: |alfil a h6.', an: ['Ne5', 'Bh6 !'], senala: [['g7 r Su defensor'], ['h6-g7 g']], cam: 'cerca' },
    { voz: 'Si |él cambia, |tu dama se planta al lado del rey. |Él ataca tu caballo con el peón, y tú no lo retiras hacia atrás.', an: ['Bxh6', 'Qxh6', 'b4'], cam: 'medio' },
    { voz: '|Caballo a d5. Quieres quitar del medio *el caballo de f6, porque *es el que defiende h7.', an: ['Nd5 !'], senala: [['d5-f6 g', 'f6 r'], ['f6-h7 r', 'h6-h7 g']], cam: 'medio' },
    { voz: 'Si |él come, ya no hay quien defienda. |Comes en g6, y si |él recupera con el peón, |dama por h7. ¡Jaque mate!', an: ['Nxd5 ?', 'hxg6 !', 'fxg6 ?', 'Qxh7# !!'], senala: [['h1-h7 g', 'h7 g']], cam: 'cerca' },
    { voz: 'Él podía defenderse mejor, pero siempre quedaba peor. Columna abierta, defensor cambiado, y dama cerca: ese es el plan.', cam: 'general' }] },

  { truco: 'SI NO HAY NADA', titulo: 'Entonces, mejora una pieza', fijate: 'Sin nada que atacar: busca la pieza que menos hace.', ...D, golpes: [
    { voz: 'A veces no se cumple ninguna de las tres. Aquí el centro está abierto, los dos reyes están en el mismo lado, y la posición está igualada.', cam: 'medio' },
    { voz: 'Entonces tu plan es mejorar tus piezas. *La torre de a1 no hace nada, y *esta columna está libre.', senala: [['a1 o Sin trabajo'], ['e1-e8 g']] },
    { voz: 'Por eso es buena |dama a f3. |Él responde, y |la torre va a e1. *Ahora ya trabaja.', an: ['Qf3', 'Be7', 'Rae1'], senala: [['e1-e7 g', 'e1 g']], cam: 'medio' },
    { voz: 'No ganas nada todavía, pero todas tus piezas están listas. Cuando aparezca un punto débil, llegarás antes.', cam: 'general' }] },

  { truco: 'CUÁNDO CAMBIARLO', titulo: 'El plan también caduca', fijate: 'Si cambian los peones, vuelve a mirar el plan.', ...A, golpes: [
    { voz: 'Una cosa más. El plan vale mientras los peones sigan igual. Cada vez que se cambie uno, o que avance, *vuelve a mirar el centro.', senala: [['d5 o', 'e4 o', 'e5 o', 'd6 o']], cam: 'medio' },
    { voz: 'Y antes de cada jugada de tu plan, mira primero sus jaques, sus capturas y sus amenazas. Ningún plan vale más que una pieza.', cam: 'general' }] },
  { truco: 'CÓMO USARLO', titulo: 'Tres miradas y un plan', ...A, golpes: [
    { voz: 'Resumen. *Centro cerrado: avanza por el lado al que apuntan tus peones. *Peón débil: primero lo frenas, y luego lo atacas. *Reyes en lados distintos: peones contra su rey, y sin perder un turno.', lista: [['Centro cerrado', 'Avanza por tu lado'], ['Peón débil', 'Frena y después ataca'], ['Lados distintos', 'Peones contra su rey']], cam: 'general' },
    { voz: 'Y un consejo para las partidas rápidas. *Al acabar la apertura, gasta quince segundos en elegir el plan. *Después juega deprisa, porque ya sabes hacia dónde vas. ¡Hasta la próxima!', lista: [['En rápidas: 15 segundos', 'Al acabar la apertura'], ['Luego, deprisa', 'Ya sabes hacia dónde vas']], cam: 'general' }] }
] };
