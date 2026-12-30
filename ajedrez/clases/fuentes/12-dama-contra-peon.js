// Clase 12 (finales): dama contra peón a punto de coronar. Peón de centro, de torre y de alfil; el rey cerca; el peón en la sexta; y qué peón comerse.
// Cómo se escribe un guion: ../tres/guion.js. Todo comprobado con el Stockfish del repo a profundidad 18 o más (evaluación desde las blancas):
// A · Peón de dama, rey blanco en a8. Tras e8=D+ Rf2: Dd7 gana; Rb7?? d1=D, 0,0 (profundidad 24).
//     Escalera: Dd7 Re2 De6+ Rf2 Dd5 Re2 De4+ Rf2 Dd3 Re1 De3+ Rd1 (si Rf1, Dxd2 gana). Entonces Rb7 Rc2 De2 Rc1 Dc4+ Rb2 Dd3 Rc1 Dc3+ Rd1, y otra vez el rey blanco: gana.
//     Final: rey en c5, Rd4 y mate en 5 (Rc2 Dc3+ Rb1 Dxd2 Ra1 Rc3 Rb1 Db2#).
// B · Peón de torre, rey lejos: 0,0. Con la dama en b4 y el rey negro en a1, cualquier jugada de rey ahoga.
// C · Peón de alfil, rey lejos: 0,0. Db3+ Ra1, y Dxc2 ahoga.
// D · Peón de torre, rey blanco en c5: mate en 8. Dd4+ Rb1 Rc4 a1=D Dd1+ Rb2 Dd2+ Rb1 Rb3 (amenaza Dc2#), y mate en 3 como mucho.
//     Con la dama en g1 y el rey negro en b2, gana el rey blanco a tres pasos o menos del peón de a2. Con el peón de c2, solo pegado (a4, b4, c4 y las columnas d y e hasta la tercera).
// E · Peón en a3, rey lejos y mueven blancas: +6,6 (Db6+ Rc2 Dd4 a2 Da1). Si mueven negras, a2 y 0,0.
// F · Dos peones, a2 y d3: Dxa2 gana (+6,1; d2 Dc4+ Rb2 Dd3 Rc1 Dc3+ Rd1); Dxd3 Rb2, 0,0.
const CORONA = 'K7/4P3/8/8/8/8/3pk3/8 w - - 0 1';
const A = { desde: 'K3Q3/8/8/8/8/8/3p1k2/8 w - - 0 1', ult: 'e2f2' };
const ARRIBA = { desde: 'K7/8/8/8/8/4Q3/3p4/3k4 w - - 0 1', ult: 'e1d1' };
const REMATE = { desde: '8/8/8/2K5/8/4Q3/3p4/3k4 w - - 0 1', ult: 'e1d1' };
const B = { desde: '7K/8/8/8/3Q4/8/p7/1k6 w - - 0 1', ult: 'b2b1' };
const C = { desde: '7K/8/8/8/8/6Q1/2p5/1k6 w - - 0 1', ult: 'b2b1' };
const D = { desde: '8/8/8/2K5/8/8/pk6/6Q1 w - - 0 1', ult: 'b1b2' };
const E = { desde: '7K/2Q5/8/8/8/p7/1k6/8 w - - 0 1', ult: 'b3b2' };
const F = { desde: '7K/8/8/3Q4/8/3p4/p7/2k5 w - - 0 1', ult: 'b1c1' };
module.exports = { formato: 3, n: 12, tema: 'Finales', titulo: 'Clase 12 · Finales', nombre: 'Dama contra peón en séptima', yo: 0, escenas: [
  { truco: 'DE QUÉ VA', titulo: 'Tú coronas, y él casi', fijate: 'Todo depende de una cosa: en qué columna está su peón.', desde: CORONA, ult: 'd3d2', golpes: [
    { voz: 'Una carrera de peones. |Tú llegas primero y coronas dama. Pero *su peón está a un solo paso de hacer lo mismo.', an: ['e8=Q+'], senala: [['d2-d1 r', 'd2 r A un paso']], cam: 'medio' },
    { voz: 'Parece que una dama tiene que ganar siempre a un peón. Pues no siempre. A veces ganas, y a veces son tablas.', cam: 'general' },
    { voz: 'Hoy vemos *cómo se gana, *con qué peones no se puede, y *cómo elegir bien antes de llegar aquí.', lista: [['Cómo se gana', 'La escalera de la dama'], ['Los peones que salvan', 'Y por qué'], ['Elegir bien', 'Qué peón le dejas']], cam: 'general' }] },
  { truco: 'LO NATURAL', titulo: 'Traer el rey enseguida', fijate: 'Si él puede coronar, tu rey todavía no se mueve.', tono: 'r', ...A, golpes: [
    { voz: 'El rey negro se ha apartado del jaque. Sabes que tu dama sola no puede ganar, y que *tu rey está muy lejos.', senala: [['a8 o Muy lejos']], cam: 'general' },
    { voz: 'Lo natural es |empezar a traerlo ya. Pero es un error, porque |su peón corona. Dama contra dama, y son tablas.', an: ['Kb7 ??', 'd1=Q'], cam: 'medio' },
    { voz: 'La idea era correcta, y el momento no. Tu rey solo puede andar cuando el peón esté *bloqueado.', senala: [['d1 r']], cam: 'medio' }] },
  { truco: 'LA IDEA', titulo: 'Baja como una escalera', fijate: 'La dama baja en zigzag: jaque, columna, jaque.', tono: 'v', ...A, golpes: [
    { voz: 'La dama tiene que acercarse sin soltar el peón. |Primero va a d7, a su misma columna. Si corona, *te comes la dama nueva.', an: ['Qd7 !'], senala: [['d7-d2 g', 'd1 g']], cam: 'medio' },
    { voz: 'El rey negro |vuelve, porque tiene que defender su peón. Y tu dama da jaque |en la casilla e6, *un escalón más abajo.', an: ['Ke2', 'Qe6+'], senala: [['e6-e2 g']], cam: 'medio' },
    { voz: '|Él se aparta, y |tu dama baja a d5, otra vez detrás del peón. |Él vuelve, y |jaque en e4.', an: ['Kf2', 'Qd5', 'Ke2', 'Qe4+'], cam: 'medio' },
    { voz: '|Se aparta de nuevo, y |bajas a d3. Mira qué cerca estás. Ahora *atacas el peón y *vigilas la casilla e2.', an: ['Kf2', 'Qd3'], senala: [['d3-d2 g', 'd2 g'], ['d3-e2 g', 'e2 r']], cam: 'cerca' }] },
  { truco: 'LA CLAVE', titulo: 'El rey tapa su propio peón', fijate: 'Rey delante de su peón: ahora camina el tuyo.', tono: 'v', desde: 'K7/8/8/8/8/3Q4/3p1k2/8 b - - 0 1', ult: 'e4d3', golpes: [
    { voz: 'Para defender el peón, |el rey entra en e1. Ahora viene la jugada más importante de todas. |Tu dama le da jaque desde la casilla e3.', an: ['Ke1', 'Qe3+ !'], cam: 'cerca' },
    { voz: 'Si se va a f1, pierde el peón. Así que |tiene que ir a d1, *justo delante de él.', an: ['Kd1'], senala: [['d1 g ¡Tapado!']], cam: 'cerca' },
    { voz: 'El peón ya no puede coronar, porque su propio rey ocupa la casilla. Tienes una jugada libre, y |ahora sí: tu rey da un paso.', an: ['Kb7 !'], cam: 'general' },
    { voz: 'Eso es todo el truco. Cada vez que su rey se ponga delante del peón, el tuyo se acerca un paso.', cam: 'general' }] },
  { truco: 'SE REPITE', titulo: 'Otra vuelta, otro paso', fijate: 'Peón clavado: tampoco puede coronar.', tono: 'v', desde: '8/1K6/8/8/8/4Q3/3p4/3k4 b - - 0 1', ult: 'a8b7', golpes: [
    { voz: 'El rey |sale por el otro lado, a c2. Amenaza coronar, y tú contestas |con la dama en e2. *El peón queda clavado.', an: ['Kc2', 'Qe2 !'], senala: [['e2-c2 g', 'd2 g Clavado']], cam: 'cerca' },
    { voz: 'Si se mueve el peón, su rey queda en jaque. |El rey baja a la primera fila, y |tu dama le da otro jaque.', an: ['Kc1', 'Qc4+'], cam: 'medio' },
    { voz: '|Se aparta, y |tu dama ataca el peón. |El rey vuelve a defenderlo, |le das otro jaque, y |ya está otra vez delante del peón.', an: ['Kb2', 'Qd3', 'Kc1', 'Qc3+', 'Kd1'], senala: [['d1 g ¡Tapado!']], cam: 'medio' },
    { voz: 'Y |tu rey da otro paso. No tienes que memorizar la secuencia. Solo busca lo mismo: que su rey acabe delante de su peón.', an: ['Kc6'], cam: 'general' }] },
  { truco: 'EL REMATE', titulo: 'Los dos juntos', fijate: 'Con tu rey cerca, el peón cae y llega el mate.', tono: 'v', ...REMATE, golpes: [
    { voz: 'Unas vueltas después, tu rey ya está aquí. |Un paso más, a d4, y no hay defensa.', an: ['Kd4 !'], senala: [['d4-d3 g', 'd4-c3 g']], cam: 'medio' },
    { voz: 'Si |el rey sale por la izquierda, |tu dama le da jaque. |Se va hacia la esquina, y |te comes el peón.', an: ['Kc2', 'Qc3+', 'Kb1', 'Qxd2'], cam: 'medio' },
    { voz: 'Cuidado al final con no ahogarlo. |Él va a la esquina, y |tu rey se acerca, dejándole *esta casilla libre.', an: ['Ka1', 'Kc3 !'], senala: [['b1 o Libre']], cam: 'cerca' },
    { voz: '|Vuelve a b1, y |la dama entra en b2. Jaque mate.', an: ['Kb1', 'Qb2# !!'], cam: 'cerca' },
    { voz: '*Con los dos peones del centro y con los de caballo, funciona igual. La dama gana casi siempre, aunque tu rey esté lejísimos.', senala: [['b2 g', 'd2 g', 'e2 g', 'g2 g']], cam: 'arriba' }] },
  { truco: 'LA EXCEPCIÓN · 1', titulo: 'El peón de la banda', fijate: 'Peón en a o en h, y tu rey lejos: tablas.', tono: 'r', ...B, golpes: [
    { voz: 'Ahora cambia una sola cosa. El peón está en la banda, pegado al borde. Hacemos lo mismo: |jaque en b4.', an: ['Qb4+'], cam: 'medio' },
    { voz: 'El rey |se pone delante de su peón, en la esquina. Parece perfecto, justo lo que buscábamos.', an: ['Ka1 !'], senala: [['a1 o']], cam: 'cerca' },
    { voz: 'Pero mira sus casillas. Tu dama le quita *b1 y b2, y *su propio peón le tapa a2. No puede mover nada.', senala: [['b4-b1 r', 'b1 r', 'b2 r'], ['a2 r Su peón']], cam: 'cerca' },
    { voz: 'Así que si |ahora mueves tu rey, es ahogado. Tablas. Y si apartas la dama, él vuelve a salir, y no has ganado ni un paso.', an: ['Kg7 ??'], cam: 'general' }] },
  { truco: 'LA EXCEPCIÓN · 2', titulo: 'El peón de alfil', fijate: 'Peón en c o en f: el rey se mete en la esquina.', tono: 'r', ...C, golpes: [
    { voz: 'El segundo caso sorprende más. Este peón está en la columna del alfil. |Tu dama le da jaque al rey, y ataca el peón.', an: ['Qb3+'], senala: [['b3-c2 g', 'c2 o']], cam: 'medio' },
    { voz: 'Con otro peón, el rey tendría que quedarse a defenderlo. Aquí |se va a la esquina, y *te regala el peón.', an: ['Ka1 !!'], senala: [['c2 r Es un cebo']], cam: 'cerca' },
    { voz: 'Si |te lo comes, mira al rey negro. No está en jaque, y *no tiene ninguna casilla. Ahogado.', an: ['Qxc2 ??'], senala: [['a2 r', 'b1 r', 'b2 r']], cam: 'cerca' },
    { voz: 'Y si no te lo comes, sigue amenazando coronar, y tu rey nunca tiene tiempo de venir. Por eso son tablas con los peones de la banda y con los de alfil, si tu rey está lejos.', cam: 'arriba', senala: [['a2 r', 'c2 r', 'f2 r', 'h2 r']] }] },
  { truco: 'LA SALVACIÓN', titulo: 'Tu rey está cerca', fijate: 'Peón de la banda: tu rey, a tres pasos o menos.', tono: 'v', ...D, golpes: [
    { voz: 'Fíjate en que digo lejos. Si *tu rey ya está cerca, esos peones también pierden. Aquí el peón es el de la banda.', senala: [['c5 g Cerca']], cam: 'medio' },
    { voz: 'Das |jaque en d4, y |él se aparta. Y ahora la jugada bonita: |tu rey avanza a c4, y le dejas coronar.', an: ['Qd4+', 'Kb1', 'Kc4 !!'], cam: 'medio' },
    { voz: 'Si |corona, tiene una dama nueva, y está perdido igual. |Le das un jaque, |el rey sale. |Le das otro jaque, |y el rey vuelve.', an: ['a1=Q', 'Qd1+ !', 'Kb2', 'Qd2+', 'Kb1'], cam: 'cerca' },
    { voz: 'Ahora |tu rey se acerca un paso más. *Amenazas dar mate con la dama, protegida por tu rey. Para alargarlo, solo puede entregar su dama nueva.', an: ['Kb3 !!'], senala: [['d2-c2 g', 'c2 g ¡Mate!', 'b3-c2 a']], cam: 'cerca' },
    { voz: 'Regla práctica con el peón de la banda: si tu rey está a tres pasos o menos del peón, busca este mate. Con el de alfil tiene que estar aún más cerca, casi pegado.', cam: 'general' }] },
  { truco: 'UN PASO ANTES', titulo: 'Si el peón está más atrás', fijate: 'Peón a dos pasos y te toca: ponte delante.', tono: 'v', ...E, golpes: [
    { voz: 'Otra cosa que conviene saber. Aquí el peón está *en a3, a dos pasos de coronar, y mueves tú.', senala: [['a3 o Le faltan dos']], cam: 'medio' },
    { voz: 'Ahora sí se gana, aunque sea el de la banda. |Jaque en b6, |el rey se aparta, y |dama a d4, *mirando la esquina.', an: ['Qb6+', 'Kc2', 'Qd4 !'], senala: [['d4-a1 g', 'a1 g']], cam: 'medio' },
    { voz: 'Si |el peón avanza, |tu dama se sienta delante. Ya no corona nunca, y tu rey puede venir andando.', an: ['a2', 'Qa1 !'], senala: [['a1 g ¡Bloqueado!']], cam: 'medio' },
    { voz: 'Un solo paso del peón cambia el resultado. Por eso, en la carrera, cuenta también dónde estará él cuando tú corones.', cam: 'general' }] },
  { truco: 'ELIGE BIEN', titulo: 'Dos peones, y solo comes uno', fijate: 'No mires cuál está más cerca. Mira la columna.', tono: 'r', ...F, golpes: [
    { voz: 'Y aquí es donde esto da puntos de verdad. Tu dama ataca *dos peones, el de a2 y el de d3. Pero solo te da tiempo a comerte uno.', senala: [['d5-a2 o', 'a2 o', 'd5-d3 o', 'd3 o']], cam: 'medio' },
    { voz: 'Si |comes el del centro, |el rey va a b2, y le queda *el peón de la banda. Ya lo conoces: tablas.', an: ['Qxd3 ?', 'Kb2 !'], senala: [['a2 r Tablas']], cam: 'cerca' }] },
  { truco: 'ELIGE BIEN', titulo: 'Déjale el peón que pierde', fijate: 'Cómete el de la banda, y déjale el del centro.', tono: 'v', ...F, golpes: [
    { voz: 'La buena es |comerse el de a2. |El otro avanza a la séptima, y parece peligroso. Pero es un peón de centro.', an: ['Qxa2 !', 'd2'], cam: 'medio' },
    { voz: 'Y a ese lo sabes parar. |Le das jaque, |el rey se aparta, y |tu dama se acerca. |El rey vuelve, |le das otro jaque, y |acaba tapando su propio peón.', an: ['Qc4+', 'Kb2', 'Qd3', 'Kc1', 'Qc3+', 'Kd1'], senala: [['d1 g ¡Tapado!']], cam: 'cerca' },
    { voz: 'Tu rey empieza a caminar, y ganas. La misma dama, el mismo rey lejos, y medio punto de diferencia por elegir bien.', cam: 'general' }] },
  { truco: 'SI EL PEÓN ES TUYO', titulo: 'La esquina te salva', fijate: 'Si defiendes tú: peón de a, c, f o h, y a la esquina.', desde: '7K/8/8/8/8/1Q6/2p5/1k6 b - - 0 1', ult: 'g3b3', golpes: [
    { voz: 'Dale la vuelta. Un día serás tú quien tenga el peón contra la dama. Si puedes elegir, avanza el de la banda o el de alfil.', cam: 'general' },
    { voz: 'Llévalo a la séptima, con tu rey al lado. Y cuando te den jaque, |a la esquina, *sin miedo a perder el peón.', an: ['Ka1 !'], senala: [['a1 a', 'c2 o']], cam: 'cerca' },
    { voz: 'No te rindas porque el otro haya coronado antes. Mucha gente no conoce este final, y se queda en tablas.', cam: 'general' }] },
  { truco: 'CÓMO USARLO', titulo: 'Tres cosas para recordar', ...ARRIBA, golpes: [
    { voz: 'Resumen. *Primero, mira la columna. Los peones del centro y los de caballo pierden contra la dama. Los de la banda y los de alfil se salvan, si tu rey está lejos. *Segundo, baja en escalera hasta que su rey tape al peón, y entonces mueve el tuyo. *Y en rápidas, decide antes de la carrera qué peón te comes y cuál le dejas. Así llegas al final sabiendo el resultado. ¡Hasta la próxima!', lista: [['Mira la columna', 'Ganas contra b, d, e y g'], ['Baja en escalera', 'Rey tapando: camina el tuyo'], ['En rápidas', 'Elige el peón antes de correr']], cam: 'general' }] }
] };
