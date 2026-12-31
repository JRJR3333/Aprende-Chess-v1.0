// Clase 13 (aperturas), en 3D: la Francesa con negras, a lo ancho. Cómo se escribe un guion: ../tres/guion.js.
// Cómo se llega, el trato (centro sólido a cambio de un alfil encerrado), el golpe c5, lo que pueden hacer las blancas (avance, cambio, Cc3 y Cd2),
// cómo librarse del alfil malo, el segundo golpe f6, dos errores típicos y una trampa, un truco, qué estudiar y qué ideas valen en otras partidas.
// Stockfish del repo (profundidad 18, desde las blancas): 1...e6 +0,3 · 2...d5: 3.Cc3 +0,4, 3.e5 +0,4, 3.exd5 +0,2, 3.Cd2 +0,2 ·
// 3.e5 c5 +0,4 (3...Cc6? 4.Cf3 +0,9) · 4.dxc5 Cc6 5.Cf3 Axc5 -0,4 · 4.c3 Cc6 5.Cf3 Db6 +0,4 · 6.a3 c4 7.Cbd2 +0,3 ·
// 6.Ae2 cxd4 7.cxd4 Cge7 +0,3: 8.Ca3 Cf5 9.Cc2 +0,3, 8.O-O? Cf5 -0,9 · 9.Cc3 Cfxd4! 10.Cxd4 Dxd4 -1,0 (9...Ccxd4 10.Ad3 0,0) ·
// 6.Ad3 cxd4 7.cxd4 Cxd4?? 8.Cxd4 Dxd4 9.Ab5+ +7,1 · 7...Ad7! 0,0 · 8.O-O Cxd4 9.Cxd4 Dxd4 -0,4 ·
// 6.Ae3? Dxb2 -1,3 · 4...Db6 5.Cf3 Ad7 6.Ae2 Ab5 7.O-O Axe2 8.Dxe2 +0,2 ·
// 5...Ad7 6.Ae2 Cge7 7.O-O Cg6 8.Te1 Ae7 9.Cbd2 O-O 10.Cf1 f6 11.exf6 Axf6 12.Ae3 +0,1 ·
// 3.exd5 exd5 4.Ad3 Ad6 5.Cf3 Ce7 6.O-O O-O 7.Te1 Cbc6 +0,1 (7...Ag4? 8.Axh7+) · 7...Cbc6 8.c3 Af5 +0,1 ·
// 3.Cc3 Cf6 4.e5 Cfd7 5.f4 c5 6.Cf3 Cc6 7.Ae3 +0,4 (4...Ce4?! 5.Cxe4 dxe4 +0,8) · 4.Ag5 Ae7 5.e5 Cfd7 6.Axe7 Dxe7 7.f4 O-O 8.Cf3 c5 +0,3 ·
// 3.Cd2 c5 4.exd5 exd5 5.Cgf3 Cc6 6.Ab5 Ad6 7.dxc5 Axc5 8.O-O Ce7 +0,3 ·
// Error 2: 5.Cf3 Ae7?! 6.Ad3 O-O? 7.h4 +2,5 · 7...c5 8.Axh7+ Rxh7 9.Cg5+ Rg8 10.Dh5 mate en 4 como mucho · 5...c5 +0,1
const F = ['e4', 'e6', 'd4', 'd5'], A = F.concat(['e5']), C = A.concat(['c5', 'c3', 'Nc6', 'Nf3']), Q = C.concat(['Qb6']), P = Q.concat(['Be2', 'cxd4', 'cxd4', 'Nge7']),
  K = F.concat(['Nc3', 'Nf6']), H = K.concat(['e5', 'Nfd7', 'Nf3']);
