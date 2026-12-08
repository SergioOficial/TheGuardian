# The Guardian — Monstruos Guardianes

RPG de fantasía para Android y navegador, creado con HTML, CSS y JavaScript y empaquetado con Capacitor.

## Historia: El despertar de los antiguos

En un mundo donde humanos y monstruos convivían en secreto, siete cristales conocidos como los **Sellos Guardianes** mantenían encerrado al Rey del Vacío. Durante mil años permanecieron ocultos. Una noche, el cielo se volvió rojo y los sellos comenzaron a despertar.

Sergio, un joven aprendiz que nunca había conseguido invocar un guardián, encuentra una carta negra enterrada entre las raíces de un árbol. Al tocarla escucha una voz: «Por fin... alguien capaz de escucharme». Frente a él aparece Zerath, un dragón de escamas oscuras, cuernos dorados y llamas azules: el Guardián del Abismo.

Zerath le revela que alguien ha roto el primer sello y que el Rey del Vacío está despertando. Cuando una figura encapuchada aparece en el bosque, Sergio decide no huir. Así comienza la aventura para encontrar los siete sellos y descubrir por qué Zerath lo eligió.

## Contenido jugable actual

- Primer capítulo narrativo con decisiones.
- Combate por turnos contra el Lobo de espinas.
- Ataque normal, habilidad especial, pociones y captura.
- Colección inicial de 10 criaturas originales.
- Inventario, monedas, experiencia y subida de nivel.
- Mapa con zonas bloqueadas y desbloqueadas.
- Guardado local automático mediante el navegador del dispositivo.

## Ejecutar en local

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev
```

## Compilar APK Android

```bash
npm install
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

La APK de depuración se genera en `android/app/build/outputs/apk/debug/app-debug.apk`.

También hay un flujo de GitHub Actions que compila y publica la APK como artefacto al ejecutar el workflow manualmente o al actualizar la rama principal.

## Estado

Primera versión jugable en desarrollo. La historia y las funciones se ampliarán por capítulos. No es todavía una versión final.


## Campaña con niveles descargables

El juego consulta `levels/manifest.json` en GitHub al abrir la pestaña **Campaña** y cuando se pulsa **Buscar nuevos niveles**. Los capítulos se descargan por separado y se guardan en el dispositivo para poder abrirlos sin conexión. La APK no necesita actualizarse para recibir capítulos escritos con este formato.

### Publicar un nivel nuevo

1. Crea un archivo JSON dentro de `levels/`, por ejemplo `levels/level-05.json`.
2. Usa esta estructura:

```json
{
  "id": 5,
  "title": "Título del nivel",
  "subtitle": "Subtítulo",
  "location": "Lugar",
  "story": "Texto de la historia",
  "objective": "Objetivo del jugador",
  "choices": ["Primera decisión", "Segunda decisión"],
  "completion": "Texto al completar el nivel"
}
```

3. Añade una entrada al arreglo `levels` de `levels/manifest.json`:

```json
{
  "id": 5,
  "title": "Título del nivel",
  "subtitle": "Subtítulo",
  "description": "Descripción breve",
  "file": "levels/level-05.json",
  "status": "available"
}
```

4. Haz commit de ambos archivos en `main`. Cuando los jugadores tengan internet y actualicen el catálogo, el nivel aparecerá sin reinstalar la APK.

Para anunciar contenido futuro, agrega una entrada con `"status": "development"` y `"file": null`. El juego la mostrará como **En desarrollo**. Los niveles disponibles se desbloquean en orden al completar el anterior.


## Música sin conexión

La banda sonora se genera dentro del propio juego con Web Audio API: no descarga MP3, no usa streaming y funciona sin internet. Incluye un ambiente suave y cambiante para menú/exploración y una composición más intensa para las batallas. Las notas, armonías y pequeños motivos varían durante la reproducción para evitar una repetición corta y evidente. El botón **♫ Música** permite activarla o silenciarla; por las restricciones de audio de Android y los navegadores, se inicia después de que el jugador la active.
