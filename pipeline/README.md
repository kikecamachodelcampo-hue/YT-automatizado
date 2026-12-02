# Pipeline (coste 0 $)

1. `./setup.sh` — dependencias + modelo de voz gratuito (Kokoro).
2. Escribir `projects/<nombre>/scenes.js`: cada escena = texto narrado + función de dibujo (usa `lib/draw.js`).
3. `node render.js ../projects/<nombre>` — dibuja cada escena a PNG (1920x1080 @2x).
4. `python3 build_video.py ../projects/<nombre> --voice am_michael` — voz por escena + montaje FFmpeg → `out/video.mp4`.

El estilo imita el de canales tipo Ink Explainer: cabeza blanca redonda, camiseta azul, vaqueros,
fondos planos de color y tarjetas blancas con texto a mano.
