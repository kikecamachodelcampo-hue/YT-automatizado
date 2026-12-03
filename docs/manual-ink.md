# Manual de producción: canales de animación divulgativa virales (Ink Explainer, Kelevin…)

Documento vivo: se amplía con cada vídeo de referencia analizado.

Vídeos analizados:
1. *How Long Would You Survive in Every Era of Earth?* (aY9gD8_wQs4): miniatura y storyboard.
2. *Your Entire Life as an Ancient Human* (m10wP37tWp4): miniatura y storyboard.
3. *What Did Ancient Humans Do When It Rained All Week?* (SD7XyG2wd1k): miniatura, storyboard y **transcripción completa**.
4. *Why Are We the Only Human Species Left?* (OCr6NteWSQ8): miniatura, storyboard (100 fotogramas) y **transcripción completa**.
5. *Historical Myths That Turned Out To Be Real*, de **Kelevin** (tJLOLp_6klg): miniatura, storyboard y transcripción completa.
6. *Great People Who Weren't Good People*, de **Kelevin** (qgWAhuNiH6w): miniatura, storyboard y transcripción completa.

Herramienta: `python3 -I pipeline/tools/analyze_ref.py <url> <carpeta>` descarga transcripción, miniatura y storyboard de cualquier vídeo de referencia.

---

## 1. Números clave (vídeo 3)

| Dato | Valor |
|---|---|
| Duración | 11:36 |
| Palabras | ~2.400 |
| Velocidad de narración | **~208 palabras/min** (rápida, sin pausas largas) |
| Cambio de imagen | aproximadamente **cada 3–5 s**, unas 150–200 imágenes por vídeo |
| Proporción de tipos de escena (muestra de 36 fotogramas) | ~65 % ilustración con personajes y fondo · ~20 % tarjeta blanca de texto o diagrama · ~15 % mapa |

→ Para nuestros vídeos: guion de **2.000–2.500 palabras para 10–12 min** y voz a velocidad **1,1–1,2** (Kokoro a 1,0 va más lenta).

## 2. Estructura del guion (patrón que se repite)

1. **Gancho en segunda persona (0:00–0:45).** "Imagine you haven't eaten in 2 days…". Pone al espectador *dentro* de una situación concreta y sensorial, con detalles físicos (huellas, ruta, barro, tobillo torcido) y una escalada de tensión: lluvia → no puedes cazar → el río sube → el fuego se apaga. Cierra con una frase corta y contundente: **"You're not bored. You're trapped."**
2. **Tesis (0:43).** "For most of human history, rain wasn't an inconvenience, it was a crisis." Promete que la respuesta importa más de lo que parece.
3. **Contraste con hoy (0:52).** Tú en el sofá con Netflix, café y manta, frente a un humano de hace 50.000 años. El espectador se identifica.
4. **Lista numerada de peligros (1:16).** "Could kill you in three different ways": frío, inundación, depredadores. Cada uno con **un dato concreto y una prueba** ("un humano mojado pierde calor 25 veces más rápido", sedimentos de inundación en cuevas, cráneos con marcas de dientes de leopardo).
5. **Desarrollo por bloques, con transiciones que reenganchan.** "And here's why that was so terrifying…", "Now, here's where it gets really interesting…", "But here's where the story takes a turn that nobody expects…". Cada bloque es una actividad (fuego → herramientas → cuerda → camas → arte → cultura).
6. **Evidencia con nombres propios.** Yacimientos (Blombos, Sibudu, Chauvet, Hohle Fels), cifras (100.000 años, 61.000 años), personajes (Ötzi) y estudios (Polly Wiessner, 2014). Da autoridad y hace que parezca "aprendí algo de verdad".
7. **Giro emocional y gran idea.** "Rain didn't just create art. It might have created culture itself."
8. **Cierre recapitulativo con anáfora.** "They kept the fire alive. They made the tools… They sewed… They twisted…" Vuelve al gancho inicial (huellas perfectas en el barro) y termina con una moraleja que conecta con el espectador: "you don't get bored. You get creative, and that might be the single biggest reason we're still here."

**Recursos de estilo:** frases cortas, segunda persona constante, preguntas retóricas ("So, what do you do?"), concreción física, una cifra o nombre propio cada 20–30 s, y matices honestos ("we can't prove that… but the logic holds together"), que dan credibilidad.

## 3. Lenguaje visual

