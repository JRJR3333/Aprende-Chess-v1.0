// Clase 7 (tus partidas): el caballo que salta al centro sin mirar. Tres partidas de Juan del jueves 24 de diciembre de 2026, las tres con blancas.
// Cómo se escribe un guion: ../tres/guion.js. Todo comprobado con el Stockfish del repo a profundidad 18 (evaluación desde las blancas):
// A · rápida, jugada 17: Cd5+? −6,1 (17…Cxd5 o, como en la partida, 17…exd5 18.Axc6 Cxc6 19.Txd5, −5,3). La mejor, Axc6 −0,5:
//     17…Rxc6 18.Ce4 Cf5 19.Cg5 Ch6, −0,4. (Ce4 directa, −1,1.)
// B · bala, jugada 10: Ce4? −7,2 (10…Cxe4 11.De3 f5, −7,0; en la partida 11.f3? Cxd2). Ya tenía un peón menos (−1,7). Buenas: Cb5 −1,6
//     (10…e5 11.Cxd6 cxd6 12.b3, −1,5) y Af3 −1,9 (10…e5 11.Ce4 Cxe4 12.Axe4, −1,9).
// C · bala, jugada 13: Cd5? +1,0 (13…Axd3 14.Cxf6+ Cxf6 15.Axd3, +1,7). Buenas: Db5+ +6,5 (13…Rf8 14.Dxb7 Te8 15.Cd5, +6,3) y
//     Dd5 +4,9 (13…O-O-O 14.Af3).
const A = { desde: 'r6r/ppk1nppp/2n1p3/1Bp5/8/2N5/PPP2PPP/3RR1K1 w - - 2 17', ult: 'd7c7' };
const B = { desde: 'r2q1rk1/pppb1ppp/2nbpn2/8/8/2NN4/PPPQBPPP/R1B2RK1 w - - 6 10', ult: 'e8g8' };
const C = { desde: 'r3k1nr/pp2b1pp/3p1q2/2p2b2/8/2NQ4/PPP1BPPP/R1B1R1K1 w kq - 2 13', ult: 'c8f5' };
module.exports = { formato: 3, n: 7, tema: 'Tus partidas', titulo: 'Clase 7 · Tus partidas', nombre: 'Mira antes de saltar: tres caballos al centro que salieron mal', yo: 0, comentada: true, general: { nombre: 'Mirar antes de saltar: tres caballos al centro que salieron mal' }, escenas: [
  { truco: 'TU FALLO DE LA SEMANA', titulo: 'Saltas sin mirar', fijate: 'Antes de saltar: ¿quién puede comer en esa casilla?', tono: 'r', ...A, golpes: [
    { voz: 'Este salto de caballo te costó una pieza entera. Y el jueves hiciste casi el mismo salto en tres partidas.', senala: [['c3-d5 r', 'd5 r']], cam: 'general' },
    { voz: 'La idea de llevar el caballo al centro es buena. Lo que falla es el momento: saltas antes de mirar qué te espera allí.', cam: 'cerca' },
    { voz: 'Vamos a ver los tres saltos. En cada uno te cuento *por qué está mal, *qué pista había, y *cuál era la jugada buena, con su idea.', lista: [['Por qué está mal', 'Lo que contesta él'], ['La pista', 'Lo que se podía ver'], ['La buena', 'Y la idea que sigue']], cam: 'general' }] },
  { truco: 'SALTO 1 · TU JUGADA', titulo: 'Un jaque que regala', fijate: 'Un jaque no vale nada si te comen la pieza gratis.', tono: 'r', ...A, golpes: [
    { voz: 'Tu partida rápida del jueves, jugada 17, con blancas. Tienes un peón menos, pero la partida sigue viva.', cam: 'medio' },
    { voz: 'Aquí jugaste |caballo a d5, con jaque. Es un error grave, porque |su peón se lo come.', an: ['Nd5+ ??', 'exd5'] },
    { voz: 'Tú seguiste |cambiando el alfil por un caballo. |Él recupera, y |tu torre se come el peón de d5.', an: ['Bxc6', 'Nxc6', 'Rxd5'], cam: 'medio' },
    { voz: 'Haz la cuenta. Has entregado un caballo, y solo has recuperado un peón. *Ese caballo suyo ya no tiene rival.', senala: [['c6 r Uno de más']], cam: 'cerca' },
    { voz: 'Pasas de estar un poco peor a estar perdido. Y no era por prisa: te quedaban más de ocho minutos.', cam: 'general' }] },
  { truco: 'SALTO 1 · LA PISTA', titulo: 'Dos contra uno', fijate: 'Cuenta: ¿cuántos comen ahí y cuántos defienden?', ...A, golpes: [
    { voz: 'Volvemos atrás. Mira solo la casilla d5, antes de saltar. *Su peón de e6 come ahí, y *su caballo de e7 también.', senala: [['e6-d5 r', 'd5 o'], ['e7-d5 r']], cam: 'cerca' },
    { voz: 'Tú solo la defiendes una vez, *con la torre de d1. Son dos contra uno.', senala: [['d1-d5 a']], cam: 'medio' },
    { voz: 'Y hay algo más importante. El primero que come es *un peón, la pieza que menos vale. Aunque tú recuperes, cambias un caballo por un peón.', senala: [['e6-d5 r', 'e6 r Vale un punto']], cam: 'medio' }] },
  { truco: 'SALTO 1 · LA BUENA', titulo: 'Primero, el cambio', fijate: 'El salto bueno: una casilla donde nadie te come.', tono: 'v', ...A, golpes: [
    { voz: 'Lo mejor era |comerte su caballo de c6 con el alfil. Es un cambio justo, y su rey pierde un defensor. Si |su rey come, se queda en medio del tablero.', an: ['Bxc6 !', 'Kxc6'] },
    { voz: 'Ahora sí, |caballo a e4. Allí *ningún peón ni ningún caballo suyo lo puede comer, y además *ataca el peón de c5.', an: ['Ne4 !'], senala: [['e4 g Casilla segura'], ['e4-c5 g', 'c5 g']], cam: 'cerca' },
    { voz: 'Si |él mueve su caballo, |tú vuelves a saltar, *atacando el peón de f7. |Él lo defiende llevando su caballo al borde del tablero.', an: ['Nf5', 'Ng5 !', 'Nh6'], senala: [['g5-f7 g', 'f7 g']], cam: 'medio' },
    { voz: 'Compara. Aquí tu caballo salta dos veces, y las dos crea una amenaza sin regalar nada. El tuyo daba un jaque, y ahí se acababa.', cam: 'general' }] },
  { truco: 'SALTO 2 · TU JUGADA', titulo: 'Caballo y dama a la vez', fijate: 'Si te come ahí, ¿qué más ataca desde esa casilla?', tono: 'r', ...B, golpes: [
    { voz: 'El segundo salto es de una bala del jueves, jugada 10. También llevas blancas, y también tienes un peón menos.', cam: 'medio' },
    { voz: 'Aquí jugaste |caballo a e4. Es un error grave, porque |su caballo se lo come, y no lo puedes recuperar.', an: ['Ne4 ??', 'Nxe4'] },
    { voz: 'Y encima, desde ahí, *su caballo ataca tu dama.', senala: [['e4-d2 r', 'd2 r Atacada']], cam: 'cerca' },
    { voz: 'Si |apartas la dama, |él defiende su caballo con el peón, y se queda con una pieza de más.', an: ['Qe3', 'f5'], cam: 'medio' },
    { voz: 'En la partida fue todavía peor. Moviste un peón, y en la jugada siguiente perdiste también la dama.', cam: 'general' }] },
  { truco: 'SALTO 2 · LA PISTA', titulo: 'Nadie lo defendía', fijate: 'Casilla con cero defensores: ahí no se salta.', ...B, golpes: [
    { voz: 'Volvemos atrás, y miramos la casilla e4. *Su caballo de f6 come ahí.', senala: [['f6-e4 r', 'e4 r']], cam: 'cerca' },
    { voz: '¿Y quién la defiende? Nadie. *Tu alfil no llega, *tu otro caballo tampoco, y *tu dama mira hacia otro lado.', senala: [['e2 o'], ['d3 o'], ['d2 o']], cam: 'medio' },
    { voz: 'Uno contra cero. En cuanto veas un cero, ese salto queda descartado, también en bala.', cam: 'general' }] },
  { truco: 'SALTO 2 · LA BUENA', titulo: 'Salta por el otro lado', fijate: 'Salta donde ataques algo y no te puedan comer.', tono: 'v', ...B, golpes: [
    { voz: 'Lo mejor era |saltar con el mismo caballo, pero a b5. *Ataca su alfil de d6, y *allí no lo puede comer nadie.', an: ['Nb5 !'], senala: [['b5-d6 g', 'd6 g'], ['b5 g Casilla segura']], cam: 'medio' },
    { voz: 'Si |él avanza un peón al centro, |te comes el alfil, y |él recupera.', an: ['e5', 'Nxd6 !', 'cxd6'] },
    { voz: 'Has cambiado un caballo por un alfil, sin perder nada. Y te quedan *tus dos alfiles, que en un tablero abierto son fuertes.', senala: [['c1 g', 'e2 g']], cam: 'medio' },
    { voz: 'El plan ahora es |peón a b3, para sacar *el alfil a b2, donde mira a todo el centro.', an: ['b3'], senala: [['c1-b2 g', 'b2-e5 g']], cam: 'medio' }] },
  { truco: 'SALTO 2 · OTRA BUENA', titulo: 'Primero, el defensor', fijate: 'Prepara el salto: antes, alguien que defienda la casilla.', tono: 'v', ...B, golpes: [
    { voz: 'Y si lo que querías era la casilla e4, primero había que prepararla. |Alfil a f3, y ahora *el alfil la defiende.', an: ['Bf3 !'], senala: [['f3-e4 a', 'e4 a Defendida']], cam: 'medio' },
    { voz: 'Si |él avanza, ahora sí |saltas a e4. Si |su caballo come, |tu alfil recupera.', an: ['e5', 'Ne4 !', 'Nxe4', 'Bxe4'] },
    { voz: 'Es tu mismo salto, una jugada más tarde, y no pierdes nada. Las dos buenas miran primero la casilla. La tuya saltaba a ciegas.', cam: 'general' }] },
  { truco: 'SALTO 3 · TU JUGADA', titulo: 'Tu dama estaba atacada', fijate: 'Antes de atacar tú, mira qué te atacan a ti.', tono: 'r', ...C, golpes: [
    { voz: 'El tercero es de otra bala del jueves, jugada 13. Es tu Escocesa, y te había salido muy bien: vas ganando claramente.', cam: 'medio' },
    { voz: 'Aquí jugaste |caballo a d5, *atacando su dama. Parece buenísima, pero es un error.', an: ['Nd5 ?'], senala: [['d5-f6 o', 'f6 o']] },
    { voz: 'Porque *la tuya también estaba atacada, y ahora le toca a él. |Su alfil se come tu dama.', an: ['Bxd3'], senala: [['f5-d3 r', 'd3 r']], cam: 'cerca' },
    { voz: 'Tú |te comes la suya con jaque, |él recupera, y |tú recuperas el alfil.', an: ['Nxf6+', 'Nxf6', 'Bxd3'], cam: 'medio' },
    { voz: 'Quedan las mismas piezas para los dos. No has perdido material, pero sí el ataque: *su rey ya no tiene una dama enfrente.', senala: [['e8 r Ya respira']], cam: 'medio' }] },
  { truco: 'SALTO 3 · LA PISTA', titulo: 'Su última jugada', fijate: '¿Qué ataca la pieza que acaba de mover?', ...C, golpes: [
    { voz: 'Volvemos atrás. La pista era su última jugada: *sacó el alfil a f5.', senala: [['c8-f5 o', 'f5 o Acaba de llegar']] },
    { voz: 'Sigue la diagonal con el dedo. *Desde f5 llega hasta tu dama, y no hay nada en medio.', senala: [['f5-d3 r', 'd3 r ¡Atacada!']], cam: 'cerca' },
    { voz: 'Con la dama atacada, casi siempre hay que moverla. Y lo mejor es moverla creando una amenaza.', cam: 'medio' }] },
  { truco: 'SALTO 3 · LA BUENA', titulo: 'La dama sale con jaque', fijate: 'Si atacan tu dama, busca una salida con jaque.', tono: 'v', ...C, golpes: [
    { voz: 'Lo mejor era |dama a b5, con jaque. *La dama escapa del alfil, y él no tiene tiempo de nada más.', an: ['Qb5+ !!'], senala: [['b5-e8 g', 'e8 r']] },
    { voz: 'Si |el rey se aparta, |tu dama se come el peón de b7, y *además ataca la torre.', an: ['Kf8', 'Qxb7 !'], senala: [['b7-a8 g', 'a8 g']], cam: 'medio' },
    { voz: '|La torre se aparta, y ahora sí: |caballo a d5. *Ataca la dama, y *también el alfil.', an: ['Re8', 'Nd5 !'], senala: [['d5-f6 g', 'f6 g'], ['d5-e7 g', 'e7 g']], cam: 'cerca' },
    { voz: 'Es tu misma jugada, dos turnos más tarde. Pero ahora tu dama está a salvo, tienes un peón de más, y *nadie puede comerse ese caballo.', senala: [['d5 g Intocable']], cam: 'medio' }] },
  { truco: 'SALTO 3 · OTRA BUENA', titulo: 'La dama, al centro', fijate: 'Salvar la dama y atacar algo: dos tareas en una.', tono: 'v', ...C, golpes: [
    { voz: 'También ganaba |dama a d5. La idea es parecida: *sale de la diagonal del alfil, y *ataca el peón de b7.', an: ['Qd5 !'], senala: [['d5 g A salvo'], ['d5-b7 g', 'b7 g']], cam: 'medio' },
    { voz: 'Si |él se enroca al otro lado para defenderlo, |sacas el alfil a f3, y *los dos apuntáis al mismo peón, delante de su rey.', an: ['O-O-O', 'Bf3 !'], senala: [['f3-b7 g', 'b7 r', 'c8 r']], cam: 'medio' },
    { voz: 'Las dos buenas salvan la dama y mantienen el ataque. La tuya atacaba, pero se olvidaba de la dama.', cam: 'general' }] },
  { truco: 'CÓMO USARLO', titulo: 'Tres miradas antes de saltar', ...A, golpes: [
    { voz: 'Llevar el caballo al centro es un buen plan. Solo tienes que mirar tres cosas antes. *Quién puede comer en esa casilla. *Quién la defiende. *Y si tienes algo atacado en otra parte.', lista: [['¿Quién come ahí?', 'Sobre todo, los peones'], ['¿Quién defiende?', 'Si no hay nadie, no saltes'], ['¿Me atacan algo?', 'Primero, tu dama']], cam: 'general' },
    { voz: 'Si alguna falla, no tires la idea. Prepárala con una jugada, y salta en la siguiente.', cam: 'medio' },
    { voz: 'Resumen. *Un jaque no salva a un caballo regalado. *Prepara la casilla antes de saltar. *Y en bala, mira siempre qué ataca su última jugada. ¡Hasta mañana!', lista: [['Jaque no es excusa', 'Mira quién se lo come'], ['Prepara la casilla', 'Y salta después'], ['En bala', '¿Qué ataca su última jugada?']], cam: 'general' }] }
] };
