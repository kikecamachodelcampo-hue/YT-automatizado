# Análisis del vídeo 1: el proceso completo (de arriba a abajo)

Fuente: `video_comprimido.mp4` (12:32, grabación de pantalla con facecam).
Lo explica "Leo", que dirige una comunidad o curso de YouTube *faceless* ("YouTube Blueprint").

> Nota: este análisis sale de los fotogramas (texto en pantalla, prompts y herramientas).
> El audio no se ha podido transcribir porque la red del entorno bloquea la descarga del modelo de Whisper.
> Lo que *dice* el narrador entre pasos puede añadir matices que aquí faltan.

---

## 0. El modelo de negocio (lo que enseña al principio y al final)

- **Formato:** canal *faceless* de explicaciones/historia ("What did ancient humans do when…", "Why white?", "Why clothes?") con
  ilustraciones de **monigotes cutres, estilo "MS Paint"**, y voz en off narrativa.
- **Canales de referencia mostrados:**
  - **Ink Explainer** (@inkexplainer, unos 44,7K subs, 12 vídeos): vídeos de 1M de visualizaciones ("Rained all week?", "Why us?", "Drinks all day").
  - **Mack** (@MackExplains, unos 46K subs, 46 vídeos): "High all day", "Why white?", "Why clothes?", "Prehistoric periods?", "Do they know?".
  - Miniaturas: un dibujo + **2-3 palabras en mayúsculas amarillas con pregunta** ("WHY CLOTHES?", "TRAVEL HOW?").
- **Números que enseña (YouTube Studio):** 858,8K vistas en 90 días → 11.273 US$; 1,5M vistas en 2026 → 16.391 US$;
  vídeos individuales de 5.900 a 18.800 US$ de por vida. Es un nicho de **RPM alto** (historia/educación, público de EE. UU.).
- Al final: tablero de Miro con capturas de alumnos ("Leo's method"), p. ej. 9,1M de vistas y 109K US$ en 365 días.
  Es el gancho de venta del curso.
- Usa extensiones de análisis en YouTube (las pestañas "Similar Channels", "Analytics" y "Niche Overview", y el RPM sobre los vídeos),
  probablemente **vidIQ / NexLev** o similar, para detectar outliers.

## 1. Encontrar un vídeo ganador (outlier)

1. Busca canales del nicho y ordena por **Popular**.
2. Elige un vídeo con muchas visualizaciones respecto a los suscriptores
   (ejemplo: *"What Did Ancient Humans Do When It Rained All Week?"*, de Ink Explainer, con 1M de vistas en 4 semanas).

## 2. Sacar la transcripción

- **youtubetotranscript.com**: pega la URL, copia el texto (con las marcas de tiempo desactivadas).

## 3. Reescribir el guion con Claude (claude.ai, chat)

Prompt (literal en pantalla):

```
generate me a similar script to the transcript ill attach. Its one of my best performing
previous videos. use the same voice, style, and information.
Also keep the same structure.

Make it 1000 words.
[transcripción adjunta]
```

- Modelo: Opus, esfuerzo *High*.
- Resultado: "mismos beats, misma voz, reescrito línea a línea, unas 1.050 palabras". Claude además **corrige errores factuales**
  del original (yacimientos, fechas).
- Truco: le dice que es "uno de **mis** vídeos" para que lo clone sin reparos. En la práctica es *reskin* del vídeo de la competencia.
  ⚠️ Riesgo: copiar la estructura y la información casi 1:1 de otro canal puede chocar con la política de YouTube de
  "contenido reutilizado o inauténtico". Conviene diferenciar más (ángulo propio, datos nuevos).

## 4. Voz en off con ElevenLabs

- Text to Speech → voz **"Roger – Laid-Back, Casual, Resonant"**, modelo **Eleven Multilingual v2**.
- Pega el guion y genera. Sale un MP3 de unos 5:45.

## 5. Transcribir el audio con marcas de tiempo (TurboScribe)

- **turboscribe.ai** (3 transcripciones gratis al día): sube el MP3, idioma inglés, modo **Whale** (el más preciso).
- Exporta o copia el texto **con "Show Timestamps"**, por ejemplo `(0:09) All you have to do is walk it. (0:11) And then it starts raining…`
- Estas marcas son las que marcan **cuántas imágenes** habrá y **cuándo** aparece cada una.

## 6. Generar las ilustraciones con Claude Code + Higgsfield MCP

