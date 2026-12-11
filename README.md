# Un océano de luz — GitHub Pages

## Primera publicación (solo la entrada)
Sube `index.html`, `.nojekyll`, `css/entrada.css` y `js/entrada.js`, `js/ilustraciones.js`, `assets/oceano-entrada.svg` y `assets/candado.svg` conservando las carpetas. En Settings → Pages selecciona Deploy from a branch, main y /(root).

## Publicación del calendario
Cuando esté listo y sean las 12:00 a. m. del 1 de diciembre de 2026 (hora de República Dominicana) o después, sube `calendario.html`, `css/calendario.css`, `js/bloqueo.js`, `js/sorpresas.js` y `js/calendario.js` y `assets/oceano-calendario.svg`. La entrada consulta cada cinco segundos si el calendario existe después de medianoche.

## Organización
- `css/`: estilos separados de cada página.
- `js/entrada.js`: cuenta regresiva y apertura.
- `js/bloqueo.js`: redirección antes de la fecha.
- `js/sorpresas.js`: textos de las 24 sorpresas.
- `js/calendario.js`: interacción y desbloqueo diario.

## Limitación
GitHub Pages es estático. El reloj se basa en el dispositivo y el código publicado es público. No subas los archivos del calendario ni las sorpresas hasta el momento en que quieras que sean accesibles. El desbloqueo diario es visual, no cifrado. Las ilustraciones SVG están separadas en `assets/` y se cargan mediante `js/ilustraciones.js`.

## Vista previa local
Con Live Server, abre `calendario.html?preview=locked` para ver los 24 candados o `calendario.html?preview=open` para probar todas las sorpresas. Conserva tu propio `js/sorpresas.js` si ya lo personalizaste.


Día 1: edita la primera entrada de `js/sorpresas.js` para cambiar la carta. En Live Server usa `calendario.html?preview=open` para probar el sobre.


## Día 4 — aniversario
Dos perlas, carta, promesas y reproductor oficial de Spotify (requiere interacción e internet; la disponibilidad de reproducción depende de Spotify). Código y estilos separados en `js/aniversario.js` y `css/aniversario.css`; textos en `js/sorpresas.js`.
Prueba local: `calendario.html?preview=day4`.
Los candados son visuales. No publicar material privado sin permiso.

## R6 · Álbum del día 4
Tres fotos por mes y una principal en el álbum final, que contiene las siete. Controles, deslizamiento y navegación por teclado. Las fotos están comprimidas y sin metadatos. GitHub Pages expone los archivos públicos; publica las fotos únicamente con permiso.


## R8 · Día 5 — ¿Qué tanto nos conocemos?
Diez preguntas, cuatro opciones mezcladas, corrección y puntuación, recuerdos y un tesoro que se abre con cualquier puntuación. Edita preguntas y mensaje en `js/quiz5.js`. Reutiliza tres imágenes del día 4 sin duplicarlas.

## R9 · Día 6 — Un abrazo a la distancia
Dos ballenas animadas, abrazos ilimitados y cuatro cartitas editables en `js/abrazo6.js`; estilos en `css/abrazo6.css`. El contador se guarda localmente por navegador, no se transmite al autor. Reutiliza una foto del día 4 solo al recibir el primer abrazo. TEST: `calendario.html?preview=day6&gift=6`.


## R11 · Día 7 — Las 7 estrellas de mi vida
Siete estrellas aleatorias en doce escondites, mensajes acumulados y dedicatoria final. Los textos de las estrellas se editan en `js/estrellas7.js`; estilos en `css/estrellas7.css`. Reutiliza la foto principal del día 4 al completar el juego, sin duplicarla. TEST: `calendario.html?preview=day7&gift=7`.


## R12 · Día 8 — La máquina de los besitos
Ocho besitos en orden, contador local persistente en modo normal, cápsulas animadas, sonidito opcional de cápsula y dedicatoria final. Edita textos en `js/besitos8.js` y estilos en `css/besitos8.css`. Reutiliza la foto principal del día 4. Las pruebas no guardan el contador real. TEST: `calendario.html?preview=day8&gift=8`.


## R13 · Día 9 — Una cita bajo el mar
Menú interactivo con platos principales, bebidas y postres. La cuenta se genera con lo elegido y puedes editar el contenido en `js/restaurante9.js`; estilos en `css/restaurante9.css`. TEST: `calendario.html?preview=day9&gift=9`.

## R14 · Corrección
Se corrigen las cadenas multilínea del restaurante que impedían abrir los tesoros y se actualizan las referencias de caché.


## R15 · Día 10 — Tú y yo por el mundo
Pasaporte interactivo con 5 destinos, sellos guardados en localStorage y dedicatoria final. Puedes editarlo en `js/pasaporte10.js` y `css/pasaporte10.css`. TEST: `calendario.html?preview=day10&gift=10`.

## R16
Se vincula la hoja de estilos del pasaporte y se mejora su diseño móvil. No se cambian los mensajes.


## R17 · Días 11 y 12 — Festival Presidente
Regalos independientes, zona Terreno, invitaciones simbólicas en PNG y dedicatorias. Edita `js/festival11-12.js` y `css/festival11-12.css`. Las entradas no son válidas para acceso; no contienen QR ni códigos reales. TEST: `calendario.html?preview=day11&gift=11` y `calendario.html?preview=day12&gift=12`.