**Personajes**
- Cabeza blanca redonda grande, brazos y piernas de palo **finos**, manos pequeñas.
- Cavernícola: pelo castaño **alborotado de mechones**, túnica de piel con **textura de pelo** y bordes dentados, un hombro al aire.
- Mujer: pelo largo y despeinado. Anciano: pelo gris. Niños: mismo diseño a menor tamaño.
- Moderno: figura de palo sin ropa o con camiseta azul, en casa (sofá, manta amarilla, taza).
- **Expresiones muy trabajadas:** ojeras y párpados caídos (cansancio), cejas levantadas y boca ondulada (frío y miedo), lágrimas o gotas de sudor, ojos cerrados con sonrisa (relax), boca abierta señalando (explicar), **mirada de reojo** (miniatura).
- Gestos: abrazarse temblando con líneas de vibración, encorvado mirando al suelo, sentado con las piernas cruzadas trabajando, señalando con el índice.

**Fondos (ilustración)**
- Encuadres de cine: plano general (sabana con manadas al fondo), **plano detalle** (pies descalzos sobre rocas mojadas, gotas en el barro con huellas) y **plano desde dentro de la cueva** mirando hacia la lluvia, con la boca de la cueva como marco.
- Luz: hoguera con resplandor naranja, cueva oscura frente al exterior azul y gris, lluvia con salpicaduras, nubes de tormenta en capas.
- Texturas: roca, pelo, paja y agua con trazo de tinta y relleno con matices (no planos).

**Tarjetas y diagramas (fondo blanco)**
- Titular en mayúsculas manuscritas gruesas ("RAIN COULD KILL YOU IN 3 DIFFERENT WAYS") con **iconos de color** debajo (copo, ola, gato).
- Comparaciones lado a lado con línea discontinua: DRY 1x frente a WET **25x** (cifra en rojo), y "NOT LIKE THIS ❌ / LIKE THIS ✅".
- Línea temporal THEN–NOW, cadenas de personas con flechas (transmisión oral 7.000 años → hoy).
- Etiquetas con flecha sobre objetos ("Bone tool – for stirring and applying").

**Mapas**
- Continente beige sobre mar azul claro, chincheta roja y etiqueta manuscrita (Blombos Cave, Abri du Maras). Rutas con flechas discontinuas.

**Miniatura**
- 2–3 palabras enormes en blanco con contorno ("RAINED ALL WEEK", "AT AGE 12?"), la escena más dramática o emotiva y el protagonista mirando a cámara con expresión exagerada.

## 4. Vídeo 4: el formato "lista de capítulos" y el narrador sobre fondo blanco

**Números:** 1.537 palabras, 8:04 min, **~191 palabras/min**, una imagen cada ~4,8 s (unas 100 imágenes).

**Estructura (otra fórmula viral, distinta de la del vídeo 3):**
1. **Apertura con misterio, no en segunda persona.** "For most of human history, we were not alone." Enseguida, **adelanta lo más raro** del vídeo como cebo: una especie de 1 metro de altura y otra conocida solo por *un hueso de un dedo*.
2. **Pregunta abierta** que el vídeo promete responder: "What happened to everyone else?". Además **desmiente la respuesta fácil** ("not because we were the strongest, or the smartest").
3. **Un capítulo por elemento** (Homo erectus → neandertales → denisovanos → Homo floresiensis), cada uno con el mismo mini-arco:
   presentación → lo impresionante que eran (con cifras y comparaciones: "nuestra historia entera es una nota al pie al lado de la suya") → el giro de su declive → frase final seca ("Homo erectus was gone.").
4. **Rompe un tópico** en cada capítulo ("neandertales = brutos" → "su cerebro era algo más grande que el nuestro"; lesiones "como jinetes de rodeo").
5. **Respuesta final en dos tiempos:** desmonta la respuesta obvia (la inteligencia), da la respuesta matizada (redes que comparten conocimiento) y añade humildad ("we weren't destined to be the last one standing. We just happened to be.").
6. **Cierre en espejo:** repite la frase del principio cambiada: "For most of human history, we were just one branch… Now, we're the only one left."

**Lenguaje visual nuevo:**
- **Narrador de palo sobre fondo blanco**, aproximadamente **1 de cada 4 imágenes**. Una figura sola y sin ropa que levanta el dedo, se encoge de hombros o señala, con una **nota manuscrita** al lado ("But as a living population", "100,000 to 60,000 years ago"). Sirve de puente entre ideas y es **muy barata de producir**.
- Escenas de "científicos": bata blanca, lupa, microscopio, mesa con huesos, pantalla de ADN y bocadillos de diálogo con humor ("Just rocks!" / "No, ancient fossil!").
- Objetos aislados sobre blanco (hacha de mano frente a cuchillo de carnicero, huesos y dientes sobre una mesa) y **comparaciones de tamaño** con regla.
- Mapas antiguos tipo pergamino y mapas de línea con figuritas encima.
- Infografías metáfora: el árbol genealógico con figuras en las ramas, el camino de huellas que lleva hasta una ciudad, un pergamino largo con la "vida" de Homo erectus.
- Siluetas negras para lo desconocido (el denisovano del que no sabemos su aspecto).
- **Miniatura:** personaje central confundido con los brazos abiertos, rodeado de las otras especies, que **miran fijamente a cámara**; texto amarillo de 2 palabras ("Why Us?").

