# Registro de mantenimiento

Revisión automática dos veces al día. Aquí solo se anotan los días en que se corrigió algo o se detectó un problema.

| Fecha | Qué pasó | Qué se hizo |
|---|---|---|
| 26/11/2026 | Publicación inicial | Web, app de Android (Capacitor 8, API 36) e iPhone (Xcode 26) preparadas en GitHub Actions. |
| 28/11/2026 | Al abrir un plazo guardado de una notificación electrónica sin abrir, la casilla se marcaba pero el texto de la fecha seguía diciendo «Día en que recibiste la notificación» (y al revés). | `app.js` actualiza el texto también al abrir un plazo guardado. Nueva comprobación en `test/visual.pasos.mjs`. |
| 01/12/2026 | Fallo menor detectado en «Puentes» con la casilla «Trabajo los sábados»: `festivos.js` no guarda los festivos que caen en sábado (a propósito, porque para los plazos el sábado ya es inhábil). Por eso, para quien trabaja los sábados, la app no sabe que el sábado 1 de mayo y el sábado 25 de diciembre de 2027 (ni los autonómicos que caigan en sábado) son fiesta, y no los cuenta como días libres. Los plazos no se ven afectados. | No se ha tocado el código: arreglarlo bien exige añadir los festivos en sábado de cada comunidad, contrastados con el BOE, y cambiar la regla de los datos y su prueba. Pendiente de que Daniel decida si se arregla. |
