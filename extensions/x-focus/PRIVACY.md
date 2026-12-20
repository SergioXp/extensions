# Privacidad de X Focus / X Focus Privacy Policy

Última revisión / Last reviewed: 20 de diciembre de 2026 · Versión / Version: 1.3.1

Política publicada: <https://sergioxp.github.io/extensions/privacy/x-focus.html>

## Español

X Focus solo oculta las barras laterales de X. No recoge, transmite ni vende datos. No tiene servidores, cuentas, analítica, telemetría ni publicidad. Esta política se aplica a X Focus en **Microsoft Edge (build Chromium)**. El build de Gecko (Firefox y Zen) tiene el mismo comportamiento y usa las mismas reglas.

- Guarda en `chrome.storage.local` las preferencias de diseño (barra izquierda, barra derecha y ancho de la columna central) bajo `xf-state-v1` y los avisos locales de crecimiento (bienvenida vista y aviso de reseña descartado).
- No guarda posts, mensajes, búsquedas, imágenes, cookies ni datos de la cuenta.
- No hace peticiones de red ni se conecta a servidores de X, de terceros o propios. No lee el contenido del timeline: solo consulta selectores de estructura para ocultar columnas y medir su ancho.
- El content script se ejecuta únicamente en `x.com` y `twitter.com` para ocultar o mostrar las columnas laterales. Declara un solo permiso, `storage`, para recordar las preferencias y los avisos locales.
- Al desinstalar la extensión, el navegador borra sus datos locales. No hay copia en ningún servidor.

Contacto y soporte: <https://github.com/SergioXp/extensions/issues>.

## English

X Focus only hides the X sidebars. It collects, transmits and sells no data. It has no servers, accounts, analytics, telemetry or advertising. This policy applies to X Focus in **Microsoft Edge (Chromium build)**. The Gecko build (Firefox and Zen) has the same behavior and follows the same rules.

- It stores layout preferences (left sidebar, right sidebar and central column width) under `xf-state-v1` and local growth notices (welcome seen and review prompt dismissed) in `chrome.storage.local`.
- It stores no posts, messages, searches, images, cookies or account data.
- It makes no network requests and connects to no X, third-party or project servers. It does not read timeline content: it only queries structural selectors to hide columns and measure their width.
- The content script runs only on `x.com` and `twitter.com` to hide or show the sidebars. It declares a single permission, `storage`, to remember preferences and local notices.
- Uninstalling the extension makes the browser remove its local data. There is no copy on any server.

Contact and support: <https://github.com/SergioXp/extensions/issues>.
