// Clase 9 (aperturas), en 3D: la Española con blancas, a lo ancho. Cómo se escribe un guion: ../tres/guion.js.
// Cómo se llega, por qué el alfil va a b5, cuándo se amenaza de verdad e5, el plan principal, las respuestas comparadas, el error típico
// (el arca de Noé), dos trucos, qué estudiar y qué ideas valen en otras partidas.
// Stockfish del repo (profundidad 18, desde las blancas): 3.Ab5 +0,3 · 3...a6 4.Axc6 dxc6 5.Cxe5 Dd4 6.Cf3 Dxe4+ -0,6 · 5.O-O 0,0 · 4...bxc6 +0,5 ·
// 6.Te1 +0,3 · 6...O-O 7.Axc6 dxc6 8.Cxe5 +1,2 · 9.h3 +0,3 · 9...Ca5 10.Ac2 c5 11.d4 +0,5 · 5...Cxe4 6.d4 +0,5 (6...exd4 7.Te1 +1,2) ·
// 3...Cf6 4.O-O Cxe4 5.Te1 Cd6 6.Cxe5 Ae7 7.Af1 +0,2 · 3...d6 4.d4 +0,4 · 3...Ac5 4.c3 +0,4 · 3...f5 4.d3 +0,5 · 3...Cd4 4.Cxd4 exd4 5.O-O +0,4
// Arca de Noé: 8.Dxd4? c5 9.Dd5 Ae6 10.Dc6+ Ad7 11.Dd5 c4 -4,0 · 8.c3 +0,2 · 5.c3 +0,5
// Tenedor: 3...Ac5 4.O-O Cf6 5.Cxe5 Cxe5 6.d4 +0,7 · Berlinesa: 8.Cc3 Cxb5 9.Cd5 O-O? 10.Cxe7+ Rh8 11.Dh5 +6,8; 11...d6 mate en 2
const L = ['e4', 'e5', 'Nf3', 'Nc6'], E = L.concat(['Bb5']), A = E.concat(['a6']), P = A.concat(['Ba4', 'Nf6', 'O-O']), R = P.concat(['Be7', 'Re1']),
  B = E.concat(['Nf6', 'O-O', 'Nxe4', 'Re1', 'Nd6', 'Nxe5']), N = A.concat(['Ba4', 'd6', 'd4', 'b5', 'Bb3', 'Nxd4', 'Nxd4', 'exd4']);
