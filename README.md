# Profesor de ajedrez

Revisa las partidas de chess.com, explica cada fallo y enseña con vídeos en 3D, en español.

- **Partidas**: trae las partidas, las analiza con Stockfish y hace un vídeo con los errores.
- **Clases**: vídeos largos sobre aperturas, táctica y fallos de sus partidas.
- **Teoría**: 31 temas con vídeo, paso a paso y ejercicios.
- **Cuentas**: con correo, el avance se guarda en la nube y sigue en cualquier aparato (`nube/LEEME.md`).
- **Repertorio**: 13 aperturas para repasar, comparadas con sus partidas.

## Abrirlo en el ordenador

```
python3 -m http.server 8000
```

y entrar en http://localhost:8000. No hay nada que instalar ni compilar. Para hacer vídeos nuevos hacen falta Node, ffmpeg, Playwright y `pip install sherpa-onnx` (ver `ajedrez/clases/tres/LEEME.md`).

## De dónde sale

Copia del profesor de JRJR3333/arana del 2026-12-23: `master` (0.71.0) más lo que aún estaba sin publicar allí (PR 68, 69 y 70, y el tema «La oposición» en formato largo). No incluye la araña que juega y se entrena, que sigue en Araña.

## Licencias

- Stockfish 19 (`ajedrez/stockfish/`): GPL v3.
- Piezas cburnett (`ajedrez/piezas.js`): GPL v2 o posterior, ver `ajedrez/PIEZAS.md`.
- Voz Supertonic 2 (`ajedrez/voz/`): código MIT, modelo OpenRAIL-M.
- three.js y onnxruntime-web: MIT.

Si se distribuye como producto, la GPL obliga a cumplir sus condiciones (entre otras, dar el código de esas partes). Conviene revisarlo antes de venderlo.
