// Clase 11 (aperturas), en 3D: el Gambito de Dama con blancas, a lo ancho. Cómo se escribe un guion: ../tres/guion.js.
// Cómo se llega, por qué no se regala un peón, objetivo, las respuestas comparadas, dos planes contra el centro sólido, el error típico
// (la trampa de Lasker), dos trucos, qué estudiar y qué ideas valen en otras partidas. El lado negro está en la clase 2.
// Stockfish del repo (profundidad 18, desde las blancas): 2.c4 +0,2 · 2...dxc4 3.e3 +0,3 · 3...b5? 4.a4 +1,1 · 4...c6 5.axb5 cxb5 6.Df3 +4,6 ·
// 3...Cf6 4.Axc4 e6 5.Cf3 c5 6.O-O +0,2 · 3...e5 4.Axc4 exd4 5.exd4 +0,3 · 2...e6 3.Cc3 Cf6 4.cxd5 exd5 5.Ag5 +0,2 · plan con Tab1 y b4 +0,3 ·
// 2...e6 3.Cc3 c5 4.cxd5 exd5 5.Cf3 Cc6 6.g3 +0,3 · 2...c6 3.Cf3 Cf6 4.Cc3 dxc4 5.a4 Af5 6.e3 e6 7.Axc4 +0,2 ·
// 2...Cf6? 3.cxd5 Cxd5 4.Cf3 +0,8 · 4...e6 5.e4 Cf6 6.Cc3 +1,0 · 2...e5 3.dxe5 d4 4.Cf3 +0,8 · 4...Cc6 5.g3 +0,7
// Lasker: 4.e3? Ab4+ 5.Ad2 dxe3 6.fxe3 -0,1 · 6.Axb4?? exf2+ -6,5 · 7.Re2 fxg1=C+ 8.Txg1 Ag4+ -9,6
// Truco 1: 8...b6? 9.Axf6 Axf6 10.Dh5 g6 11.Dxd5 +1,5 · Truco 2: 4...Af5 5.cxd5 cxd5 6.Db3 +0,6 (6...Ac8) · 6...e6 7.Dxb7 +1,5
const G = ['d4', 'd5', 'c4'], A = G.concat(['dxc4', 'e3']), R = G.concat(['e6', 'Nc3', 'Nf6']), C = R.concat(['cxd5', 'exd5', 'Bg5', 'Be7', 'e3', 'O-O', 'Bd3']),
  E = G.concat(['c6', 'Nf3', 'Nf6', 'Nc3']), B = G.concat(['e5', 'dxe5', 'd4']);