module.exports = { formato: 3, n: 9, tema: 'Aperturas', titulo: 'Clase 9 · Aperturas', nombre: 'La Española: el alfil a b5', yo: 0, escenas: [
  { truco: 'CÓMO SE LLEGA', titulo: 'La Española, con blancas', fijate: 'Peón, caballo y alfil: e4, Cf3 y Ab5.', tono: 'v', golpes: [
    { voz: 'Hoy, la apertura española, con blancas. Es una de las más antiguas del ajedrez, y se sigue jugando en todos los niveles.', cam: 'general' },
    { voz: '|Peón a e4, |peón a e5. |Caballo a f3, |caballo a c6. Y ahora, |alfil a b5.', an: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5 !'], cam: 'medio' },
    { voz: 'A primera vista, ese alfil no hace gran cosa. Vamos a ver por qué está justo ahí, y qué haces después contra cada respuesta.', senala: [['b5 g ¿Por qué aquí?']], cam: 'cerca' }] },
  { truco: 'LA IDEA', titulo: 'Ataca al que defiende', fijate: 'Si no puedes con el peón, ve a por su defensor.', tono: 'v', pre: E, golpes: [
    { voz: 'Mira el peón de e5. *Tu caballo lo ataca, y *el caballo de c6 lo defiende.', senala: [['f3-e5 g', 'e5 o'], ['c6-e5 a', 'c6 a Defensor']], cam: 'medio' },
    { voz: 'Pues *tu alfil va a por el defensor. No atacas el peón otra vez: atacas a la pieza que lo sostiene.', senala: [['b5-c6 g', 'c6 r Presionado']], cam: 'cerca' },
    { voz: 'Además, ya puedes enrocar. Y con el rey seguro, tu torre llegará a e1 y ayudará en el centro. Ese es el objetivo: presión sobre e5, y luego un centro grande con *peón a c3 y *peón a d4.', senala: [['c2-c3 g'], ['d2-d4 g', 'd4 g Tu objetivo']], cam: 'medio' }] },
  { truco: 'COMPARA', titulo: '¿Y por qué no a c4?', fijate: 'En c4 mira a f7. En b5 presiona el centro.', tono: '', pre: L, golpes: [
    { voz: 'La otra casilla natural es c4. *Desde ahí, el alfil mira a f7, el punto más débil. Eso es la Italiana.', senala: [['f1-c4 o', 'c4-f7 o', 'f7 o Italiana']], cam: 'medio' },
    { voz: 'Las dos son buenas. *Desde b5, el alfil apunta al centro. No busca un golpe rápido: busca una presión que dura muchas jugadas.', senala: [['f1-b5 g', 'b5-c6 g', 'c6 g Española']] }] },
  { truco: 'CUIDADO', titulo: 'El peón de e5 no es gratis', fijate: 'Antes de comer en e5, mira tu peón de e4.', tono: 'r', pre: A, golpes: [
    { voz: 'La respuesta más conocida es peón a a6, que pregunta al alfil. Y aquí muchos piensan: |cambio, |quito al defensor, y |me como el peón.', an: ['Bxc6', 'dxc6', 'Nxe5 ?'], cam: 'medio' },
    { voz: 'Pero llega |dama a d4. *Ataca el caballo y *ataca el peón de e4, los dos a la vez.', an: ['Qd4 !'], senala: [['d4-e5 r', 'e5 r'], ['d4-e4 r', 'e4 r']], cam: 'cerca' },
    { voz: '|El caballo se salva, y |la dama come con jaque. Has cambiado tu buen alfil, y no has ganado nada.', an: ['Nf3', 'Qxe4+'], cam: 'medio' },
    { voz: 'La pista estaba en e4: *tu propio peón no tenía defensa. La amenaza sobre e5 existe, pero primero hay que prepararla.', senala: [['e4 r Aquí estaba el peón']] }] },
  { truco: 'LÍNEA PRINCIPAL', titulo: 'Retira, enroca y torre a e1', fijate: 'Con la torre en e1, la amenaza ya es real.', tono: 'v', pre: A, golpes: [
    { voz: 'Lo normal es |alfil a a4. Te retiras, pero *sigues mirando al caballo.', an: ['Ba4 !'], senala: [['a4-c6 g']], cam: 'medio' },
    { voz: 'Él saca |el caballo a f6, y ataca e4. Tú |enrocas, sin miedo. |Alfil a e7, y |torre a e1.', an: ['Nf6', 'O-O !', 'Be7', 'Re1 !'], cam: 'medio' },
    { voz: '*La torre defiende e4. Y ahora sí: cambiar en c6 y comer en e5 gana un peón de verdad.', senala: [['e1-e4 a', 'e4 a Defendido']], cam: 'cerca' }] },
  { truco: 'LA PRUEBA', titulo: 'Si no hace caso', fijate: 'La misma idea, bien preparada, gana un peón.', tono: 'v', pre: R, golpes: [
    { voz: 'Si él enroca |sin más, |cambias en c6, |recupera, y |comes en e5.', an: ['O-O ?', 'Bxc6 !', 'dxc6', 'Nxe5'], cam: 'medio' },
    { voz: 'Ahora dama a d4 ya no sirve: *tu caballo vuelve a f3 atacando la dama, y *e4 está defendido. Tienes un peón de más.', senala: [['e5-f3 g', 'd4 o'], ['e1-e4 a', 'e4 a']], cam: 'medio' }] },
  { truco: 'EL PLAN', titulo: 'Construye tu centro', fijate: 'Peón a c3, peón a h3 y peón a d4.', tono: 'v', pre: R, golpes: [
    { voz: 'Por eso él suele echar tu alfil: |peón a b5, |alfil a b3, y |peón a d6, para sostener e5.', an: ['b5', 'Bb3', 'd6'], cam: 'medio' },
    { voz: 'Tú sigues con |peón a c3, que prepara d4 y, además, *le guarda un sitio al alfil en c2. |Él enroca.', an: ['c3 !', 'O-O'], senala: [['c3-d4 g', 'b3-c2 o', 'c2 o Refugio']] },
    { voz: 'Y ahora |peón a h3, una jugada pequeña con mucho sentido. *Evita que su alfil llegue a g4 y clave tu caballo, que ayuda a sostener d4.', an: ['h3 !'], senala: [['c8-g4 r', 'g4 r Prohibido']], cam: 'medio' },
    { voz: 'Si va a por el alfil con |caballo a a5, |alfil a c2. |Peón a c5, y |peón a d4. Ya tienes el centro que querías.', an: ['Na5', 'Bc2', 'c5', 'd4 !'], senala: [['d4 g', 'e4 g']] },
    { voz: 'Después, *tu otro caballo da la vuelta por d2 y f1 hasta g3. Desde ahí ayuda al ataque, junto a los dos alfiles.', senala: [['b1-d2 g', 'd2-f1 g', 'f1-g3 g', 'g3 g']], cam: 'medio' }] },
  { truco: 'OTRO CAMINO', titulo: 'Cambiar en c6', fijate: 'Primero enroca. El peón de e5 puede esperar.', tono: '', pre: A, golpes: [
    { voz: 'Si quieres algo más sencillo, está la variante del cambio. |Alfil por caballo, |peón por alfil. Y ahora, en vez de comer, |enrocas.', an: ['Bxc6', 'dxc6', 'O-O !'], cam: 'medio' },
    { voz: '*Él se queda con dos peones doblados en la columna c, y *cuando cambies tu peón de d por el suyo de e, tendrás cuatro peones contra tres en el otro lado.', senala: [['c6 r', 'c7 r Doblados'], ['e4 g', 'f2 g', 'g2 g', 'h2 g']], cam: 'general' },
    { voz: 'Eso te favorece en los finales. A cambio, él conserva la pareja de alfiles. Está igualado, y se aprende rápido.' }] },
  { truco: 'RESPUESTA 1', titulo: 'Se come tu peón de e4', fijate: 'Si come en e4, abre el centro con d4.', tono: 'v', pre: P, golpes: [
    { voz: 'Vamos con sus otras respuestas. Después de enrocar, a veces |se come el peón de e4. No pasa nada.', an: ['Nxe4'], cam: 'medio' },
    { voz: 'Contestas |peón a d4. *Su rey sigue en el centro, y *su caballo está en la misma columna que él.', an: ['d4 !'], senala: [['e8 r Sin enrocar'], ['e4 r', 'f1-e1 g']] },
    { voz: 'Si ahora se come también d4, |torre a e1, y |el caballo queda clavado delante de su rey. Lleva dos peones de más, pero ese caballo no puede huir, y tú estás mejor.', an: ['exd4 ?', 'Re1 !'], senala: [['e1-e4 g', 'e4-e8 r', 'e4 r Clavado']], cam: 'cerca' }] },
  { truco: 'RESPUESTA 2', titulo: 'La Berlinesa: caballo a f6', fijate: 'Enroca, y recupera el peón con torre a e1.', tono: 'v', pre: E, golpes: [
    { voz: 'La Berlinesa: |caballo a f6 sin mover antes el peón de a. Es muy sólida. Tú |enrocas, y |él come en e4.', an: ['Nf6', 'O-O !', 'Nxe4'], cam: 'medio' },
    { voz: 'Lo más fácil es |torre a e1. |El caballo se va a d6 atacando tu alfil, y |tú comes en e5.', an: ['Re1 !', 'Nd6', 'Nxe5 !'], cam: 'medio' },
    { voz: 'Si él tapa con |alfil a e7, |tu alfil vuelve a f1, a su casa. Parece raro, pero *la columna queda abierta para tu torre, y el alfil está a salvo.', an: ['Be7', 'Bf1'], senala: [['e1-e5 g', 'f1 a A salvo']] },
    { voz: 'Es una posición casi igualada, sin sustos. Y si no quieres abrir el juego, en vez de enrocar puedes defender e4 con peón a d3.', cam: 'general' }] },
  { truco: 'RESPUESTA 3', titulo: 'Peón a d6: se clava solo', fijate: 'Si el caballo está clavado, abre el centro.', tono: 'v', pre: E, golpes: [
    { voz: 'Otra: |peón a d6. Defiende e5, pero *ahora el caballo está clavado, porque detrás queda su rey.', an: ['d6'], senala: [['b5-c6 g', 'c6-e8 r', 'c6 r Clavado']], cam: 'medio' },
    { voz: 'Es el momento de |peón a d4. *Atacas e5 dos veces, y uno de sus defensores no se puede mover.', an: ['d4 !'], senala: [['d4-e5 g', 'f3-e5 g', 'e5 r']] }] },
  { truco: 'RESPUESTA 4', titulo: 'Alfil a c5: gana tiempo', fijate: 'Peón a c3 y peón a d4: su alfil se tiene que mover.', tono: 'v', pre: E, golpes: [
    { voz: 'También es natural |alfil a c5. Aquí |peón a c3 viene muy bien. |Caballo a f6, y |peón a d4.', an: ['Bc5', 'c3 !', 'Nf6', 'd4 !'], cam: 'medio' },
    { voz: '*Tu peón ataca el alfil y el peón de e5 a la vez. Ocupas el centro, y él tiene que contestar.', senala: [['d4-c5 g', 'd4-e5 g', 'c5 r', 'e5 r']], cam: 'cerca' }] },
  { truco: 'RESPUESTA 5', titulo: 'Peón a f5: quiere pelea', fijate: 'Contra el ataque rápido, defiende e4 y enroca.', tono: 'v', pre: E, golpes: [
    { voz: 'La más agresiva es |peón a f5. Quiere abrir el juego cuanto antes. Contesta tranquilo: |peón a d3, y *e4 aguanta.', an: ['f5', 'd3 !'], senala: [['d3-e4 a', 'e4 a Aguanta']], cam: 'medio' },
    { voz: 'Después enrocas, y *se nota que él ha debilitado a su rey: esa diagonal ya no tiene peón que la cierre.', senala: [['h5-e8 r', 'f7 r Hueco']] }] },
  { truco: 'RESPUESTA 6', titulo: 'Caballo a d4: salta encima', fijate: 'Cambia los caballos y enroca.', tono: 'v', pre: E, golpes: [
    { voz: 'Y la que más sorprende: |caballo a d4, atacando tu alfil. Sin líos: |cambias, |él recupera con el peón, y |enrocas.', an: ['Nd4', 'Nxd4 !', 'exd4', 'O-O'], cam: 'medio' },
    { voz: 'Tú ya tienes el rey seguro. *Él ha movido el mismo caballo dos veces para cambiarlo, y le quedan todas las demás piezas en casa.', senala: [['f8 o', 'g8 o', 'c8 o', 'd8 o']], cam: 'general' }] },
  { truco: 'COMPARACIÓN', titulo: 'Todas, de un vistazo', pre: E, golpes: [
    { voz: 'Las comparamos. *Contra peón a a6, te retiras y preparas el centro. *Contra la Berlinesa, enroque y torre a e1. *Contra peón a d6 y alfil a c5, golpeas con peón a d4. *Y contra peón a f5 y caballo a d4, calma: jugada sólida y enroque.', lista: [['a6', 'Aa4, enroque, Te1, c3 y d4'], ['Cf6', 'Enroque y Te1'], ['d6 y Ac5', 'Golpea en el centro con d4'], ['f5 y Cd4', 'Calma y enroque']], cam: 'general' }] },
  { truco: 'ERROR TÍPICO', titulo: 'El alfil encerrado', fijate: 'Alfil en b3 y peones en b5 y c5: peligro.', tono: 'r', pre: N, golpes: [
    { voz: 'Ahora, el error más famoso de las blancas. Has jugado d4 muy pronto, y se han cambiado los caballos. Parece lógico |recuperar con la dama.', an: ['Qxd4 ?'], cam: 'medio' },
    { voz: 'Pero |peón a c5 ataca la dama. |Dama a d5 amenaza mate en f7, y también la torre. Parece que has salido bien.', an: ['c5 !', 'Qd5'], senala: [['d5-f7 g', 'd5-a8 g']], cam: 'medio' },
    { voz: '|Alfil a e6 lo para todo. |Jaque en c6, |alfil a d7, |la dama vuelve, y llega |peón a c4.', an: ['Be6', 'Qc6+', 'Bd7', 'Qd5', 'c4 !'], cam: 'medio' },
    { voz: 'Mira tu alfil de b3. *Dos peones negros le cierran el paso, y *detrás tiene los tuyos. No puede salir, y lo pierdes.', senala: [['c4 r', 'b5 r'], ['b3 r Encerrado', 'a2 o', 'c2 o']], cam: 'cerca' },
    { voz: 'A esta trampa la llaman el arca de Noé, y sigue cazando a mucha gente.', cam: 'medio' }] },
  { truco: 'LA BUENA', titulo: 'Dale una salida', fijate: 'Peón a c3: abre la casilla c2 para el alfil.', tono: 'v', pre: N, golpes: [
    { voz: 'En esa posición, la buena es |peón a c3. Ofreces un peón para desarrollarte deprisa, y *el alfil ya puede ir a c2.', an: ['c3 !'], senala: [['b3-c2 g', 'c2 g Salida']], cam: 'medio' }] },
  { truco: 'LA BUENA', titulo: 'Mejor aún: c3 antes', fijate: 'Primero c3, después d4.', tono: 'v', pre: A.concat(['Ba4', 'd6']), golpes: [
    { voz: 'Y mejor todavía, no llegar ahí. Cuando él juega peón a d6, haz |peón a c3 antes que d4. *El centro queda preparado, y *el alfil tiene su casilla.', an: ['c3 !'], senala: [['c3-d4 g', 'd2-d4 g'], ['c2 g Refugio']], cam: 'medio' }] },
  { truco: 'TRUCO 1', titulo: 'El tenedor de peón', fijate: 'Entrega el caballo: d4 ataca dos piezas.', tono: 'v', pre: E.concat(['Bc5', 'O-O', 'Nf6']), golpes: [
    { voz: 'Dos trucos a tu favor. El primero, contra alfil a c5, si has enrocado. Aquí puedes |comer en e5 con el caballo, aunque esté defendido.', an: ['Nxe5 !'], cam: 'medio' },
    { voz: '|Él lo come, y |peón a d4. *Un solo peón ataca el alfil y el caballo. Recuperas la pieza, y te quedas un buen centro.', an: ['Nxe5', 'd4 !'], senala: [['d4-c5 g', 'd4-e5 g', 'c5 r', 'e5 r']], cam: 'cerca' }] },
  { truco: 'TRUCO 2', titulo: 'Un mate en la Berlinesa', fijate: 'Caballo en e7: su rey no tiene g8 ni g6.', tono: 'v', pre: B.concat(['Nxe5', 'Rxe5+', 'Be7']), golpes: [
    { voz: 'El segundo sale de la Berlinesa, si cambia los caballos. Juegas |caballo a c3, y dejas el alfil de b5 a tiro. Si |se lo come, |caballo a d5.', an: ['Nc3 !', 'Nxb5 ?', 'Nd5 !'], cam: 'medio' },
    { voz: '*Todo apunta a e7. Si ahora él enroca |sin pensarlo, |comes con jaque, |el rey va a la esquina, y |dama a h5.', an: ['O-O ??', 'Nxe7+ !', 'Kh8', 'Qh5 !'], senala: [['h5-h7 g', 'h7 r']], cam: 'medio' },
    { voz: 'Si se despista con |peón a d6, |¡dama por h7! |El rey tiene que comer, y |torre a h5 es mate.', an: ['d6 ??', 'Qxh7+ !!', 'Kxh7', 'Rh5# !!'], cam: 'cerca' },
    { voz: '*El caballo de e7 le quita al rey las casillas g8 y g6. Ese dibujo, caballo y torre contra el rey en la esquina, merece la pena recordarlo.', senala: [['e7-g8 g', 'e7-g6 g', 'h5-h7 g']], cam: 'cerca' }] },
  { truco: 'ESTUDIA ESTO', titulo: 'Por dónde empezar', pre: R, golpes: [
    { voz: 'Si la quieres jugar, apréndela en este orden. *Uno: la línea principal hasta torre a e1. *Dos: el plan de peón a c3, peón a h3 y peón a d4. *Tres: qué hacer contra la Berlinesa. Lo demás, cuando te vaya saliendo.', lista: [['La principal', 'Ab5, Aa4, enroque y Te1'], ['El plan', 'c3, h3 y d4'], ['La Berlinesa', 'Enroque, Te1 y Cxe5']], cam: 'general' }] },
  { truco: 'VALE SIEMPRE', titulo: 'Úsalo en otras partidas', pre: E, golpes: [
    { voz: 'Y esto te sirve en cualquier apertura. *Si un peón está bien defendido, presiona a su defensor. *Antes de comer, mira qué dejas sin defensa. *Y en partidas rápidas, enroca pronto y no gastes tiempo en ganar un peón que no está claro. ¡Hasta la próxima!', lista: [['Ve a por el defensor', 'No solo a por el peón'], ['Antes de comer', '¿Qué dejo sin defensa?'], ['En rápidas', 'Enroca y no caces peones']], cam: 'general' }] }
] };