## 5. Patrones virales comunes (vídeos 3 y 4)

- **Título en forma de pregunta** que todo el mundo se ha hecho alguna vez ("What did…", "Why are we…").
- **Miniatura:** 2–3 palabras, una emoción clara en la cara del protagonista y una escena que se entiende en 1 segundo.
- **Los primeros 30 segundos** ponen sobre la mesa el misterio y el cebo de lo más raro que se verá.
- **Reenganche cada 45–60 s** con frases de transición ("here's where it gets interesting", "Now, let's talk about…").
- **Un dato concreto o nombre propio cada 20–30 s.**
- **Final en espejo** con la frase del principio, más una moraleja sobre *nosotros*.
- Tono: divulgativo, serio pero cercano, con humor visual (no verbal) en las imágenes.

## 6. Vídeo 5: Kelevin, el modelo "humor + mascota"

**Números:** 2.815 palabras, 14:30 min, **~194 palabras/min**, unos 8 temas (formato lista).

**Guion: tono totalmente distinto al de Ink.**
- **Narrador con personalidad**: sarcástico y coloquial ("Bro", "Sick.", "RIP, bro", "Just vibes."). Mete **un chiste cada 2–4 frases**, a menudo una **réplica al propio dato** ("sank in like butter, which seems like the opposite point to what he was trying to make").
- **Estructura de cada mito:** lo que todo el mundo cree ("Obviously fake, right?") → "Well, Italy has a real one." → historia con **personajes y fechas** → **la prueba** (análisis de metal de 2001, radar, documentos: "receipts") → remate cómico.
- **Rompe la cuarta pared:** habla con el espectador ("Oh, obviously, I knew that, you say. False."), se corrige en directo ("I lied."; "Was Pompeii before that? No…").
- **Llamada a suscribirse escondida en un chiste** dentro del primer tema ("You'll have a better chance of pulling it out if you subscribe.") y un cierre que **manda a otro vídeo** ("if you like this video, you'll like this one even more").
- Datos igual de concretos que en Ink (1180, Wang Yirong 1899, Hōkūleʻa 1976, 33 días), pero contados como **anécdota**.

**Visual: mucho más sencillo que Ink, y aun así viral.**
- **Mascota fija**: monigote con **sombrero amarillo**, presente en casi todas las escenas como "guía" que mira, reacciona o comenta. Es su sello de marca.
- Dibujo **plano y simple** (colinas verdes, cielo, interiores básicos), con personajes de época (caballero, emperador, ángel) dibujados por encima.
- Mezcla con **material real**: fotos (la espada en la roca, cráneos), cuadros históricos, capturas de Wikipedia o de artículos con la frase subrayada, mapas reales.
- **Tarjeta de capítulo** en blanco con el título en negrita minúscula ("sword in stone", "Cyclops").
- Rótulos grandes en blanco sobre la imagen ("Tiny doses do work", "walked up the") y **bocadillos** con chistes ("watch this!", "nooo..").
- Cambios de plano muy rápidos sobre el mismo fondo (zoom a la cara de la mascota para la reacción).
- **Miniatura:** 2 palabras gigantes en negro sobre fondo claro ("true myths") y la mascota haciendo la acción icónica (sacar la espada).

**Por qué importa para nosotros:** demuestra que **no hace falta la calidad de ilustración de Ink** para tener millones de visitas. Lo que engancha es el **guion (humor + datos sorprendentes)** y una **mascota reconocible**. Este estilo es casi **100 % reproducible con código**: mascota, fondos simples, tarjetas y rótulos. Las fotos y documentos reales tendrían que ser de dominio público (por ejemplo, Wikimedia Commons con licencia libre), y siempre hay que comprobar la licencia de cada uno.

## 7. Vídeo 6: Kelevin, la fórmula "el lado oscuro de los ídolos"

**Números:** 2.774 palabras, 15:40 min, **~177 palabras/min** (más pausado que Ink). Es un vídeo más antiguo del canal: confirma que la fórmula de humor + mascota funciona desde el principio.

