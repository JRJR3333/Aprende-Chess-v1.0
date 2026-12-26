// Clase 5 (táctica): la última jugada del rival amenazaba mate. Tres posiciones.
// Cómo se escribe un guion: ../tres/guion.js. Todo comprobado con el Stockfish del repo a profundidad 18 (evaluación desde las blancas):
// A · Ab5?? Dxg2 mate. Buenas: Tfe1+ +9,8 (Ae7 Ce4 +10,1; luego Axe4 Dxe4 +10,1), Ag3 +6,4 (Ae7 Tfe1 +6,2). Con el turno, tras Ab5 había Dxd7 mate.
// B · g3? −1,8 (hxg3 Dxf2+ Rh1 Dxg3 −3,9; Te2 −2,0). Buenas: Ad5 +1,4 (Tc7 Txe5 +1,3; si dxe5 Dxb6 +6,7), Td3 +1,2. Después: Tg1?? Dh4+ y Tf2 mate; la mejor, Tf1 −3,7.
// C · Txa7?? Te1 mate. La mejor, h3 −5,8 (Te1+ Rh2 −5,5).
const A = { desde: 'r3kb1r/pbBn1ppp/1p6/6q1/3Q4/2NB4/PPP2PPP/R4RK1 w kq - 1 13', ult: 'e7g5' };
const B = { desde: '5r1k/1r2b1p1/1q1pQ2p/p3p3/PpB2p2/1P6/2P2PPP/3RR1K1 w - - 2 30', ult: 'b8b7' };
const B2 = { desde: '5r1k/1r2b1p1/3pQ2p/p3p3/PpB5/1P4q1/2P5/3RR2K w - - 0 33', ult: 'f2g3' };
const C = { desde: '6k1/pp3pp1/7p/8/8/1Pb5/R1P1rPPP/6K1 w - - 0 20', ult: 'e8e2' };
module.exports = { formato: 3, n: 5, tema: 'Táctica', titulo: 'Clase 5 · Táctica', nombre: 'El mate que no se ve venir', yo: 0, escenas: [
  { truco: 'DE QUÉ VA', titulo: 'Tres posiciones, tres mates', fijate: 'Antes de mover: ¿qué amenaza su última jugada?', tono: 'r', ...A, golpes: [
    { voz: 'Hoy, un fallo que cuesta muchas partidas: el rival tiene un mate preparado, y tú estás mirando tu propio plan.', cam: 'general' },
    { voz: 'En esta posición llevas blancas y estás ganando con mucha ventaja. Una jugada después, *la partida se acabó.', senala: [['g1 r ¡Peligro!']], cam: 'cerca' },
    { voz: 'Vamos a ver tres posiciones. En cada una te cuento *por qué la jugada natural está mal, *qué pista había en el tablero, y *cuáles eran las jugadas buenas.', lista: [['Por qué está mal', 'Con el castigo'], ['La pista', 'Lo que se podía ver'], ['Las buenas', 'Y la idea de cada una']], cam: 'general' }] },
  { truco: 'POSICIÓN 1 · EL ERROR', titulo: 'Ganas… y es mate', fijate: 'Tu amenaza no vale si la suya llega antes.', tono: 'r', ...A, golpes: [
    { voz: 'Primera posición. Acabas de ganar un peón, y tu rival contesta llevando *la dama a g5.', senala: [['g5 o Su última jugada']], cam: 'medio' },
    { voz: 'Lo que apetece es |alfil a b5. Es un error grave, aunque la idea se entiende.', an: ['Bb5 ??'] },
    { voz: 'Quieres *clavar el caballo, y *comerlo con la dama. Eso también sería mate, pero ahora es el turno de tu rival.', senala: [['b5-e8 o', 'd7 o'], ['d4-d7 o']], cam: 'cerca' },
    { voz: 'Y él no necesita dos jugadas. |La dama come en g2. ¡Jaque mate!', an: ['Qxg2# !!'], cam: 'cerca' },
    { voz: 'Tu rey no puede comer la dama, porque *el alfil de b7 la protege desde la otra punta del tablero.', senala: [['b7-g2 r', 'g2 r Protegida']], cam: 'medio' }] },
  { truco: 'POSICIÓN 1 · LA PISTA', titulo: 'Dos piezas miran a g2', fijate: 'Dos piezas suyas a la misma casilla: alarma.', ...A, golpes: [
    { voz: 'Volvemos atrás. La pista estaba en su última jugada. *La dama baja por esta columna hasta g2.', senala: [['g5-g2 r']] },
    { voz: 'Y *el alfil llega a la misma casilla por la diagonal larga. Son dos piezas atacando un punto que *solo defiende tu rey.', senala: [['b7-g2 r'], ['g1-g2 a', 'g2 r Solo el rey']], cam: 'cerca' },
    { voz: 'Cuando la dama y otra pieza apuntan juntas al lado de tu rey, casi siempre hay amenaza de mate. Eso se atiende antes que nada.', mira: ['g2', 'g5', 'b7', 'g1'], cam: 'medio' }] },
  { truco: 'POSICIÓN 1 · LA MEJOR', titulo: 'Jaque, y luego el caballo', fijate: 'Un jaque te da tiempo para arreglar tu problema.', tono: 'v', ...A, golpes: [
    { voz: 'La mejor era |torre a e1, con jaque. Su rey sigue en el centro, y *esa columna está abierta.', an: ['Rfe1+ !'], senala: [['e1-e8 g', 'e8 g Sin enrocar']] },
    { voz: 'El jaque le obliga a contestar, así que no le da tiempo a comer en g2. Lo normal es |tapar con el alfil.', an: ['Be7'] },
    { voz: 'Y ahora |el caballo salta a e4. Hace dos cosas a la vez: *cierra la diagonal del alfil, y *ataca la dama.', an: ['Ne4 !'], senala: [['b7-e4 r', 'e4 g Cierra el paso'], ['e4-g5 g']], cam: 'cerca' },
    { voz: 'Si su |alfil come el caballo, |tu dama lo recupera. Ya no hay mate, y además *atacas la torre de a8 y *aprietas en e7.', an: ['Bxe4', 'Qxe4'], senala: [['e4-a8 g', 'a8 g'], ['e4-e7 g', 'e7 g']], cam: 'medio' },
    { voz: 'El plan es seguir atacando al rey del centro con todas tus piezas. Estás ganando, y tu rey está tranquilo.', cam: 'general' }] },
  { truco: 'POSICIÓN 1 · OTRA BUENA', titulo: 'El alfil vuelve y tapa', fijate: 'Si ya vas ganando, la jugada segura es muy buena.', tono: 'v', ...A, golpes: [
    { voz: 'Había otra más sencilla: |alfil a g3. *El alfil se pone delante, y la dama ya no llega a g2.', an: ['Bg3 !'], senala: [['g5-g3 r', 'g3 g Tapa la columna']] },
    { voz: 'Si las negras |sacan su alfil a e7, entonces sí: |torre a e1, y *ese alfil queda clavado delante del rey.', an: ['Be7', 'Rfe1'], senala: [['e1-e7 g', 'e7 g Clavado']] },
    { voz: 'Compara. Las dos jugadas buenas paran el mate, y después atacan. Alfil a b5 también ataca, pero deja el mate en el tablero.', cam: 'general' }] },
  { truco: 'POSICIÓN 2 · EL ERROR', titulo: 'Abres la puerta a su torre', fijate: 'No abras la columna donde espera su torre.', tono: 'r', ...B, golpes: [
    { voz: 'Segunda posición. Tu dama está muy metida en su campo, y tu posición es algo mejor.', cam: 'medio' },
    { voz: 'Muchos moverían aquí |el peón a g3. Es un error, porque |su peón come, y *la columna de su torre se queda abierta.', an: ['g3 ?', 'fxg3'], senala: [['f8-f2 r', 'f2 r']] },
    { voz: 'Si tú |comes ese peón con el tuyo, entonces |su dama come en f2, con jaque.', an: ['hxg3 ?', 'Qxf2+'] },
    { voz: 'El rey no puede comerla: *la torre la protege desde f8. Tienes que |irte a la esquina, y |cae otro peón.', an: ['Kh1', 'Qxg3'], senala: [['f8-f2 r']], cam: 'medio' },
    { voz: 'En tres jugadas has pasado de estar mejor a tener al rey solo, *sin ningún peón delante.', senala: [['f2 r', 'g2 r', 'h2 r']], cam: 'cerca' }] },
  { truco: 'POSICIÓN 2 · LA PISTA', titulo: 'Su dama ya miraba a f2', fijate: 'Mira la línea entera, también detrás de los peones.', ...B, golpes: [
    { voz: 'Volvemos a antes de tu jugada. La pista son dos líneas que acaban en f2. *La dama llega por esta diagonal.', senala: [['b6-f2 r']] },
    { voz: 'Y *la torre está en la misma columna. Solo la frena *su propio peón de f4.', senala: [['f8-f4 r'], ['f4 o Hace de tapón']], cam: 'cerca' },
    { voz: 'Mientras ese peón siga ahí, tu rey está a salvo. Al jugar g3, le invitas a comer, y le quitas el tapón tú mismo.', mira: ['f4', 'g3', 'f2', 'f8'], cam: 'medio' }] },
  { truco: 'POSICIÓN 2 · LA MEJOR', titulo: 'Ataca al defensor de su dama', fijate: '¿Quién defiende su dama? Ataca a ese defensor.', tono: 'v', ...B, golpes: [
    { voz: 'La mejor era |alfil a d5. *Ataca la torre de b7, y *esa torre es la única que defiende su dama.', an: ['Bd5 !'], senala: [['d5-b7 g', 'b7 g Atacada'], ['b7-b6 r', 'b6 o']] },
    { voz: 'Si |la torre se aparta a c7, tu |torre come el peón de e5. Parece que él puede recuperar, pero no puede.', an: ['Rc7', 'Rxe5 !'] },
    { voz: 'Si |come con el peón, se abre la fila, y |tu dama se lleva la suya.', an: ['dxe5 ?', 'Qxb6 !!'], cam: 'cerca' },
    { voz: 'Así recuperas el peón que te faltaba, y los peones de tu rey *no se han movido.', senala: [['f2 a', 'g2 a', 'h2 a']], cam: 'medio' }] },
  { truco: 'POSICIÓN 2 · OTRA BUENA', titulo: 'Más piezas contra su rey', fijate: 'Para atacar, trae una pieza. No muevas tu muro.', tono: 'v', ...B, golpes: [
    { voz: 'La otra buena era |torre a d3. La idea es *llevarla a h3, delante de su rey.', an: ['Rd3 !'], senala: [['d3-h3 g', 'h3-h6 g', 'h8 g Objetivo']] },
    { voz: 'Por ejemplo, |la dama se retira a c7, y |tu torre llega a h3. *Dama y torre apuntan juntas a h6.', an: ['Qc7', 'Rh3'], senala: [['e6-h6 g', 'h3-h6 g', 'h6 g']] },
    { voz: 'Las dos buenas mejoran una pieza y dejan quieto el muro de tu rey. Peón a g3 mueve el muro, y no mejora ninguna pieza.', cam: 'general' }] },
  { truco: 'POSICIÓN 2 · EL REMATE', titulo: 'Tu torre le quita la salida', fijate: 'Mira sus jaques, y a dónde se va tu rey en cada uno.', tono: 'r', ...B2, golpes: [
    { voz: 'Tres jugadas después ya estás peor, pero la partida sigue. Parece lógico poner la |torre en g1, para atacar su dama. Es un error grave.', an: ['Rg1 ??'], senala: [['g1-g3 o']] },
    { voz: 'Él contesta |dama a h4, con jaque. Tu rey solo tiene una casilla, |g2, porque *en g1 está tu propia torre.', an: ['Qh4+', 'Kg2'], senala: [['g1 r Tapada por ti']], cam: 'cerca' },
    { voz: 'Y ahora |torre a f2. ¡Jaque mate! *La dama la protege, y el rey no tiene salida.', an: ['Rf2# !!'], senala: [['h4-f2 r', 'f2 r Protegida']], cam: 'cerca' }] },
  { truco: 'POSICIÓN 2 · LA MEJOR', titulo: 'Tapar la columna abierta', fijate: 'Contra una torre en columna abierta, opón la tuya.', tono: 'v', ...B2, golpes: [
    { voz: 'Lo mejor era poner la |torre en f1. *Se enfrenta a su torre, y así *f2 queda defendida.', an: ['Rf1 !'], senala: [['f1-f8 g'], ['f1-f2 a', 'f2 a Defendida']] },
    { voz: 'Si te da jaque |con la dama, tu rey |sale tranquilo, porque ya no hay mate. *Su torre no puede entrar en f2.', an: ['Qh4+', 'Kg2'], senala: [['f8-f2 r', 'f2 a']] },
    { voz: 'Sigues con desventaja, no te voy a engañar. Pero ahora él tiene que ganarte la partida, y con la otra se la regalabas.', cam: 'general' }] },
  { truco: 'POSICIÓN 3 · EL ERROR', titulo: 'Un peón a cambio del rey', fijate: 'Rey tras sus tres peones: cuidado con la primera fila.', tono: 'r', ...C, golpes: [
    { voz: 'Tercera posición, de las que salen con poco tiempo en el reloj. Vas perdiendo, pero la partida no ha terminado.', cam: 'medio' },
    { voz: 'Ves un peón gratis, y |tu torre come en a7. Es un error grave, porque |su torre baja a e1. ¡Jaque mate!', an: ['Rxa7 ??', 'Re1# !!'], cam: 'cerca' },
    { voz: 'Es el mate del pasillo. *Tus tres peones encierran al rey, y *ninguna pieza tuya vigila la primera fila.', senala: [['f2 r', 'g2 r', 'h2 r'], ['e1-g1 r']], cam: 'cerca' }] },
  { truco: 'POSICIÓN 3 · LA BUENA', titulo: 'Una ventana para el rey', fijate: 'Un paso del peón de h, y el pasillo se acaba.', tono: 'v', ...C, golpes: [
    { voz: 'La pista: su torre acababa de llegar a e2, *a un paso de tu primera fila. Mira siempre qué jaque da en la siguiente.', senala: [['e2-e1 r', 'e1 r ¡Mate!']] },
    { voz: 'Lo mejor era |peón a h3. Le abres *una ventana al rey en h2.', an: ['h3 !'], senala: [['g1-h2 g', 'h2 g Salida']], cam: 'cerca' },
    { voz: 'Si ahora |torre a e1 con jaque, |el rey sale a h2, y no pasa nada.', an: ['Re1+', 'Kh2'], cam: 'medio' },
    { voz: 'Esta jugada le da una salida a tu rey. La otra ganaba un peón, pero lo dejaba encerrado. Cuida primero a tu rey, y luego ve a por los peones.', cam: 'general' }] },
  { truco: 'CÓMO USARLO', titulo: 'Diez segundos que salvan puntos', ...A, golpes: [
    { voz: 'Las tres posiciones se salvan con la misma costumbre. Cada vez que él mueva, *mira qué ataca la pieza que ha movido. *Luego, busca todos sus jaques. *Y después, piensa tu jugada.', lista: [['Su última jugada', 'Qué ataca ahora esa pieza'], ['Sus jaques', 'Y a dónde va tu rey'], ['Tu plan', 'Solo después de lo otro']], cam: 'general' },
    { voz: 'No hace falta calcular mucho. En la primera posición, diez segundos mirando su dama valen la partida entera.' },
    { voz: 'Resumen. *Primero su amenaza, después tu plan. *No muevas los peones de tu rey sin mirar qué abres. *Y en bala, juega peón a h3 pronto, y olvídate del pasillo. ¡Hasta la próxima!', lista: [['Primero su amenaza', 'Aunque vayas ganando'], ['Cuida el muro del rey', 'Mira qué línea abres'], ['En bala: peón a h3', 'Adiós al mate del pasillo']], cam: 'general' }] }
] };
