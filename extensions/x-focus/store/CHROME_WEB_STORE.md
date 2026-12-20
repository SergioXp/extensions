# Chrome Web Store · X Focus — Hide X Sidebars 1.3.1

Fuente de verdad de la ficha de Chrome. Versión del paquete: **1.3.1**.

- Estado en Chrome: Sin ficha en Chrome Web Store (límite de 3 publicaciones de la cuenta). Hay ZIP de Chromium listo para Edge y para GitHub Releases.
- Estado en AMO: la 1.3.0 está publicada en AMO; la 1.3.1 está lista para subir. Confirmar estado en AMO.
- Ficha de AMO: [`AMO_LISTING.md`](AMO_LISTING.md) · Ficha de Edge: [`EDGE_LISTING.md`](EDGE_LISTING.md)
- Ficha pública de Chrome: no hay (sin plaza por el límite de 3 publicaciones).
- Landing: <https://sergioxp.github.io/extensions/> · Política de privacidad: <https://sergioxp.github.io/extensions/privacy/x-focus.html>
- Soporte: <https://github.com/SergioXp/extensions/issues> · sergiogonzalezhidalgo@gmail.com
- Paquete Chromium: `dist/x-focus-chromium-1.3.1.zip` (se genera con `./tools/package-browsers.sh`).
- Capturas: 5 capturas 1280×800 en `store/screenshots/`.

## 1. Campos de la ficha (EN)

| Campo | Límite | Valor | Caracteres |
| --- | --- | --- | --- |
| Nombre | 75 | X Focus — Hide X Sidebars | 25 |
| Resumen | 132 | Hide both X sidebars and keep only the timeline, at 75%, 100% or your own width. No network requests, no tracking. | 114 |

### Descripción (EN)

```text
You want to read X without the left and right sidebars taking space. X Focus hides both X sidebars and keeps only the timeline, at 75%, 100% or your own width. No network requests, no tracking.

What it does:
- Hide the left sidebar, the right sidebar or both.
- Keep only the timeline at 75%, 100% or a custom width.
- Switch layout from a small menu on the page.
- Remember your choice locally in the browser.
- Run only on x.com and twitter.com with zero network requests.
- Make no tracking calls and collect no analytics.

How it works: it runs only on x.com and twitter.com pages. It hides the sidebars with CSS and reads the page structure to size the timeline. It makes no network requests, reads no timeline content, and has no backend, account, telemetry or analytics. Everything it saves stays in your browser.

Permissions in plain language:
- **storage** — Saves your layout preferences and local growth flags (onboarding seen, review dismissed) in this browser only. It is never synced to a server.
- **Access to x.com and twitter.com** — Runs only on X pages to hide the sidebars. It makes no network requests and reads no timeline content.

Links:
- Landing: https://sergioxp.github.io/extensions/

Not affiliated with X Corp.
```
(1242 caracteres; límite 10.000)

## 2. Campos de la ficha (ES)

| Campo | Límite | Valor | Caracteres |
| --- | --- | --- | --- |
| Nombre | 75 | X Focus — Ocultar barras de X | 29 |
| Resumen | 132 | Oculta las dos barras laterales de X y deja solo el timeline, al 75 %, 100 % o el ancho que elijas. Sin red ni rastreo. | 119 |

### Descripción (ES)

```text
Quieres leer X sin que las barras laterales izquierda y derecha ocupen espacio. X Focus oculta las dos barras laterales de X y deja solo el timeline, al 75 %, 100 % o el ancho que elijas. Sin peticiones de red ni rastreo.

Qué hace:
- Oculta la barra lateral izquierda, la derecha o ambas.
- Deja solo el timeline al 75 %, 100 % o un ancho personalizado.
- Cambia el diseño desde un menú pequeño en la página.
- Recuerda tu elección localmente en el navegador.
- Se ejecuta solo en x.com y twitter.com sin peticiones de red.
- No hace rastreo ni recoge analíticas.

Cómo funciona: se ejecuta solo en páginas de x.com y twitter.com. Oculta las barras laterales con CSS y lee la estructura de la página para ajustar el ancho del timeline. No hace peticiones de red, no lee el contenido del timeline y no tiene backend, cuenta, telemetría ni analíticas. Todo lo que guarda se queda en tu navegador.

Permisos en lenguaje llano:
- **storage** — Guarda tus preferencias de diseño y avisos locales de crecimiento (onboarding visto, reseña descartada) solo en este navegador. Nunca se envía a un servidor.
- **Acceso a x.com y twitter.com** — Se ejecuta solo en páginas de X para ocultar las barras laterales. No hace peticiones de red ni lee el contenido del timeline.

Enlaces:
- Landing: https://sergioxp.github.io/extensions/

No está afiliada a X Corp.
```
(1350 caracteres; límite 10.000)

## 3. Datos de la ficha

| Campo | Valor |
| --- | --- |
| Categoría | Productivity |
| Idioma principal | Español (con ficha EN completa lista para copiar) |
| Página de la extensión | https://sergioxp.github.io/extensions/ |
| URL de soporte | https://github.com/SergioXp/extensions/issues |
| Correo de soporte | sergiogonzalezhidalgo@gmail.com |
| Política de privacidad | https://sergioxp.github.io/extensions/privacy/x-focus.html |
| Permisos | storage + acceso a x.com y twitter.com (content script) |
| Pago / compras | No |
| Prácticas de datos | Solo oculta las barras laterales de X; guarda preferencias y avisos locales en storage.local; sin peticiones de red, cookies, backend, cuentas ni telemetría; no se venden ni comparten datos |

### Permisos en lenguaje llano (EN)

- **storage** — Saves your layout preferences and local growth flags (onboarding seen, review dismissed) in this browser only. It is never synced to a server.
- **Access to x.com and twitter.com** — Runs only on X pages to hide the sidebars. It makes no network requests and reads no timeline content.

### Permisos en lenguaje llano (ES)

- **storage** — Guarda tus preferencias de diseño y avisos locales de crecimiento (onboarding visto, reseña descartada) solo en este navegador. Nunca se envía a un servidor.
- **Acceso a x.com y twitter.com** — Se ejecuta solo en páginas de X para ocultar las barras laterales. No hace peticiones de red ni lee el contenido del timeline.

## 4. Uso de esta ficha

1. X Focus no tiene ficha en Chrome Web Store por el límite de 3 publicaciones de la cuenta. El ZIP de Chromium se usa para Microsoft Edge y GitHub Releases.
2. Generar el paquete: `./tools/package-browsers.sh`. Comprobar que el ZIP lleva `manifest.json` en la raíz y la versión 1.3.1.
3. Para el envío a Edge, usar [`EDGE_LISTING.md`](EDGE_LISTING.md); para AMO, [`AMO_LISTING.md`](AMO_LISTING.md).
4. No publicar desde este repositorio: el envío y la publicación los hace Sergio.
