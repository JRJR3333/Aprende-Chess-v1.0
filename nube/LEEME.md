# Las cuentas en la nube

Firebase (de Google), plan gratuito Spark, sin tarjeta: https://firebase.google.com/pricing. La web le habla por su API, sin librerías.

## Crearlo (una vez, unos 5 minutos)

1. Entre en https://console.firebase.google.com con su cuenta de Google y pulse **Crear un proyecto**. Nombre: `profesor-ajedrez`. Google Analytics: no hace falta.
2. Menú **Authentication** → **Comenzar** → **Correo electrónico/contraseña** → activar la primera opción → **Guardar**.
3. Menú **Firestore Database** → **Crear base de datos** → ubicación en Europa (`eur3`) → **modo de producción**.
4. En Firestore, pestaña **Reglas**: borre lo que haya, pegue [`firestore.rules`](firestore.rules) y pulse **Publicar**.
5. Rueda dentada → **Configuración del proyecto** → **Tus apps** → icono web `</>` → nombre `Profesor` → **Registrar**. Salen `projectId` y `apiKey`.
6. Esos dos datos van en `ajedrez/nube.js` (`proyecto` y `clave`). No son secretos: van en todas las webs que usan Firebase.

En **Authentication → Plantillas** se puede poner en español el correo de «cambiar la contraseña».

## Qué guarda

- `usuarios/{uid}`: el avance (vídeos vistos, teoría, repertorio, usuario de chess.com y preferencias) en un texto JSON, `datos`.
- `usuarios/{uid}/analisis/{AAAA-MM-n}`: el resumen de las partidas analizadas, por tramos de diez días.
- El nombre del rival no va en el resumen. Lo que se guarda se le explica a la persona en `ajedrez/privacidad.html`.
- Las partidas no se suben: cada aparato las trae de chess.com.

## Probarlo sin Firebase de verdad

`node ajedrez/pruebas/cuenta.js` prueba las reglas de unir avances. Con el emulador (`npx firebase emulators:start --only auth,firestore`, necesita Java), `node ajedrez/pruebas/cuenta-nube.js` prueba en Chromium el registro, dos aparatos, dos cuentas y que nadie lee lo de otro.
