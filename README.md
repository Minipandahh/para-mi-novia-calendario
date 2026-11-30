# Un océano de luz — GitHub Pages

## Primera publicación (solo la entrada)
Sube `index.html`, `.nojekyll`, `css/entrada.css` y `js/entrada.js` conservando las carpetas. En Settings → Pages selecciona Deploy from a branch, main y /(root).

## Publicación del calendario
Cuando esté listo y sean las 12:00 a. m. del 1 de diciembre de 2026 (hora de República Dominicana) o después, sube `calendario.html`, `css/calendario.css`, `js/bloqueo.js`, `js/sorpresas.js` y `js/calendario.js`. La entrada consulta cada cinco segundos si el calendario existe después de medianoche.

## Organización
- `css/`: estilos separados de cada página.
- `js/entrada.js`: cuenta regresiva y apertura.
- `js/bloqueo.js`: redirección antes de la fecha.
- `js/sorpresas.js`: textos de las 24 sorpresas.
- `js/calendario.js`: interacción y desbloqueo diario.

## Limitación
GitHub Pages es estático. El reloj se basa en el dispositivo y el código publicado es público. No subas los archivos del calendario ni las sorpresas hasta el momento en que quieras que sean accesibles. El desbloqueo diario es visual, no cifrado. Las imágenes SVG forman parte del HTML.
