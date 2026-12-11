# Motor de Shorts SoyBalba

Animación 100 % por código (canvas 2D) + voz edge-tts + música y efectos sintetizados.

1. `python3 scripts.py` → genera `jobs.json` con los guiones.
2. En el PC: `python tts.py jobs.json out` (edge-tts, gratis, con tiempos por palabra) y copiar `out/` a `voz/`.
3. `python3 assemble.py` → une las frases, recorta silencios y crea `build/<vid>.json` (línea de tiempo).
4. `./make.sh <vid> bouncy|tender` → renderiza (Playwright + ffmpeg), mezcla audio y saca `out/<vid>.mp4`.

Escenas: `eng/scenes/f1*.js` (¿Qué pasaría si…?), `f2*.js` (Dato inútil), `f3*.js` (En este pueblo…).
Necesita `npm i @fontsource/lilita-one @fontsource/baloo-2` en `eng/`.

## Motor 3D (estilo "personajes 2D en escenarios 3D", dic-2026)

Inspirado en el vídeo de referencia de Álvaro: escenarios low-poly en 3D (Three.js) con luz suave y sombras,
personajes 2D (cabeza blanca redonda, cuerpo de judía, brazos y piernas de palo) como recortes que miran a cámara,
cámara siempre en movimiento, cortes cada 1,5-3 s, subtítulos blancos de 2-3 palabras, tarjetas tipo póster (mapas,
indicadores), flechas rojas, globos de pensamiento, nubes de polvo y desenfoque de movimiento en planos rápidos.

1. Voz: ElevenLabs (voz "Juanjo" 30jLfQdV8RTduXvosh02, modelo eleven_v4) → `voz3d/<vid>_*.mp3` y tiempos por palabra `voz3d/<vid>_words.json` (transcripción scribe).
2. Escenas: `eng3d/scenes/<vid>.js` (planos sincronizados con palabras vía `wordT(/regex/, n)`); decorados en `eng3d/sets*.js`; personaje en `eng3d/bean.js`.
3. `cd eng3d && node render3d.js <vid> [--preview 1,5,9]` (necesita `npm i three` en `eng/`).
4. `python3 mix3d.py <vid>` → `out/<vid>.mp4` (voz + música suave + SFX).

Estructura de guion: 0-3 s gancho (habla del espectador) · 3-10 s "regalito" (adelanta el resultado) · 10-30 s info sin soltar la intriga · ~30-38 s 2º gancho fuerte · desarrollo · cierre con pregunta/votación.
