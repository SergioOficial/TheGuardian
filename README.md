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
