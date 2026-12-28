// Clase 10 (táctica): la jugada intermedia. Cuatro posiciones: una de medio juego, dos de apertura y una partida famosa.
// Cómo se escribe un guion: ../tres/guion.js. Todo comprobado con el Stockfish del repo a profundidad 18 (evaluación desde las blancas):
// A · Cxe7+ +6,4 (Rh8 Dxd3 Tfe8 Cd5, +6,0). Dxd3 +0,3 (Axd5 Dxd5, +0,3). b4 +0,6 (Dd8 Dxd3 Axd5 Dxd5, +0,4).
// B · Siciliana, Dragón, 6…Cg4?: Ab5+ +4,5; Ag5 +0,4; Ac1 +0,6; Dxg4?? −5,4. Tras Ab5+: Ad7 Dxg4 +6,0; Cc6 Cxc6 bxc6 Axc6+ Ad7 Axa8 Cxe3 fxe3 Dxa8, +4,2.
// C · Escocesa, 4…Ac5 5.Cxc6: Df6 +0,2, bxc6 +0,3. Tras Df6: Df3 +0,3, Dd2 0,0, Cxa7?? Dxf2#. Df3 dxc6 Cc3, +0,2.
// D · Tartakower-Capablanca, Nueva York 1924, 9.Axb8: Cd5 −2,6; Txb8 +1,3 (Da4+ Rf8 Dxb4+, +2,3). Las blancas ya estaban mal antes: 9.Cc3 −2,6, 9.Axc4 −2,8.
//     Tras Cd5: Rf2 Txb8 −2,5; Cf3? Ce3+ −6,9.
const A = { desde: 'r4rk1/1b2bppp/p2p4/qp1N4/4P3/3nB3/PP3PPP/2RQ1RK1 w - - 0 18', ult: 'e5d3' };
const B = ['e4', 'c5', 'Nf3', 'd6', 'd4', 'cxd4', 'Nxd4', 'Nf6', 'Nc3', 'g6', 'Be3', 'Ng4'];
const C = ['e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Bc5'];
const D = ['e4', 'e5', 'f4', 'exf4', 'Be2', 'd5', 'exd5', 'Nf6', 'c4', 'c6', 'd4', 'Bb4+', 'Kf1', 'cxd5', 'Bxf4', 'dxc4'];
module.exports = { formato: 3, n: 10, tema: 'Táctica', titulo: 'Clase 10 · Táctica', nombre: 'La jugada intermedia', yo: 0, escenas: [
  { truco: 'DE QUÉ VA', titulo: 'No recuperes todavía', fijate: 'Te comen una pieza: antes de recuperar, mira si hay jaque.', ...A, golpes: [
    { voz: 'Te acaban de comer una pieza, y tú puedes recuperarla. Casi todo el mundo lo hace sin pensar. Y aquí, *por hacerlo, se escapa una pieza entera.', senala: [['d3 r Te ha comido']], cam: 'medio' },
    { voz: 'Hoy vemos la jugada intermedia. Es una jugada que metes en medio de un cambio, justo antes de recuperar.', cam: 'general' },
    { voz: 'Vamos a ver *cómo se encuentra, *por qué funciona, y *cuándo la tiene tu rival. Porque él también puede hacértela.', lista: [['Cómo se encuentra', 'Una pregunta antes de comer'], ['Por qué funciona', 'Él no tiene tiempo'], ['Cuándo la tiene él', 'Y cómo no caer']], cam: 'general' }] },
  { truco: 'POSICIÓN 1 · LO NATURAL', titulo: 'Recuperar deprisa', fijate: 'Recuperar está bien, pero puede haber algo mejor.', tono: 'r', ...A, golpes: [
    { voz: 'Llevas las blancas. Su caballo acaba de comerse tu alfil en d3, y *tu dama puede recuperar.', senala: [['d1-d3 o', 'd3 o']], cam: 'medio' },
    { voz: 'Lo natural es |dama come en d3. No pierdes nada, pero él aprovecha su turno: |su alfil se come tu caballo, y |tú recuperas otra vez.', an: ['Qxd3', 'Bxd5', 'Qxd5'], cam: 'medio' },
    { voz: 'Resultado: posición igualada. Tu caballo de d5, que era tu mejor pieza, *ha desaparecido sin hacer nada.', senala: [['d5 o Sin el caballo']], cam: 'general' }] },
  { truco: 'POSICIÓN 1 · LA PISTA', titulo: 'Un alfil sin defensa', fijate: 'Pieza suya sin defensa y jaque a la vez: ahí está.', ...A, golpes: [
    { voz: 'Volvemos atrás. Olvida un momento la pieza que te han comido, y mira el resto del tablero.', cam: 'general' },
    { voz: '*Este alfil no lo defiende nadie. Su dama está *lejos, en a5, y sus torres no llegan.', senala: [['e7 r Sin defensa'], ['a5 o Lejos']], cam: 'medio' },
    { voz: 'Tu caballo *lo ataca. Y si come ahí, desde e7 *le da jaque a su rey. Esa es la pista.', senala: [['d5-e7 g'], ['e7-g8 g', 'g8 r']], cam: 'cerca' }] },
  { truco: 'POSICIÓN 1 · LA BUENA', titulo: 'Primero el jaque', fijate: 'Primero el jaque. Lo que era tuyo sigue esperando.', tono: 'v', ...A, golpes: [
    { voz: 'La buena es |caballo come en e7, con jaque. Te llevas un alfil, y él está obligado a mover el rey.', an: ['Nxe7+ !'], cam: 'cerca' },
    { voz: '|El rey se va a la esquina. Y ahora sí, |tu dama come en d3. El caballo *seguía ahí, no se podía escapar.', an: ['Kh8', 'Qxd3'], senala: [['d3 g Ahora sí']], cam: 'medio' },
    { voz: 'Haz la cuenta. Has dado un alfil, y te has llevado un alfil y un caballo. Una pieza de más.', cam: 'general' },
    { voz: 'Si |ataca tu caballo con la torre, |vuelves a d5, al centro, y *está bien defendido. Vas ganando.', an: ['Rfe8', 'Nd5 !'], senala: [['e4-d5 a', 'd3-d5 a', 'd5 g']], cam: 'medio' }] },
  { truco: 'POR QUÉ FUNCIONA', titulo: 'El jaque le quita el turno', fijate: 'Con jaque, él no puede salvar la otra pieza.', ...A, golpes: [
    { voz: 'Fíjate en el detalle. Su caballo de d3 está en peligro, y él lo sabe. *Si tuviera un turno libre, se iría de ahí, comiendo algo más.', senala: [['d3-c1 r', 'd3-b2 r']], cam: 'medio' },
    { voz: 'El jaque no le deja. Tiene que ocuparse del rey, y cuando acaba, te vuelve a tocar a ti.', cam: 'medio' },
    { voz: 'Compáralo con una amenaza más floja. |Peón a b4 ataca su dama, pero no es jaque. |La dama se va a d8, y *desde ahí defiende el alfil.', an: ['b4', 'Qd8 !'], senala: [['d8-e7 a', 'e7 a Ya defendido']], cam: 'medio' },
    { voz: 'Se acabó la oportunidad. Recuperas tu pieza, pero solo eso. Por eso el orden es siempre el mismo: primero mira los jaques.', cam: 'general' }] },
  { truco: 'POSICIÓN 2 · LA APERTURA', titulo: 'Un caballo que molesta', fijate: 'Si te atacan algo, no contestes en automático.', tono: 'r', pre: B, golpes: [
    { voz: 'También sirve cuando te atacan. Esta es una defensa Siciliana, y su caballo acaba de saltar a g4, *contra tu alfil.', senala: [['g4-e3 r', 'e3 r Atacado']], cam: 'medio' },
    { voz: 'Parece que |tu dama se lo puede comer. Pero es un error grave, porque *su alfil lo defendía desde c8. |Y pierdes la dama.', an: ['Qxg4 ??', 'Bxg4'], senala: [['c8-g4 r', 'g4 r']], cam: 'medio' }] },
  { truco: 'POSICIÓN 2 · LO TÍMIDO', titulo: 'Apartar el alfil', fijate: 'Antes de apartarte, busca un jaque.', pre: B, golpes: [
    { voz: 'Otra opción es |alfil a g5, para apartarlo. No es mala, y la partida sigue más o menos igualada.', an: ['Bg5'], cam: 'medio' },
    { voz: 'Pero su salto a g4 era un error, y así se lo perdonas. Había una jugada que lo castigaba.', cam: 'general' }] },
  { truco: 'POSICIÓN 2 · LA BUENA', titulo: 'Jaque, y luego el caballo', fijate: 'Un jaque puede cortar la línea del defensor.', tono: 'v', pre: B, golpes: [
    { voz: 'La buena es dar jaque |con el alfil, desde b5. *Su rey sigue en el centro, y tiene que taparse.', an: ['Bb5+ !'], senala: [['b5-e8 g', 'e8 r']], cam: 'medio' },
    { voz: 'Si |se tapa con el alfil, mira esta línea. Su alfil *ya no puede volver a comer en g4 sin abrir el jaque: está clavado.', an: ['Bd7'], senala: [['b5-d7 g', 'd7 r Clavado']], cam: 'cerca' },
    { voz: 'Así que ahora |tu dama se come el caballo, gratis. Es la misma captura de antes, pero con un jaque metido justo en medio.', an: ['Qxg4 !'], cam: 'medio' }] },
  { truco: 'POSICIÓN 2 · LA BUENA', titulo: '¿Y si tapa con el caballo?', fijate: 'El mismo jaque sigue dando premios.', tono: 'v', pre: B.concat(['Bb5+']), golpes: [
    { voz: 'También puede |taparse con el caballo. Entonces |cambias los caballos, y |él recupera con el peón.', an: ['Nc6', 'Nxc6', 'bxc6'], cam: 'medio' },
    { voz: 'Ahora |tu alfil se come ese peón de c6, y vuelve a dar jaque. Ataca *al rey y *a la torre de la esquina.', an: ['Bxc6+ !'], senala: [['c6-e8 g', 'e8 r Rey'], ['c6-a8 g', 'a8 r Torre']], cam: 'cerca' },
    { voz: '|Se tapa, y |te comes la torre. |Él se lleva tu alfil de e3, |recuperas, y |su dama come en a8.', an: ['Bd7', 'Bxa8', 'Nxe3', 'fxe3', 'Qxa8'], cam: 'medio' },
    { voz: 'Has ganado una torre y un peón a cambio de una pieza menor, y su rey sigue en el centro. Ventaja clara para ti.', cam: 'general' }] },
  { truco: 'AHORA, LAS SUYAS', titulo: 'Él tampoco tiene que recuperar', fijate: 'Has comido tú: ¿y si él no recupera enseguida?', tono: 'r', pre: C, golpes: [
    { voz: 'Tu rival también tiene jugadas intermedias. Esta es la apertura Escocesa, y |cambias tu caballo en c6.', an: ['Nxc6'], cam: 'medio' },
    { voz: 'Esperas que recupere con un peón. Pero él juega |dama a f6. No es jaque, es algo parecido: *amenaza mate en f2.', an: ['Qf6 !'], senala: [['f6-f2 r', 'c5-f2 r', 'f2 r Amenaza mate']], cam: 'cerca' },
    { voz: 'Tu caballo de c6 sigue en peligro. Si |lo salvas comiendo un peón en a7, |su dama come en f2. Jaque mate.', an: ['Nxa7 ??', 'Qxf2#'], cam: 'medio' }] },
  { truco: 'AHORA, LAS SUYAS', titulo: 'Para la amenaza y suelta el caballo', fijate: 'Ya comiste tú: devolver la pieza es lo justo.', tono: 'v', pre: C.concat(['Nxc6', 'Qf6']), golpes: [
    { voz: 'La respuesta es tranquila: |dama a f3. *Tapa el camino hacia f2, y además *ofrece cambiar las damas.', an: ['Qf3 !'], senala: [['f3-f2 a', 'f2 a Defendido'], ['f3-f6 g']], cam: 'medio' },
    { voz: '|Él recupera el caballo, y |tú sacas el tuyo. Nadie ha ganado nada, y la partida está igualada.', an: ['dxc6', 'Nc3'], cam: 'medio' },
    { voz: 'No intentes quedarte con todo. Tú te habías comido un caballo, así que perder el tuyo es un cambio, no una pérdida.', cam: 'general' },
    { voz: 'Y si prefieres evitar ese lío, en vez de cambiar caballos puedes jugar alfil a e3. Es lo que vimos en la clase de la Escocesa.', cam: 'general' }] },
  { truco: 'PARTIDA FAMOSA', titulo: 'Tartakower contra Capablanca', fijate: 'Nueva York, 1924. Capablanca lleva las negras.', pre: D, golpes: [
    { voz: 'Le pasa hasta a los grandes maestros. Nueva York, 1924. Tartakower lleva las blancas, y Capablanca, que era campeón del mundo, las negras.', cam: 'general' },
    { voz: 'Las blancas ya están peor. Pero encuentran una idea. |Su alfil se come el caballo de b8. Si *la torre recupera, tienen preparado un jaque.', an: ['Bxb8'], senala: [['a8-b8 o', 'b8 o']], cam: 'medio' },
    { voz: 'La idea era esta. |Torre come, y |dama a a4, jaque. *Ataca al rey, y *también al alfil de b4, que está solo.', an: ['Rxb8', 'Qa4+'], senala: [['a4-e8 g', 'e8 r'], ['a4-b4 g', 'b4 r Alfil perdido']], cam: 'medio' }] },
  { truco: 'PARTIDA FAMOSA', titulo: 'Capablanca no recupera', fijate: 'Una sola jugada: defiende lo suyo y amenaza.', tono: 'v', pre: D.concat(['Bxb8']), golpes: [
    { voz: 'Capablanca no come. Juega |caballo a d5. Y esa jugada hace dos trabajos.', an: ['Nd5 !!'], cam: 'medio' },
    { voz: 'El primero: *defiende el alfil de b4, así que el jaque de dama ya no gana nada.', senala: [['d5-b4 a', 'b4 a Defendido']], cam: 'cerca' },
    { voz: 'El segundo: *amenaza saltar a e3, con jaque, y *atacar el rey y la dama a la vez.', senala: [['d5-e3 r', 'e3 r'], ['e3-f1 r', 'e3-d1 r']], cam: 'cerca' },
    { voz: 'Tartakower tuvo que |mover el rey a f2, para vigilar esa casilla. Y entonces, |la torre recupera el alfil, con calma.', an: ['Kf2', 'Rxb8'], cam: 'medio' },
    { voz: 'Tiene la misma pieza que antes, pero sin el jaque y sin perder su alfil. Capablanca ganó la partida.', cam: 'general' }] },
  { truco: 'CÓMO USARLO', titulo: 'Tres preguntas antes de recuperar', ...A, golpes: [
    { voz: 'En tu partida, cuando te coman algo, para dos segundos. *¿Tengo un jaque o una amenaza de mate? *Después, ¿podré recuperar igual? *¿Y qué puede hacer él en medio?', lista: [['¿Tengo un jaque?', 'O una amenaza muy fuerte'], ['¿Podré recuperar luego?', 'Que su pieza no se escape'], ['¿Y él?', 'También puede no recuperar']], cam: 'general' },
    { voz: 'Si la segunda respuesta es no, recupera ya, sin complicarte. Una jugada intermedia que le deja escapar te cuesta una pieza.', cam: 'general' },
    { voz: 'Resumen. *Recuperar puede esperar, si hay jaque. *Cuando comas tú, no des por hecho que él recupera. *Y en rápidas, mira solo los jaques: se tarda un momento. ¡Hasta la próxima!', lista: [['Recuperar puede esperar', 'Si tienes un jaque bueno'], ['No lo des por hecho', 'Él también tiene intermedias'], ['En rápidas', 'Mira solo los jaques']], cam: 'general' }] }
] };
