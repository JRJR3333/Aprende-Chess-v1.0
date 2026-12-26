/* Dónde se guardan las cuentas (1.2.0): un proyecto de Firebase de Juan. Cómo crearlo: nube/LEEME.md.
   Estos dos datos son públicos por diseño: no son una contraseña. Lo que protege los datos son las reglas (nube/firestore.rules).
   Si están vacíos, no se ofrece la cuenta con correo; los perfiles de este aparato funcionan igual. */
/* registro: si se pueden crear cuentas con correo. Cerrado desde el 2026-12-26: así la app no guarda en la nube datos de otras personas.
   Las cuentas que ya había siguen entrando. Antes de abrirlo: quién responde de los datos, en privacidad.html. */
self.NUBE = { proyecto: 'profesor-ajedrez', clave: 'AIzaSyBZiuSdfoxUvYgb4ZGFGvfm1Rkqy_fBfnI', registro: false };