module.exports = { formato: 3, n: 11, tema: 'Aperturas', titulo: 'Clase 11 · Aperturas', nombre: 'El Gambito de Dama con blancas', yo: 0, escenas: [
  { truco: 'CÓMO SE LLEGA', titulo: 'El Gambito de Dama', fijate: 'Dos jugadas: peón a d4 y peón a c4.', tono: 'v', golpes: [
    { voz: 'Hoy, el gambito de dama, con blancas. Es una apertura con planes muy claros, y se juega en todos los niveles.', cam: 'general' },
    { voz: '|Peón a d4, |peón a d5. Y ahora, sin esperar más, |mueves otro peón a c4. Ya estás en el gambito de dama.', an: ['d4', 'd5', 'c4 !'], cam: 'medio' },
    { voz: 'Parece que *regalas ese peón. Vamos a ver por qué no lo regalas, qué buscas con él, y qué hacer contra cada respuesta.', senala: [['d5-c4 r', 'c4 o ¿Un regalo?']], cam: 'cerca' }] },
  { truco: 'LA IDEA', titulo: 'Un peón de lado por uno del centro', fijate: 'Cambia tu peón de c por su peón de d.', tono: 'v', pre: G, golpes: [
    { voz: 'Mira el centro. *Su peón de d5 te impide jugar *peón a e4, que es lo que más te gustaría.', senala: [['d5 r Te frena'], ['e2-e4 o', 'e4 o']], cam: 'medio' },
    { voz: 'Por eso lo atacas *desde el lado. Si consigues que ese peón se vaya, tendrás *dos peones juntos en el centro.', senala: [['c4-d5 g', 'd5 r'], ['d4 g', 'e4 g Tu objetivo']], cam: 'medio' },
    { voz: 'Y hay otra ventaja. Al mover el peón de c, *tu torre tendrá una columna para trabajar, y *tu dama sale por la diagonal.', senala: [['a1-c1 g', 'c1-c4 g'], ['d1-a4 g']], cam: 'general' }] },
  { truco: 'RESPUESTA 1', titulo: 'Se come el peón', fijate: 'Peón a e3, y el alfil recupera en c4.', tono: 'v', pre: G, golpes: [
    { voz: 'Primera respuesta: |se lo come. Es el gambito de dama aceptado. Tú juegas |peón a e3, y *tu alfil ya ataca el peón.', an: ['dxc4', 'e3 !'], senala: [['f1-c4 g', 'c4 r']], cam: 'medio' },
    { voz: 'Si él desarrolla con |caballo a f6, |tu alfil recupera. |Peón a e6, |caballo a f3, |peón a c5, y |enrocas.', an: ['Nf6', 'Bxc4', 'e6', 'Nf3', 'c5', 'O-O'], cam: 'medio' },
    { voz: 'Haz la cuenta: no te falta ningún peón. *Tu alfil está activo, *tu rey está seguro, y su peón de d5 ya no está.', senala: [['c4 g Activo'], ['g1 a Seguro']], cam: 'general' }] },
  { truco: 'EL CASTIGO', titulo: 'Si intenta guardarlo', fijate: 'Contra peón a b5, golpea con peón a a4.', tono: 'v', pre: A, golpes: [
    { voz: 'Muchos quieren quedarse con el peón, y lo defienden con |peón a b5. Contesta siempre igual: |peón a a4.', an: ['b5 ?', 'a4 !'], senala: [['a4-b5 g', 'b5 r']], cam: 'medio' },
    { voz: 'Si sujeta la cadena con |peón a c6, |cambias, y |él recupera. Parece que todo aguanta.', an: ['c6 ?', 'axb5', 'cxb5'], cam: 'medio' },
    { voz: 'Pero mira la diagonal. ¡|Dama a f3! *La torre de a8 no puede escapar, y si la tapa con el caballo, te comes el caballo.', an: ['Qf3 !'], senala: [['f3-a8 g', 'a8 r ¡Atrapada!']], cam: 'cerca' },
    { voz: 'Por eso no es un regalo. Comer el peón es correcto; intentar guardarlo sale caro.', cam: 'medio' }] },
  { truco: 'RESPUESTA 1', titulo: 'Si lo devuelve con e5', fijate: 'Peón aislado: piezas activas y a jugar rápido.', tono: '', pre: A, golpes: [
    { voz: 'Los que conocen la apertura golpean en el centro: |peón a e5. |Tú recuperas en c4, |él cambia, y |tú también.', an: ['e5', 'Bxc4', 'exd4', 'exd4'], cam: 'medio' },
    { voz: '*Tu peón de d4 se queda solo, sin peones al lado que lo defiendan. A cambio, *tus dos alfiles tienen el camino libre.', senala: [['d4 o Aislado'], ['c4-f7 g', 'c1-g5 g']], cam: 'medio' },
    { voz: 'Con una posición así, no te quedes esperando. Caballos fuera, enroque, y torre a e1. Tus piezas activas compensan ese peón.', senala: [['g1-f3 g', 'b1-c3 g']], cam: 'general' }] },
  { truco: 'RESPUESTA 2', titulo: 'La sólida: peón a e6', fijate: 'Al defender d5, encierra su alfil de c8.', tono: 'v', pre: G, golpes: [
    { voz: 'Segunda respuesta, y muy habitual: |peón a e6. Es el gambito rehusado. *Si comes en d5, él recupera con otro peón.', an: ['e6'], senala: [['e6-d5 a', 'd5 a']], cam: 'medio' },
    { voz: 'Es muy sólida, pero tiene un precio: *su alfil de c8 *se queda detrás de ese peón.', senala: [['c8 r Encerrado'], ['c8-e6 r', 'e6 o']], cam: 'cerca' },
    { voz: 'Tú sigues con |caballo a c3, que aprieta d5. |Él saca el suyo, y ahora puedes elegir.', an: ['Nc3', 'Nf6'], senala: [['c3-d5 g', 'c4-d5 g']], cam: 'medio' }] },
  { truco: 'TUS OPCIONES', titulo: 'Tres formas de seguir', fijate: 'El cambio en d5 es la más fácil de aprender.', tono: '', pre: R, golpes: [
    { voz: 'Tienes tres caminos. *Alfil a g5, y mantienes la presión: es la forma clásica.', senala: [['c1-g5 o', 'g5 o Clásica']], cam: 'medio' },
    { voz: 'O *preparar el alfil en g2, con peón a g3. Se llama Catalana, y ese alfil presiona d5 desde lejos.', senala: [['g2-g3 o', 'f1-g2 o', 'g2-d5 o']] },
    { voz: 'Y *cambiar en d5 ahora mismo. Es la más fácil de aprender, porque el plan es casi siempre el mismo. Vamos con esa.', senala: [['c4-d5 g', 'd5 g El cambio']], cam: 'medio' }] },
  { truco: 'LA COLOCACIÓN', titulo: 'Cada pieza, a su sitio', fijate: 'Alfil a g5 antes de mover el peón a e3.', tono: 'v', pre: R, golpes: [
    { voz: '|Cambias, y |él recupera. Ahora, |alfil a g5, *y clavas su caballo.', an: ['cxd5', 'exd5', 'Bg5 !'], senala: [['g5-f6 g', 'f6-d8 r']], cam: 'medio' },
    { voz: 'El orden importa: primero sale el alfil, y luego mueves el peón a e3. Al revés, te lo encerrarías tú solo.', senala: [['e2-e3 o']] },
    { voz: '|Alfil a e7, |peón a e3. |Se enroca, y |alfil a d3. *Fíjate hacia dónde mira ese alfil: a h7, junto al rey.', an: ['Be7', 'e3', 'O-O', 'Bd3 !'], senala: [['d3-h7 g', 'h7 o']], cam: 'medio' },
    { voz: '|Peón a c6, y |dama a c2. *Dama y alfil en la misma diagonal. Él tendrá que vigilar h7 toda la partida.', an: ['c6', 'Qc2 !'], senala: [['c2-h7 g', 'h7 r Vigilado']], cam: 'cerca' }] },
  { truco: 'EL PLAN', titulo: 'El ataque de minorías', fijate: 'Torre a b1, peón a b4 y peón a b5.', tono: 'v', pre: C.concat(['c6', 'Qc2']), golpes: [
    { voz: '|El otro caballo negro sale a d7, y |el tuyo a f3. |Torre a e8, y |te enrocas. |El caballo negro vuelve a f8, para cuidar h7.', an: ['Nbd7', 'Nf3', 'Re8', 'O-O', 'Nf8'], senala: [['f8-h7 a']], cam: 'medio' },
    { voz: 'Y ahora viene tu plan, que sorprende la primera vez: |la torre a b1. |Él sigue con lo suyo, y |peón a b4.', an: ['Rab1 !', 'Ng6', 'b4 !'], cam: 'medio' },
    { voz: '*Ese peón quiere llegar a b5, y después cambiarse por el de c6. Atacas con dos peones contra tres, y por eso se llama ataque de minorías.', senala: [['b4-b5 g', 'b5-c6 g']], cam: 'cerca' },
    { voz: '¿Qué ganas con eso? Cuando cambies, *le quedará un peón débil en c6, sin otro peón que lo defienda. Y ahí apuntará *tu torre por la columna c.', senala: [['c6 r Será débil'], ['f1-c1 g', 'c2-c6 g']], cam: 'medio' },
    { voz: 'No es un ataque de mate. Es un objetivo fijo, y eso es mucho mejor que mover piezas sin saber para qué.', cam: 'general' }] },
  { truco: 'OTRO PLAN', titulo: 'O por el centro: f3 y e4', fijate: 'Con el caballo en e2, puedes empujar el centro.', tono: 'v', pre: C.concat(['c6']), golpes: [
    { voz: 'Hay un segundo plan, más agresivo. En vez de caballo a f3, |caballo a e2. *Así dejas libre el peón de f.', an: ['Nge2'], senala: [['f2-f3 g', 'f3 g']], cam: 'medio' },
    { voz: 'Con peón a f3 preparas *peón a e4, y tu centro avanza. Elige uno de los dos planes, y no los mezcles.', senala: [['f3-e4 g', 'e3-e4 g', 'e4 g']], cam: 'medio' }] },
  { truco: 'RESPUESTA 3', titulo: 'Peón a e6 y peón a c5', fijate: 'Le queda un peón aislado: atácalo con piezas.', tono: 'v', pre: G.concat(['e6', 'Nc3']), golpes: [
    { voz: 'A veces, después de e6, golpea enseguida con |peón a c5. Es la defensa Tarrasch. |Cambias en d5, y |él recupera.', an: ['c5', 'cxd5', 'exd5'], cam: 'medio' },
    { voz: '|Caballo a f3, |caballo a c6, y |peón a g3. *Tu alfil irá a g2, y mirará directo a d5.', an: ['Nf3', 'Nc6', 'g3 !'], senala: [['f1-g2 g', 'g2-d5 g']], cam: 'medio' },
    { voz: 'Cuando se cambien los peones de c5 y d4, *el de d5 se quedará solo. Ahora el peón aislado lo tiene él, y tú lo atacas.', senala: [['d5 r Se queda solo', 'c3-d5 g']], cam: 'cerca' }] },
  { truco: 'RESPUESTA 4', titulo: 'La Eslava: peón a c6', fijate: 'Si come en c4, peón a a4 antes que nada.', tono: 'v', pre: G, golpes: [
    { voz: 'Otra defensa muy buena: |peón a c6, la Eslava. *Sujeta d5 igual que antes, pero *su alfil de c8 no queda encerrado.', an: ['c6'], senala: [['c6-d5 a'], ['c8-f5 o', 'c8 o Libre']], cam: 'medio' },
    { voz: '|Caballo a f3, |caballo a f6. |Sacas también el otro caballo, y ahora sí, |se come tu peón de c4.', an: ['Nf3', 'Nf6', 'Nc3', 'dxc4'], cam: 'medio' },
    { voz: 'Aquí puede guardar el peón de verdad, con peón a b5. Así que |peón a a4, *y se lo impides. |Él saca el alfil.', an: ['a4 !', 'Bf5'], senala: [['a4-b5 g', 'b5 r Prohibido']], cam: 'cerca' },
    { voz: '|Mueves el peón a e3, |él responde peón a e6, y |tu alfil recupera el peón. Luego enrocas, y preparas *peón a e4.', an: ['e3', 'e6', 'Bxc4'], senala: [['e3-e4 g', 'e4 g']], cam: 'medio' }] },
  { truco: 'RESPUESTA 5', titulo: 'Caballo a f6: un error natural', fijate: 'Quien defiende d5 con caballo, pierde el centro.', tono: 'v', pre: G, golpes: [
    { voz: 'Esta la verás mucho entre aficionados: |caballo a f6. Parece que defiende d5, pero |cambias, y |él recupera con el caballo.', an: ['Nf6 ?!', 'cxd5 !', 'Nxd5'], cam: 'medio' },
    { voz: 'Primero, |caballo a f3, para tener controlada la casilla e5. |Él mueve, y ahora sí: |peón a e4.', an: ['Nf3 !', 'e6', 'e4 !'], senala: [['e4-d5 g', 'd5 r ¡Fuera!']], cam: 'cerca' },
    { voz: '*Dos peones juntos en el centro, y él todavía tiene que mover otra vez el caballo. Es justo lo que buscabas desde la segunda jugada.', senala: [['d4 g', 'e4 g Tu centro']], cam: 'medio' }] },
  { truco: 'RESPUESTA 6', titulo: 'El contragolpe: peón a e5', fijate: 'Come en e5 y luego caballo a f3.', tono: 'v', pre: G, golpes: [
    { voz: 'Y la más agresiva: |peón a e5. Es el contragambito Albin. |Te lo comes, y |él avanza a d4.', an: ['e5', 'dxe5', 'd4'], cam: 'medio' },
    { voz: '*Ese peón molesta, porque se mete en tu campo. La respuesta tranquila es |caballo a f3, que lo ataca.', an: ['Nf3 !'], senala: [['d4 r Molesta'], ['f3-d4 g']], cam: 'medio' },
    { voz: '|Caballo a c6, y |peón a g3. El alfil irá a g2, y enrocarás. Estás mejor. Pero cuidado, porque aquí hay una trampa famosa.', an: ['Nc6', 'g3'], senala: [['f1-g2 g']], cam: 'general' }] },
  { truco: 'ERROR TÍPICO', titulo: 'La trampa de Lasker', fijate: 'Antes de comer, mira qué amenaza su peón.', tono: 'r', pre: B, golpes: [
    { voz: 'Volvemos atrás. Lo natural es atacar ese peón con |peón a e3. Pero llega |alfil a b4, con jaque.', an: ['e3 ?', 'Bb4+ !'], cam: 'medio' },
    { voz: '|Tapas con el alfil, y |su peón come en e3. *Ahora su alfil de b4 parece gratis.', an: ['Bd2', 'dxe3 !'], senala: [['d2-b4 o', 'b4 o ¿Gratis?']], cam: 'medio' },
    { voz: 'Si |te lo comes, |su peón come en f2 con jaque. No puedes comerlo con el rey, porque *perderías la dama.', an: ['Bxb4 ??', 'exf2+ !'], senala: [['d8-d1 r', 'd1 r Tu dama']], cam: 'cerca' },
    { voz: '|El rey sube a e2, y ahora lo increíble: |el peón come en g1, y no pide dama. ¡Pide un caballo, y da jaque!', an: ['Ke2', 'fxg1=N+ !!'], senala: [['g1-e2 r', 'e2 r']], cam: 'cerca' },
    { voz: 'Si |la torre se lo come, |alfil a g4 da jaque, *y detrás del rey está la dama. La pierdes.', an: ['Rxg1', 'Bg4+ !'], senala: [['g4-e2 r', 'e2-d1 r', 'd1 r Perdida']], cam: 'medio' }] },
  { truco: 'LA BUENA', titulo: 'Cómo no caer', fijate: 'Caballo a f3 primero. El peón a e3, después.', tono: 'v', pre: B.concat(['e3', 'Bb4+', 'Bd2', 'dxe3']), golpes: [
    { voz: 'Lo mejor es no jugar peón a e3 tan pronto: primero, caballo a f3. Pero si has llegado a esta posición, no te comas ese alfil.', cam: 'medio' },
    { voz: '|Come el peón con el tuyo de f. Te quedan peones feos en la columna e, pero *ya no hay ningún peón a punto de entrar en f2.', an: ['fxe3 !'], senala: [['f2 a Sin peligro']], cam: 'medio' }] },
  { truco: 'COMPARACIÓN', titulo: 'Todas, de un vistazo', pre: G, golpes: [
    { voz: 'Las comparamos. *Si come, peón a e3 y recuperas. *Contra peón a e6, el cambio y tu plan de minorías. *Contra peón a c6, caballos, y a4 si come. *Contra caballo a f6, cambias y ocupas el centro. *Y contra peón a e5, comes, y caballo a f3.', lista: [['Come en c4', 'e3 y Axc4'], ['e6', 'Cambio, Ag5 y b4'], ['c6', 'Cf3, Cc3 y a4 si come'], ['Cf6', 'Cambio, Cf3 y e4'], ['e5', 'Come y Cf3']], cam: 'general' }] },
  { truco: 'TRUCO 1', titulo: 'Un ataque, dos blancos', fijate: 'Dama a h5: ataca h7 y d5 a la vez.', tono: 'v', pre: C, golpes: [
    { voz: 'Dos trucos a tu favor. El primero, en la variante del cambio. Él quiere sacar su alfil, y juega |peón a b6. Es natural, pero falla.', an: ['b6 ?'], senala: [['c8-b7 o']], cam: 'medio' },
    { voz: 'Primero |cambias en f6, y |él recupera con el alfil. Has quitado al caballo, *que defendía h7 y d5.', an: ['Bxf6 !', 'Bxf6'], senala: [['h7 o', 'd5 o']], cam: 'medio' },
    { voz: 'Y ahora, |dama a h5. *Amenazas mate en h7, y *atacas también el peón de d5.', an: ['Qh5 !'], senala: [['h5-h7 g', 'd3-h7 g', 'h7 r ¡Mate!'], ['h5-d5 g', 'd5 r']], cam: 'cerca' },
    { voz: 'Si para el mate con |peón a g6, |la dama come en d5, y *además ataca la torre. Ganas un peón, y tu posición es mejor.', an: ['g6', 'Qxd5 !'], senala: [['d5-a8 g', 'a8 r']], cam: 'medio' }] },
  { truco: 'TRUCO 2', titulo: 'Si su alfil sale, mira b7', fijate: 'Su alfil deja c8: tu dama va a b3.', tono: 'v', pre: E, golpes: [
    { voz: 'El segundo, contra la Eslava. Si saca |el alfil a f5 demasiado pronto, *el peón de b7 pierde a su defensor.', an: ['Bf5 ?!'], senala: [['b7 r Sin defensa', 'c8 o']], cam: 'medio' },
    { voz: '|Cambias los peones, |él recupera, y |tu dama sale a b3. *Atacas b7 y d5 al mismo tiempo.', an: ['cxd5 !', 'cxd5', 'Qb3 !'], senala: [['b3-b7 g', 'b7 r', 'b3-d5 g', 'd5 r']], cam: 'cerca' },
    { voz: 'Si no se da cuenta y juega |peón a e6, |te comes el peón de b7. Lo mejor para él es volver con el alfil a c8, y eso ya es un éxito tuyo.', an: ['e6 ?', 'Qxb7 !'], senala: [['b7-a8 g', 'a8 r']], cam: 'medio' }] },
  { truco: 'ESTUDIA ESTO', titulo: 'Por dónde empezar', pre: G, golpes: [
    { voz: 'Si lo quieres jugar, apréndelo en este orden. *Uno: recuperar el peón con peón a e3, y castigar peón a b5. *Dos: la variante del cambio, con su plan. *Tres: la Eslava, con peón a a4. Y si te gusta, más adelante, la Catalana.', lista: [['Si acepta', 'e3, Axc4 y a4 contra b5'], ['El cambio', 'Ag5, e3, Ad3 y Dc2'], ['La Eslava', 'Cf3, Cc3 y a4']], cam: 'general' }] },
  { truco: 'VALE SIEMPRE', titulo: 'Úsalo en otras partidas', pre: C.concat(['c6', 'Qc2']), golpes: [
    { voz: 'Y esto te sirve en cualquier partida. *Ataca el centro con un peón de lado. *Cuando salga un alfil, mira qué peón ha dejado solo. *Y en partidas rápidas, juega siempre la misma colocación: ahorras reloj, y ya sabes tu plan. ¡Hasta la próxima!', lista: [['Desde el lado', 'Peón de c contra su centro'], ['¿Sale su alfil?', 'Mira b7 con tu dama'], ['En rápidas', 'Misma colocación, mismo plan']], cam: 'general' }] }
] };