**Guion**
- **Premisa contraintuitiva:** gente a la que todos admiran (Dr. Seuss, Einstein, Churchill, Walt Disney…) y su lado feo. La **disonancia** ("el de *Green Eggs and Ham*…") es el gancho.
- **Arranca sin introducción**: "great people who did some not so great things… first up, Doctor Seuss". Cero segundos perdidos.
- **Estructura de cada personaje:** por qué lo admiramos (1 frase) → "but here's the thing" → 2–3 hechos concretos con fecha o nombre (la carta de condiciones de Einstein a Mileva, la hambruna de Bengala de 1943, la huelga de animadores de 1941) → **chiste sarcástico tras cada hecho** ("nothing says marital bliss like a man too busy for affection but very concerned about dusting") → **cierre irónico que conecta con su obra famosa** ("a person's a person, no matter how small"; "for his workers this could not have been further from a fairy tale ending").
- Matices para no pasarse: "some historians believe…", "was it personal growth or PR? We'll never know". **Importante en temas de personas reales:** solo hechos documentados, matizar lo dudoso y no inventar.
- **Final:** CTA directo y con gracia: "YouTube thinks that you'll like this video next, so click it. Also subscribe."

**Visual (aún más sencillo que el vídeo 5)**
- Monigotes muy básicos: cabeza, pelo y palos, a veces con bigote o gafas para identificar al personaje.
- Fondos de **habitación plana**: pared de color o con papel pintado + suelo; sala de juicio, despacho, campo verde.
- La **mascota del sombrero** aparece sobre blanco junto a una **foto real** del personaje y su nombre en negrita ("GANDHI"), o junto a la **portada de un libro** como fuente.
- Bocadillos y carteles con chiste ("Do it!", "AC is Dangerous!").
- **Miniatura:** mascota + **2 caricaturas detalladas** de los famosos con cara seria + texto negro enorme "Worse Than You Think". Es la única pieza muy trabajada; el vídeo en sí es sencillísimo.

**Lecciones para el canal de dinero (estilo Kelevin):** la misma fórmula sirve tal cual. Por ejemplo, "Rich People Who Lost Everything", "Famous Billionaires' Worst Money Decisions", "Money Myths That Turned Out True". Personas o mitos conocidos → el dato sorprendente → chiste → cierre irónico.

## 8. El nicho "¿Cuánto sobrevivirías…?" (canal 3)

Analizados: *How Long You'd Last in Every Prehistoric Era* (Fossil, 13,8M, transcripción + storyboard) y *How Long Would You Survive in Every Era of Earth?* (Ink, 1,7M, transcripción completa).

**Fórmula común**
1. **Premisa de juego** en los primeros 20 s: una máquina del tiempo atascada o rota. En la versión de Ink, *solo avanza cuando estás a punto de morir*, lo que encadena las etapas con tensión.
2. **Reglas claras**: "just you, no tools, no equipment", "only the clothes you're wearing". El espectador juega mentalmente.
3. **Marcador repetido**: "You lasted 2 minutes" (Ink) o una tier list S/A/B… (Fossil). Da ritmo y ganas de ver la siguiente etapa.
4. **La misma lista de comprobación en cada etapa**: ¿puedes respirar (oxígeno %)? ¿temperatura? ¿agua potable? ¿comida (calorías concretas: "trilobites de 30 calorías cada uno")? ¿depredadores? → veredicto.
5. **Cebo de final**: "the best stop of all is the last place you'd expect" o "there's something smaller that is scarier" (otros humanos).
6. **Cierre con moraleja** (Ink): "you survived because there were other people there… they're the only reason you're still here".

**Visual:** Fossil apenas usa animación propia (paleoarte, mapas, % en grande, siluetas para comparar tamaños, tier list). Es decir: **en este nicho el formato importa más que la calidad de imagen**.

**Saturación (búsqueda del 2 dic 2026):**
- "Every prehistoric era / every era of Earth" → **saturado**. Las copias de canales pequeños con el mismo título tienen **cero vídeos >1M de 12**. **Copiar el título no funciona.**
- Vida medieval ("survive in medieval times") → **8 de 12 >1M**, con canales variados (Premodernist 7M, MedievalMadness 3,9M).
- Morir en cada planeta → 8 de 12 >1M (The Paint Explainer, monigotes, 13,3M).
- "How long would you survive without / drinking only ___" → 11 de 12 >1M (WatchData, comparaciones).
- Roma antigua → 1 de 12 (aún poco explotado; "Why You Wouldn't Survive The Roman Empire", 2,4M).