module.exports = { formato: 3, n: 13, tema: 'Aperturas', titulo: 'Clase 13 · Aperturas', nombre: 'La Francesa con negras', yo: 1, escenas: [
  { truco: 'CÓMO SE LLEGA', titulo: 'La Francesa, con negras', fijate: 'Peón a e6 primero, y peón a d5 después.', tono: 'v', golpes: [
    { voz: 'Hoy, la defensa francesa. Es para jugar con negras, contra el peón de rey.', cam: 'general' },
    { voz: 'Las blancas empiezan con |peón a e4. Tú respondes con el |peón a e6, un solo paso. |Él ocupa el centro con peón a d4, y ahora |golpeas con peón a d5.', an: ['e4', 'e6', 'd4', 'd5 !'], cam: 'medio' },
    { voz: '*Atacas su peón de e4. Y si se lo come, *recuperas con el peón de e6. Por eso lo moviste primero.', senala: [['d5-e4 g', 'e4 o'], ['e6-d5 a']], cam: 'cerca' }] },
  { truco: 'EL TRATO', titulo: 'Qué ganas y qué pagas', fijate: 'Centro muy firme, pero un alfil encerrado.', tono: '', pre: F, golpes: [
    { voz: 'Toda apertura es un trato. Aquí ganas *un centro muy firme, y una posición difícil de romper.', senala: [['d5 g', 'e6 g Muy firme']], cam: 'medio' },
    { voz: 'Y pagas con *este alfil. *Tu propio peón de e6 le cierra el paso. Lo llaman el alfil malo de la francesa.', senala: [['c8 r El alfil malo'], ['c8-e6 r', 'e6 o']], cam: 'cerca' },
    { voz: 'Si aprendes a golpear el centro, y a darle salida a ese alfil, ya sabes jugar la francesa. Vamos con las dos cosas.', cam: 'general' }] },
  { truco: 'SUS OPCIONES', titulo: 'Cuatro caminos para él', fijate: 'O avanza, o cambia, o defiende e4.', tono: '', pre: F, golpes: [
    { voz: 'Su peón de e4 está atacado, así que tiene que decidir. Puede *avanzar a e5, y cerrar el centro.', senala: [['e4-e5 r', 'e5 r Avance']], cam: 'medio' },
    { voz: 'Puede *cambiar los peones en d5. O puede defender, *con el caballo en c3, o *con el caballo en d2.', senala: [['e4-d5 o', 'd5 o Cambio'], ['b1-c3 o'], ['b1-d2 o']], cam: 'medio' }] },
  { truco: 'CAMINO 1', titulo: 'El avance, y el golpe c5', fijate: 'Ataca la cadena por abajo: peón a c5.', tono: 'v', pre: F, golpes: [
    { voz: 'Primer camino, el avance: |su peón llega a la casilla e5. *Sus dos peones forman una cadena. El de d4 sujeta al de e5.', an: ['e5'], senala: [['d4-e5 r', 'd4 o La base']], cam: 'medio' },
    { voz: 'Una cadena se ataca por la base. Así que, sin esperar, |peón a c5. *Este es el golpe más importante de toda la francesa.', an: ['c5 !'], senala: [['c5-d4 g', 'd4 r']], cam: 'cerca' },
    { voz: 'Si se come ese peón, mejor para ti. *Tu alfil lo recuperará, y su peón de e5 se queda sin apoyo.', senala: [['f8-c5 g', 'e5 r Sin apoyo']], cam: 'medio' }] },
  { truco: 'CAMINO 1', titulo: 'Todas contra d4', fijate: 'Peón, caballo y dama apuntan a d4.', tono: 'v', pre: A.concat(['c5']), golpes: [
    { voz: 'Lo normal es que lo sujete con |peón a c3. Y tú vas sumando atacantes. |Caballo a c6. |Él defiende con el caballo a f3, y tú, |dama a b6.', an: ['c3', 'Nc6', 'Nf3', 'Qb6 !'], cam: 'medio' },
    { voz: 'Mira cuántas piezas apuntan al mismo sitio: *el peón, *el caballo, y *la dama, por detrás.', senala: [['c5-d4 g', 'd4 r Tu objetivo'], ['c6-d4 g'], ['b6-d4 g']], cam: 'cerca' },
    { voz: 'Y la dama hace otro trabajo: *también mira a b2. Eso le complica sacar el alfil de c1.', senala: [['b6-b2 g', 'b2 r', 'c1 o']], cam: 'medio' }] },
  { truco: 'CAMINO 1', titulo: 'La casilla del otro caballo', fijate: 'El caballo de rey va a e7, y de ahí a f5.', tono: 'v', pre: Q, golpes: [
    { voz: 'Si sigue con |alfil a e2, |cambias en d4, y |él recupera. Ahora, |el caballo a e7. *No va a f6, porque el peón de e5 se lo comería.', an: ['Be2', 'cxd4', 'cxd4', 'Nge7 !'], senala: [['e5-f6 r', 'f6 r Prohibida']], cam: 'medio' },
    { voz: 'Su sitio bueno es *la casilla f5. Desde allí ataca d4 una vez más.', senala: [['e7-f5 g', 'f5-d4 g', 'f5 g Su casilla']], cam: 'cerca' },
    { voz: 'Si él lo hace bien, lleva |su caballo a a3, |tú vas a f5, y |él defiende desde c2. Y la lucha por d4 continúa.', an: ['Na3', 'Nf5', 'Nc2'], senala: [['c2-d4 a']], cam: 'medio' }] },
  { truco: 'CAMINO 1', titulo: 'Si juega peón a a3', fijate: 'Peón a c4: cierras, y b3 queda débil.', tono: 'v', pre: Q, golpes: [
    { voz: 'También puede jugar |peón a a3, con la idea de *avanzar a b4 y ganar espacio.', an: ['a3'], senala: [['b2-b4 r', 'b4-c5 r']], cam: 'medio' },
    { voz: 'Una buena respuesta es |peón a c4. *Ahora la casilla b3 es tuya, y tu caballo puede ir a a5 para vigilarla.', an: ['c4 !'], senala: [['c4-b3 g', 'b3 g Débil']], cam: 'medio' }] },
  { truco: 'LA TRAMPA', titulo: 'El peón envenenado de d4', fijate: 'Antes de comer en d4, mira el jaque en b5.', tono: 'r', pre: Q, golpes: [
    { voz: 'Atención a esta, porque es la trampa más conocida del avance. Él juega |alfil a d3. |Cambias en d4, y |él recupera.', an: ['Bd3', 'cxd4', 'cxd4'], cam: 'medio' },
    { voz: 'Parece que el peón está regalado. *Lo atacan dos piezas, y *solo lo defiende una, porque el alfil le tapa la vista a la dama.', senala: [['c6-d4 o', 'b6-d4 o'], ['f3-d4 a', 'd3 o']], cam: 'cerca' },
    { voz: 'Si |te lo comes, |él cambia, y |tu dama llega a d4. Y entonces, ¡|alfil a b5, con jaque!', an: ['Nxd4 ??', 'Nxd4', 'Qxd4', 'Bb5+ !!'], cam: 'medio' },
    { voz: 'Al apartarse el alfil, *su dama ve a la tuya. Tienes que salir del jaque, *y pierdes la dama.', senala: [['d1-d4 r', 'b5-e8 r'], ['d4 r Tu dama']], cam: 'cerca' }] },
  { truco: 'LA BUENA', titulo: 'Alfil a d7, y ahora sí', fijate: 'Primero tapas el jaque. Después, comes.', tono: 'v', pre: Q.concat(['Bd3', 'cxd4', 'cxd4']), golpes: [
    { voz: 'La buena es |alfil a d7. *Tapas esa diagonal antes de que llegue el jaque, y ahora sí amenazas el peón.', an: ['Bd7 !'], senala: [['d7-b5 a', 'b5 a Ya no hay jaque']], cam: 'medio' },
    { voz: 'Si él se despista y |se enroca, |te lo comes. |Él cambia, y |tu dama recupera, *esta vez sin peligro.', an: ['O-O', 'Nxd4 !', 'Nxd4', 'Qxd4'], senala: [['d4 g Un peón más']], cam: 'medio' },
    { voz: 'Hay quien entrega ese peón a propósito, para atacar. Si te pasa, no comas nada más: saca tus piezas y pon tu rey a salvo.', cam: 'general' }] },
  { truco: 'EL ALFIL MALO', titulo: 'Salida 1: cambiarlo', fijate: 'Alfil a d7, alfil a b5, y lo cambias.', tono: 'v', pre: A.concat(['c5', 'c3']), golpes: [
    { voz: 'Vamos con *el alfil malo. La primera solución es cambiarlo. |Dama a b6, |caballo a f3, y |alfil a d7. |Él saca el suyo a e2.', an: ['Qb6', 'Nf3', 'Bd7', 'Be2'], senala: [['c8 r']], cam: 'medio' },
    { voz: 'Y ahora, |alfil a b5. Si |se enroca, |lo cambias, y |él recupera con la dama.', an: ['Bb5 !', 'O-O', 'Bxe2', 'Qxe2'], cam: 'medio' },
    { voz: 'Fíjate en lo que has hecho: *tu peor pieza ya no está, y tus peones siguen igual de firmes.', senala: [['c8 g Problema resuelto', 'd5 g', 'e6 g']], cam: 'general' }] },
  { truco: 'EL ALFIL MALO', titulo: 'Salida 2: el golpe f6', fijate: 'Con tu rey enrocado, golpea también en f6.', tono: 'v', pre: C.concat(['Bd7', 'Be2', 'Nge7', 'O-O', 'Ng6', 'Re1', 'Be7', 'Nbd2', 'O-O', 'Nf1']), golpes: [
    { voz: 'La segunda solución es abrirle camino. Aquí ya tienes todas las piezas fuera, y el rey enrocado.', cam: 'medio' },
    { voz: 'Es el momento del segundo golpe: |peón a f6. *Atacas la punta de la cadena.', an: ['f6 !'], senala: [['f6-e5 g', 'e5 r']], cam: 'cerca' },
    { voz: 'Si |él come, |recuperas con el alfil. *La columna f se abre para tu torre, y *tu alfil malo puede ir por e8 hasta h5.', an: ['exf6', 'Bxf6'], senala: [['f8-f6 g'], ['d7-e8 g', 'e8-h5 g']], cam: 'medio' },
    { voz: 'El precio es que *el peón de e6 pierde un apoyo. Por eso este golpe se da con las piezas ya desarrolladas, y no antes.', senala: [['e6 o Hay que cuidarlo', 'd7-e6 a']], cam: 'medio' }] },
  { truco: 'CAMINO 2', titulo: 'El cambio en d5', fijate: 'Sin peón en e6, tu alfil sale solo.', tono: 'v', pre: F, golpes: [
    { voz: 'Segundo camino: |cambia en d5, y |tú recuperas con el peón. *Mira tu alfil: el camino está libre. Ya no hay alfil malo.', an: ['exd5', 'exd5'], senala: [['c8-g4 g', 'c8 g ¡Libre!']], cam: 'medio' },
    { voz: 'Desarrolla con naturalidad. |Él, alfil a d3, y |tú, alfil a d6. |Caballo a f3, y |tu caballo a e7.', an: ['Bd3', 'Bd6', 'Nf3', 'Ne7'], cam: 'medio' },
    { voz: '|Os enrocáis |los dos. |Torre a e1, |caballo a c6. |Él refuerza con peón a c3, y |alfil a f5.', an: ['O-O', 'O-O', 'Re1', 'Nbc6', 'c3', 'Bf5 !'], cam: 'medio' },
    { voz: 'Está igualada, y hay piezas de sobra para ganar. Tu plan es sencillo: *dama a d7, y *las torres a la columna e.', senala: [['d8-d7 g'], ['f8-e8 g', 'a8-e8 g']], cam: 'general' }] },
  { truco: 'CAMINO 3', titulo: 'Caballo a c3: tus opciones', fijate: 'Empieza por caballo a f6: la clásica.', tono: '', pre: F.concat(['Nc3']), golpes: [
    { voz: 'Tercer camino: el caballo a c3. Aquí eliges tú. *Alfil a b4 es la Winawer: muy interesante, pero con mucha teoría.', senala: [['f8-b4 o', 'b4 o Winawer']], cam: 'medio' },
    { voz: '*Comer en e4 es la Rubinstein: más tranquila, y también más pasiva.', senala: [['d5-e4 o', 'e4 o Rubinstein']], cam: 'medio' },
    { voz: 'Y *caballo a f6 es la clásica. Es la que te recomiendo, porque las ideas son las mismas que ya has visto.', senala: [['g8-f6 g', 'f6 g Clásica']], cam: 'medio' }] },
  { truco: 'CAMINO 3', titulo: 'La clásica: atrás, y golpe', fijate: 'El caballo vuelve a d7 y apoya c5.', tono: 'v', pre: K, golpes: [
    { voz: 'Lo más directo es que te eche con |peón a e5. |El caballo se va a d7. *No saltes a e4: te lo cambia, y ese peón te queda débil.', an: ['e5', 'Nfd7 !'], senala: [['e4 r Aquí no']], cam: 'medio' },
    { voz: '|Él sujeta el centro con peón a f4. ¿Y tú? Lo de siempre: |peón a c5.', an: ['f4', 'c5 !'], senala: [['c5-d4 g', 'd4 r']], cam: 'cerca' },
    { voz: 'Y ahora hay una ventaja nueva. *Su caballo de c3 está delante de su peón, así que *no puede sujetar d4 con el peón.', senala: [['c3 o Estorba'], ['c2 r']], cam: 'medio' },
    { voz: '|Caballo a f3, |caballo a c6, y |alfil a e3. Otra vez, *todos mirando a d4.', an: ['Nf3', 'Nc6', 'Be3'], senala: [['c5-d4 g', 'c6-d4 g', 'd4 r']], cam: 'medio' }] },
  { truco: 'CAMINO 3', titulo: 'Si clava con alfil a g5', fijate: 'Alfil a e7: quitas la clavada y cambias.', tono: 'v', pre: K, golpes: [
    { voz: 'También puede clavarte el caballo, con |alfil a g5. Contestas |alfil a e7. Si |avanza, |vuelves a d7.', an: ['Bg5', 'Be7 !', 'e5', 'Nfd7'], cam: 'medio' },
    { voz: 'Después se cambian los alfiles, te enrocas, y *golpeas en c5, como siempre.', senala: [['c7-c5 g', 'c5-d4 g', 'd4 r']], cam: 'medio' }] },
  { truco: 'CAMINO 4', titulo: 'Caballo a d2: la Tarrasch', fijate: 'Peón a c5 enseguida, y piezas activas.', tono: 'v', pre: F, golpes: [
    { voz: 'Último camino: |caballo a d2. *Así evita que lo claves con el alfil. Pero en d2 ese caballo *no ataca tu peón de d5.', an: ['Nd2'], senala: [['f8-b4 o'], ['d5 g Tranquilo']], cam: 'medio' },
    { voz: 'Así que toca lo de siempre: el |golpe en c5. |Si cambia en d5, |recuperas con el peón, y *tu alfil vuelve a estar libre.', an: ['c5 !', 'exd5', 'exd5'], senala: [['c8-g4 g', 'c8 g Libre']], cam: 'medio' },
    { voz: '|Caballo a f3, |caballo a c6. |Alfil a b5, |alfil a d6. |Él come en c5, y |tú recuperas. |Se enroca, y |caballo a e7.', an: ['Ngf3', 'Nc6', 'Bb5', 'Bd6', 'dxc5', 'Bxc5', 'O-O', 'Ne7'], cam: 'medio' },
    { voz: 'Te queda *un peón solo en d5, que tendrás que vigilar. A cambio, *tus dos alfiles juegan. Es un trato justo.', senala: [['d5 o Aislado'], ['c5-f2 g', 'c8-f5 g']], cam: 'general' }] },
  { truco: 'ERROR TÍPICO 1', titulo: 'El caballo que tapa el peón', fijate: 'Primero el peón a c5; luego el caballo a c6.', tono: 'r', pre: A, golpes: [
    { voz: 'Dos errores muy normales. El primero: sacar |el caballo a c6 antes de tiempo. Parece desarrollo, pero *tapa tu peón de c.', an: ['Nc6 ?'], senala: [['c7-c5 r', 'c7 r Bloqueado']], cam: 'medio' },
    { voz: 'Sin el golpe en c5, él desarrolla tranquilo, con |caballo a f3, y tú te quedas sin espacio. *El orden correcto es peón, y después caballo.', an: ['Nf3'], senala: [['d4 g', 'e5 g']], cam: 'medio' }] },
  { truco: 'ERROR TÍPICO 2', titulo: 'Enrocarse demasiado pronto', fijate: 'Su peón en e5 aleja al defensor de tu rey.', tono: 'r', pre: H, golpes: [
    { voz: 'El segundo es más serio. En la clásica, muchos juegan de memoria: |alfil a e7, |él pone el alfil en d3, y |se enrocan.', an: ['Be7 ?!', 'Bd3', 'O-O ?'], cam: 'medio' },
    { voz: 'Mira a tu rey. *El peón de e5 no deja que ningún caballo se quede en f6. Y *su alfil apunta a h7.', senala: [['e5-f6 r', 'f6 r'], ['d3-h7 r', 'h7 r Sin caballo']], cam: 'cerca' },
    { voz: 'Él prepara el golpe con |peón a h4. Si ahora te acuerdas de |peón a c5, ya es tarde: ¡|alfil come en h7, con jaque!', an: ['h4 !', 'c5 ??', 'Bxh7+ !!'], cam: 'medio' },
    { voz: '|El rey come, |y llega el caballo a g5, con otro jaque. |Vuelves a g8, y entra |la dama por h5.', an: ['Kxh7', 'Ng5+ !', 'Kg8', 'Qh5 !'], senala: [['h5-h7 r', 'g5-h7 r', 'h7 r']], cam: 'cerca' },
    { voz: 'Si haces sitio con |la torre, |jaque en h7, |rey a f8, y |dama a h8. Es mate. Y si te comes el caballo, el peón recupera y abre la columna de su torre: el mate llega igual.', an: ['Re8', 'Qh7+', 'Kf8', 'Qh8#'], cam: 'medio' }] },
  { truco: 'LA BUENA', titulo: 'Primero el golpe, luego el rey', fijate: 'Si atacas su centro, él no puede atacarte.', tono: 'v', pre: H, golpes: [
    { voz: 'La solución ya la conoces: |peón a c5, antes de enrocarte. *Él tiene que ocuparse de su centro, y no le da tiempo a atacar.', an: ['c5 !'], senala: [['c5-d4 g', 'd4 r']], cam: 'medio' },
    { voz: 'Con el mismo comienzo, y solo por cambiar el orden, pasas de estar perdido a estar igualado.', cam: 'general' }] },
  { truco: 'COMPARACIÓN', titulo: 'Todos, de un vistazo', pre: F, golpes: [
    { voz: 'Los comparamos. *Si avanza: peón a c5, y todos contra d4. *Si cambia: alfil libre, y desarrollo normal. *Contra caballo a c3: caballo a f6, atrás a d7, y peón a c5. *Contra caballo a d2: peón a c5 directamente.', lista: [['Avanza a e5', 'c5, Cc6 y Db6'], ['Cambia en d5', 'Ad6, Ce7 y Af5'], ['Caballo a c3', 'Cf6, Cfd7 y c5'], ['Caballo a d2', 'c5 sin esperar']], cam: 'general' }] },
  { truco: 'TRUCO 1', titulo: 'Cuenta sobre d4', fijate: 'Come con el caballo de f5, no con el de c6.', tono: 'v', pre: P, golpes: [
    { voz: 'Y ahora, dos trucos a tu favor. En el avance, muchos |se enrocan sin pensar en d4. Tú, |caballo a f5.', an: ['O-O ?', 'Nf5 !'], cam: 'medio' },
    { voz: 'Cuenta. *Atacas con tres piezas: dos caballos y la dama. *Él defiende con dos. Ese peón ya no se aguanta.', senala: [['c6-d4 g', 'f5-d4 g', 'b6-d4 g'], ['f3-d4 r', 'd1-d4 r']], cam: 'cerca' },
    { voz: 'Si saca |el caballo a c3, |te lo comes, pero con el caballo de f5. |Él cambia, y |tu dama recupera.', an: ['Nc3', 'Nfxd4 !', 'Nxd4', 'Qxd4'], cam: 'medio' },
    { voz: '¿Por qué con ese? Porque *el caballo de c6 se queda tapando el jaque en b5. Es la trampa de antes, y esta vez no caes.', senala: [['b5-e8 o', 'c6 g Tapa el jaque']], cam: 'cerca' }] },
  { truco: 'TRUCO 2', titulo: 'Si su alfil sale, mira b2', fijate: 'Alfil fuera de c1: el peón de b2 está solo.', tono: 'v', pre: Q, golpes: [
    { voz: 'El segundo es muy fácil de recordar. Si aquí defiende con |alfil a e3, *ha dejado solo el peón de b2.', an: ['Be3 ?'], senala: [['c1 o', 'b2 r Sin defensa']], cam: 'medio' },
    { voz: 'Pues |te lo comes, *y además atacas la torre.', an: ['Qxb2 !'], senala: [['b2-a1 g', 'a1 r']], cam: 'cerca' },
    { voz: 'Comer en b2 da miedo, porque a veces encierran a la dama. Comprueba siempre que tiene salida. Aquí la tiene: *por b6, o *por a3.', senala: [['b2-b6 g'], ['b2-a3 g']], cam: 'medio' }] },
  { truco: 'ESTUDIA ESTO', titulo: 'Por dónde empezar', pre: Q, golpes: [
    { voz: 'Si la quieres jugar, apréndela en este orden. *Uno: el avance, con el golpe en c5 y la trampa de d4. *Dos: el cambio, que se aprende en un rato. *Tres: la clásica, contra caballo a c3. Y si te gusta, más adelante, la Winawer.', lista: [['El avance', 'c5, Cc6, Db6 y Ad7'], ['El cambio', 'Desarrollo y torres a e8'], ['La clásica', 'Cf6, Cfd7 y c5']], cam: 'general' }] },
  { truco: 'VALE SIEMPRE', titulo: 'Úsalo en otras partidas', pre: Q, golpes: [
    { voz: 'Y esto te sirve en cualquier partida. *Una cadena de peones se ataca por la base. *Si tienes una pieza mala, cámbiala o ábrele camino. *Y en partidas rápidas, no dudes: contra el centro cerrado, golpea en c5 cuanto antes. ¡Hasta la próxima!', lista: [['La cadena', 'Atácala por la base'], ['Tu pieza mala', 'Cámbiala o ábrele camino'], ['En rápidas', 'Centro cerrado: c5 ya']], cam: 'general' }] }
] };