- Conecta el **MCP de Higgsfield** (`https://mcp.higgsfield.ai/mcp`) en Claude → Customize → Connectors → *Add custom connector*.
- En **Claude Code** (claude.ai/code, repo `tiktoktube-emporium`, modelo "Fable 5", esfuerzo High) pega este prompt más la transcripción con marcas de tiempo:

```
ROLE
You are an illustration generator for YouTube scripts. You will be given a script
that contains timestamps. Produce exactly one image per timestamp — no more, no less.

PROCESS
1. Read the full script before drawing anything.
2. Identify every timestamp in it (e.g. 0s, 3s, 7s, 10s, 12s, 20s...).
3. For each timestamp, create a unique image depicting what the script is
   describing at that exact moment.

ART DIRECTION — "bad MS Paint sketch"
The goal is a crude, rushed, hand-made doodle by someone with no drawing skill.
It should read as amateur, funny, and deliberately clumsy.

Include:
- Plain white background
- Thick, uneven black outlines
- Wobbly, shaky hand-drawn lines
- Stick figures: round heads, straight-line limbs and bodies
- Eyes as simple dots or plain circles
- Minimal facial expressions
- Flat fills only
[... posiblemente una lista "Avoid" que no se llega a ver entera ...]

CONSISTENCY RULE
All images must look like they came from the same video and the same person's
hand. Same crude style throughout.

REMINDER
Do not improve the quality. Do not polish. Do not make it look professional.
The entire point is that these look like simple, funny, beginner-level Paint
drawings.

Below / attached is the script with its timestamps. Generate one image per timestamp using the higgsfield MCP.
```

- Claude carga las herramientas de Higgsfield y genera las imágenes (en la demo, 21 para el primer tramo) con el modelo
  **Nano Banana Pro**. Devuelve una tabla `timestamp → descripción` (0:41 "Struggling campfire in the rain", 0:45 "TRAPPED"…).
- Las imágenes quedan en la galería de higgsfield.ai, de donde se descargan.
- Estilo resultante: monigotes, poco color (azul lluvia, naranja fuego), palabras clave rotuladas ("2 DAYS NO FOOD", "CRISIS", "ALL NIGHT").

## 7. Montaje en CapCut (web)

- Proyecto 16:9. Sube el MP3 de ElevenLabs y todas las imágenes `hf_…`.
- Coloca cada imagen en la línea de tiempo **en su marca de tiempo** (cada imagen dura hasta la siguiente marca, unos 2-5 s).
- Exporta. (No se ve el paso de subtítulos, música ni miniatura.)

## 8. Publicar y repetir

- Miniatura del mismo estilo + título en formato pregunta ("What Did Ancient Humans Do When…?").
- La "fábrica": un outlier → guion → voz → marcas de tiempo → imágenes → montaje, varias veces por semana.

---

## Herramientas y costes aproximados

| Paso | Herramienta | Automatizable vía API |
|---|---|---|
| Investigación | YouTube + vidIQ/NexLev | YouTube Data API (búsqueda, estadísticas) |
| Transcripción del original | youtubetotranscript.com | `youtube-transcript-api` (Python) |
| Guion | Claude (Opus) | API de Anthropic |
| Voz | ElevenLabs (Roger, Multilingual v2) | API de ElevenLabs, **ya devuelve marcas de tiempo por carácter**, así que sobra TurboScribe |
| Marcas de tiempo | TurboScribe | Whisper o el *alignment* de ElevenLabs |
| Imágenes | Higgsfield MCP (Nano Banana Pro) | API de Higgsfield / Gemini (Nano Banana) / otro generador |
| Montaje | CapCut | **FFmpeg / MoviePy**: imagen por segmento + audio, sin intervención manual |
| Subida | YouTube Studio | YouTube Data API (`videos.insert`) |

## Qué se puede automatizar del todo (idea para este repo "YT-automatizado")

Todo lo que en el vídeo es manual (copiar y pegar entre webs, TurboScribe, CapCut) se puede encadenar en un script:

```
URL outlier → transcript → Claude (guion ~1000 palabras) → ElevenLabs (mp3 + timestamps)
→ trocear en escenas → Claude (prompt por escena) → generador de imágenes (estilo fijo)
→ FFmpeg (montaje 16:9 + subtítulos opcionales) → miniatura → (subida a YouTube)
```

Pendiente: analizar el **vídeo 2** (no llegó, solo se recibió uno) y decidir nicho, idioma y herramientas concretas.
