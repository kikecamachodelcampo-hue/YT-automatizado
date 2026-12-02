# Los canales: mismo proceso, estilo distinto

> **Decisión vigente (2 dic 2026, tras [investigacion-nichos.md](investigacion-nichos.md)): arrancamos con 2 canales.**
> - **Canal A: "Historia oscura y absurda"** (formato lista con humor, estilo Kelevin/Chat History, mascota fija). Ejemplos: "The Most Miserable Jobs in History", "Fashion Trends That Actually Killed People", "Inventors Killed by Their Own Inventions", "The Dumbest Ways People Died in History", "Historical Scams That Actually Worked".
> - **Canal B: "Lo más extremo y peligroso / ¿cuánto sobrevivirías?"** (ranking que va subiendo de intensidad y escenarios de supervivencia; tono curioso y serio). Ejemplos: "The Most Painful Venoms Ranked", "How Long Would You Survive as a Medieval Peasant?", "The Deadliest Places on Earth", "What Kills You First in Each Ocean Layer".
> - Descartados por ahora: dinero animado (no funciona con canales pequeños) y el canal tipo Ink como canal entero (depende de un solo éxito); sus temas pueden aparecer como vídeos sueltos.
>
> Lo que sigue es el plan anterior de 3 canales, que se conserva como referencia.

Proceso común a los tres: guion (Claude) → voz (Kokoro, gratis) → imágenes → montaje (FFmpeg) → miniatura con plantilla.
Detalles de cada fórmula en [manual-ink.md](manual-ink.md).

| | Canal 1: Historia y comportamiento humano | Canal 2: Dinero contado como historias | Canal 3: Cuerpo humano y ciencia de lo cotidiano *(pendiente de confirmar)* |
|---|---|---|---|
| **Modelo** | Ink Explainer | Kelevin | Estilo propio: narrador sobre fondo blanco + diagramas |
| **Tono del guion** | Serio y cinematográfico: gancho en 2.ª persona ("Imagine you…"), tensión, datos y nombres propios, final en espejo con moraleja | Humor y sarcasmo: un chiste cada 2–4 frases, habla con el espectador, CTA dentro de un chiste, "todo el mundo cree X → pues no" | Curioso y claro: pregunta → "qué pasa en tu cuerpo" paso a paso → dato sorprendente; explica, no aconseja (salud) |
| **Formato típico** | "What did ancient humans do when…?", "Why are we the only…?" | "Why Lottery Winners Go Broke", "Money myths that turned out true" | "What happens if you don't sleep for 7 days?" |
| **Visual** | Ilustraciones con fondo, luz y texturas; cavernícolas y personajes de época; tarjetas blancas y mapas | **Mascota fija** con un rasgo propio (p. ej. gorra o sombrero de color) en casi todas las escenas; fondos planos simples; rótulos grandes y bocadillos; capturas de artículos y gráficos | Monigote narrador sobre blanco con notas manuscritas, esquemas del cuerpo, comparaciones e iconos |
| **Producción** | Mixta: tarjetas, mapas y narrador con código + ilustraciones con IA (~1–2 $/vídeo). Mientras no haya facturación de Google: kit "ink" solo con código | 100 % código: 0 $ | 100 % código: 0 $ |
| **Miniatura** | 2–3 palabras blancas enormes + escena dramática + cara expresiva | 2 palabras negras gigantes sobre fondo claro + mascota haciendo la acción | Pregunta corta + monigote con expresión exagerada + icono (cerebro, corazón…) |
| **Prioridad** | 1.º: arrancar y aprender con 8–10 vídeos | 2.º | 3.º |

Reglas para que los canales no parezcan copias de sus referencias:
- Personaje o mascota con un rasgo propio (color de ropa, accesorio).
- Guion original: usar los vídeos de referencia solo para temas y estructura, nunca reescribir su guion.
- Imágenes, fotos y capturas reales: solo de dominio público o con licencia libre comprobada.

## Investigación de nichos (2 dic 2026)

Muestra: los 15 primeros resultados de búsqueda en YouTube por formato (visitas totales de cada vídeo).

| Formato buscado | Mediana de visitas | Vídeos >1M de 15 | Quién gana |
|---|---|---|---|
| **"How long would you survive in…"** | **1,67M** | **9** | Muchos canales distintos, también **pequeños** (Fossil 13,8M, Joe Bartolozzi 5,5M, BeyondTheBlue 3,9M): **el formato funciona solo** |
| "What did ancient humans do…" | 0,59M | 5 | Kurzgesagt 24M, **Ink Explainer 19,5M**, Zenn 8,2M |
| "Myths that turned out to be true" | 0,76M | 6 | Kelevin y otros |
| "What happens to your body if you stop…" | 0,45M | 6 | Dominado por canales grandes (The Infographics Show, Insider) |
| "Why do we procrastinate" (psicología) | 0,29M | 6 | TED-Ed y animadores |
| "Daily life in ancient Rome" | 0,27M | 3 | Pocos dominan |
| Dinero con monigotes ("why lottery winners go broke", "how rich people think") | baja | 0–1 | Solo The Infographics Show (9,6M); los canales pequeños de dinero animado **apenas tienen visitas** |

**Conclusiones:**
1. **El formato más fuerte para un canal nuevo es la supervivencia hipotética** ("¿Cuánto durarías en…?"): mediana de 1,7M y lo hacen viral canales pequeños, no solo los gigantes.
2. **La vida de los humanos del pasado** ("¿qué hacían cuando…?") es el otro gran filón: es el nicho exacto de Ink.
3. **Dinero animado:** paga mejor por visita (RPM alto), pero en formato monigote los canales pequeños apenas consiguen visitas. Si se mantiene, tiene que ir con el gancho de humor y "lado oscuro" de Kelevin, no como consejos.

**Propuesta revisada:**
- Canal 1 (estilo Ink): **"Humanos del pasado"**: vida cotidiana y supervivencia en la prehistoria y la historia ("What did ancient humans do when…", "Your entire life as a…").
- Canal 2 (estilo Kelevin): **dinero con humor** ("Rich people who lost everything", "Money myths that turned out true"). Es el más arriesgado en visitas, pero el mejor en RPM.
- Canal 3 (estilo propio): **"¿Cuánto sobrevivirías…?"**: escenarios de supervivencia (en cada era, en el océano profundo, en Marte, sin dormir, sin agua…). Absorbe el nicho de cuerpo humano y ciencia, porque explica qué le pasa a tu cuerpo en cada situación.
