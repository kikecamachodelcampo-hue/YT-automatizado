# Estado del proyecto y siguientes pasos (fin del día 1: 2 dic 2026)

## Hecho
- **Investigación**: 9 vídeos de referencia analizados ([manual-ink.md](manual-ink.md)) + estudio del nicho con datos de YouTube ([investigacion-nichos.md](investigacion-nichos.md)).
- **Decisión**: 2 canales ([canales.md](canales.md)). A = historia oscura y absurda (humor + mascota con gafas y bufanda roja). B = lo más extremo / ¿cuánto sobrevivirías?
- **Vídeo 1 (canal A)**: *Beauty Trends That Slowly Killed People*, `projects/a01_deadly_beauty/`. Versión v3: 13:56, 176 escenas animadas, arranque en frío, final con like/suscripción, miniatura y metadatos (`youtube.md`).
- **Pipeline (coste 0 $)**: guion → voz Kokoro (`build_video.py --tts-only`, velocidad 1.08) → escenas animadas (`render_anim.js` + `lib/kit_live.js` + `anim_overrides.js` del proyecto) → mezcla (`mix_final.py`).

## Opinión del usuario sobre v3
- El estilo animado le gusta más que las imágenes fijas, pero **aún le falta calidad**.
- Pide **enganche constante** ("la gente tiene la dopamina destrozada") y un **inicio fuerte**.
- **Los efectos de sonido generados por código suenan fatal.** La música generada también es floja: si se usa, muy baja.

## Siguientes pasos (día 2)
1. **Efectos de sonido reales**: sustituir `pipeline/assets/sfx/*.wav` (generados con `sfx.py`) por efectos grabados de una librería gratuita y apta para monetizar, por ejemplo la Biblioteca de audio de YouTube (pestaña "Efectos de sonido"). Se necesitan como mínimo: pop, whoosh, golpe/impacto, boom, ding, error/zumbido, clic, campanita, teclas, fuego y "puff". `mix_final.py` los usa por nombre de archivo, así que basta con reemplazar los .wav y volver a mezclar.
2. **Música**: pista real de la Biblioteca de audio o ninguna. Nivel por defecto 0.07 con ducking.
3. Seguir analizando los vídeos de ejemplo que mande el usuario con `pipeline/tools/analyze_ref.py` y ampliar el manual.
4. Mejorar la calidad visual y el ritmo según lo que salga de esos análisis. Después, vídeo 2.

## Notas técnicas
- La carpeta `out/` de cada proyecto (audios, clips y vídeos) no se sube al repositorio porque pesa mucho. Se regenera con los scripts.
- En un contenedor nuevo: `pipeline/setup.sh` instala dependencias y descarga la voz. La red del entorno ya permite YouTube y Hugging Face.
- Regenerar el vídeo 1 desde cero: `python3 -I build_video.py ../projects/a01_deadly_beauty --voice am_michael --speed 1.08 --tts-only`, después `node render_anim.js ../projects/a01_deadly_beauty --fps 24` y por último `python3 -I mix_final.py ../projects/a01_deadly_beauty`.