**Decisión para el primer vídeo:** mismo formato con un escenario con demanda demostrada y sin copias en estilo monigote → **"How Long Would You Survive as a Medieval Peasant?"**. Historia en 2.ª persona (despiertas en una aldea de 1347), marcador "You lasted…" por etapas (primer día, agua, comida, el señor feudal, el invierno, la peste…) y cierre con moraleja. Saga posible: Roma antigua, Egipto, Vikingos, Revolución Industrial…

## 9. Cómo lo replicamos

| Tipo de escena | Cómo | Coste |
|---|---|---|
| Narrador sobre fondo blanco con nota manuscrita (~25 % del vídeo) | Código (plantilla) | 0 $ |
| Tarjetas, diagramas, comparaciones, líneas temporales | Código (plantillas) | 0 $ |
| Mapas | Código (formas de países) + chincheta y etiqueta | 0 $ |
| Ilustraciones con personajes, luz y texturas | Generador de imágenes con IA + **hoja de personaje propia** como referencia para mantener la coherencia | ~0,02–0,04 $/imagen |

Su nivel de ilustración (texturas, luz de hoguera, lluvia, expresiones finas) **es de IA**: con código se acerca, pero no se iguala. La vía profesional es la mixta.

## 10. Día 2: miniaturas de Ink Explainer / Ink Story (solo miniatura; YouTube bloqueó la transcripción y los fotogramas)

- *The Real Reason Humans Started Wearing Clothes* (UuES_JDWBIo): **su primer vídeo, 400k visitas**. La miniatura es **muy sencilla**: fondo blanco, cavernícola de palo con túnica de leopardo y pelo de pincho, cueva gris, hoguera, flecha negra y "WHY CLOTHES?" en negro, a mano. **Su primer éxito no dependió de una ilustración compleja**: le bastó un tema con mucha curiosidad y una imagen limpia.
- *Why Ancient Humans Were The Most TERRIFYING Animal Alive* (xmQk_oLVau0): primer plano de una cara exagerada (sonrisa psicópata, ojos desorbitados), sangre, cielo azul plano y texto **amarillo enorme con contorno negro** ("BORN TO KILL?").
- *What Did WW2 Soldiers Actually Do All Day?* (z4DB1tppFU8), canal hermano **Ink Story**: **mismo formato** ("What did X actually do all day?") aplicado a otra época. Soldado relajado con los ojos cerrados (contraste con "NO FIGHTING") y escena detallada al fondo.
- **Patrón:** su estilo fue evolucionando de dibujo sencillo (primer vídeo) a ilustración detallada hecha con IA (los recientes). El formato de título ganador se repite en canales nuevos.

## 11. Cómo llegaron a su nivel: el camino completo de Ink Explainer (22 vídeos, en orden)

| # | Vídeo | Visitas | Lección |
|---|---|---|---|
| 1 | The Real Reason Humans Started Wearing Clothes (6,7 min) | 0,41M | Primer vídeo: dibujo sencillo, tema de curiosidad universal → ya funcionó |
| 2–4 | IKEA Effect / early humans sick / life speeds up | 0,03–0,18M | **Probaron temas fuera del nicho y fallaron** |
| 5–11 | Alcohol, weed, only human species, travel, rain, winter | 0,8–2,0M | **Volvieron a "Ancient Humans" y encadenaron éxitos** |
| 12 | How Humans Accidentally Invented Guns | 0,09M | Otra vez fuera del nicho → fracaso |
| 14 | **What Did Ancient Humans Actually Do All Day?** | **19M** | El gran éxito llega en el vídeo 14, tras repetir su fórmula |
| 15–22 | Pleasure, predators, night, Africa, ADHD… | 0,05–1,7M | Las secuelas del gran éxito ("…do all night?") rinden mucho menos; "How long would you survive" (21 min) sí funcionó |

- **Con "Ancient Humans" en el título: mediana 0,75M. Sin esas palabras: 0,14M (5 veces menos).** → Encontrar *la palabra clave del canal* y repetirla.
- La duración creció de ~6 min a 11–21 min a medida que crecía el canal.
- Después crearon un canal hermano, **Ink Story** (II Guerra Mundial), copiando su fórmula: "POV: You Are a Soldier in WW2" (0,56M en su primer vídeo), y "What Did WW2 Soldiers Actually Do All Day?" llegó a 1,2M.

**Para nosotros:** (1) no dispersarse: todos los vídeos del canal A dentro de "historia oscura y absurda" y con una palabra clave fija en el título; (2) contar con que el gran éxito puede tardar más de 10 vídeos; (3) cuando un título funcione, reutilizar la fórmula en otra época o tema.
