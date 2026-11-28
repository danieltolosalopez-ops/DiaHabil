# Registro de mantenimiento

Revisión automática dos veces al día. Aquí solo se anotan los días en que se corrigió algo o se detectó un problema.

| Fecha | Qué pasó | Qué se hizo |
|---|---|---|
| 26/11/2026 | Publicación inicial | Web, app de Android (Capacitor 8, API 36) e iPhone (Xcode 26) preparadas en GitHub Actions. |
| 28/11/2026 | Al abrir un plazo guardado de una notificación electrónica sin abrir, la casilla se marcaba pero el texto de la fecha seguía diciendo «Día en que recibiste la notificación» (y al revés). | `app.js` actualiza el texto también al abrir un plazo guardado. Nueva comprobación en `test/visual.pasos.mjs`. |
