# AMO (Firefox) · X Focus — Hide X Sidebars 1.3.1

Fuente de verdad de la ficha de AMO. Versión del paquete: **1.3.1**.

- Estado en AMO: Según los registros del repo, la 1.3.0 está publicada en AMO (contradice la nota inicial de la sesión, que decía que X Focus no estaba en tiendas). La 1.3.1 está lista para subir; confirmar estado en AMO.
- Ficha pública de AMO: <https://addons.mozilla.org/es-ES/firefox/addon/x-focus-hide-sidebars/>
- Ficha de Chrome: [`CHROME_WEB_STORE.md`](CHROME_WEB_STORE.md) · Ficha de Edge: [`EDGE_LISTING.md`](EDGE_LISTING.md)
- Landing: <https://sergioxp.github.io/extensions/> · Política de privacidad: <https://sergioxp.github.io/extensions/privacy/x-focus.html>
- Soporte: <https://github.com/SergioXp/salesforce-extensions/issues> · sergiogonzalezhidalgo@gmail.com
- Paquete Gecko: `dist/x-focus-gecko-1.3.1.zip` (se genera con `./tools/package-browsers.sh`; en Lens Suite, `npm run release`).
- Capturas: `store/screenshots/` (1280×800, datos ficticios).

Regla de AMO: cada número de versión se consume una sola vez en el complemento y no se puede reutilizar. No firmar esta versión por unlisted antes de subirla como listed.

## 1. Campos de la ficha (EN)

| Campo | Límite | Valor | Caracteres |
| --- | --- | --- | --- |
| Nombre | 45 (Gecko) | X Focus — Hide X Sidebars | 25 |
| Resumen | 250 | Hide both X sidebars and keep only the timeline, at 75%, 100% or your own width. No network requests, no tracking. | 114 |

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


How it works: it runs in the Salesforce tab you already have open and uses that session. It only reads what you can already see. There is no backend, no account, and no telemetry, analytics or external calls. Everything stays in your browser.

Permissions in plain language:
- **storage** — Saves your preferences and local growth flags (onboarding seen, review dismissed) in this browser only. It is never synced to a server.
- **Access to x.com and twitter.com** — Runs only on X pages to hide the sidebars. It makes no network requests and reads no timeline content.

Links:
- Landing: https://sergioxp.github.io/extensions/
- More tools from the same author:
- Lens Suite: https://sergioxp.github.io/salesforce-extensions/extensions/lens.html
- ContainerLens: https://sergioxp.github.io/salesforce-extensions/extensions/containerlens.html
- FastSalesforce: https://sergioxp.github.io/salesforce-extensions/extensions/fastsalesforce.html

Not affiliated with Salesforce, Inc. Salesforce is a trademark of Salesforce, Inc.
```
(1905 caracteres; límite 10.000)

## 2. Campos de la ficha (ES)

| Campo | Límite | Valor | Caracteres |
| --- | --- | --- | --- |
| Nombre | 45 (Gecko) | X Focus — Ocultar barras de X | 29 |
| Resumen | 250 | Oculta las dos barras laterales de X y deja solo el timeline, al 75 %, 100 % o el ancho que elijas. Sin red ni rastreo. | 119 |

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


Cómo funciona: se ejecuta en la pestaña de Salesforce que ya tienes abierta y usa esa sesión. Solo lee lo que ya puedes ver. No hay backend, ni cuenta, ni telemetría, analítica o llamadas externas. Todo se queda en tu navegador.

Permisos en lenguaje llano:
- **storage** — Guarda tus preferencias y avisos locales de crecimiento (onboarding visto, reseña descartada) solo en este navegador. Nunca se envía a un servidor.
- **Acceso a x.com y twitter.com** — Se ejecuta solo en páginas de X para ocultar las barras laterales. No hace peticiones de red ni lee el contenido del timeline.

Enlaces:
- Landing: https://sergioxp.github.io/extensions/
- Más herramientas del mismo autor:
- Lens Suite: https://sergioxp.github.io/salesforce-extensions/extensions/lens.html
- ContainerLens: https://sergioxp.github.io/salesforce-extensions/extensions/containerlens.html
- FastSalesforce: https://sergioxp.github.io/salesforce-extensions/extensions/fastsalesforce.html

No está afiliada a Salesforce, Inc. Salesforce es una marca de Salesforce, Inc.
```
(1959 caracteres; límite 10.000)

## 3. Permisos y datos

| Campo | Valor |
| --- | --- |
| Categoría | Developer Tools / Productivity |
| Licencia | Por elegir en AMO (no hay `LICENSE` en el repo) |
| Permisos | storage, siteX + acceso a x.com y twitter.com |
| Recolección de datos | `none` en `data_collection_permissions` (X Focus) o sin backend ni telemetría |
| Página de la extensión | https://sergioxp.github.io/extensions/ |
| URL de soporte | https://github.com/SergioXp/salesforce-extensions/issues |
| Política de privacidad | https://sergioxp.github.io/extensions/privacy/x-focus.html |

### Permisos en lenguaje llano (EN)

- **storage** — Saves your preferences and local growth flags (onboarding seen, review dismissed) in this browser only. It is never synced to a server.
- **Access to x.com and twitter.com** — Runs only on X pages to hide the sidebars. It makes no network requests and reads no timeline content.
- **Salesforce host access** — Runs only on *.salesforce.com, *.force.com and *.salesforce-setup.com pages you open (plus *.visualforce.com for ContainerLens). It does not run on other sites.

### Permisos en lenguaje llano (ES)

- **storage** — Guarda tus preferencias y avisos locales de crecimiento (onboarding visto, reseña descartada) solo en este navegador. Nunca se envía a un servidor.
- **Acceso a x.com y twitter.com** — Se ejecuta solo en páginas de X para ocultar las barras laterales. No hace peticiones de red ni lee el contenido del timeline.
- **Acceso a dominios de Salesforce** — Se ejecuta solo en páginas *.salesforce.com, *.force.com y *.salesforce-setup.com que abres (y *.visualforce.com en ContainerLens). No se ejecuta en otros sitios.

## 4. Pasos del envío

1. Generar el paquete: `./tools/package-browsers.sh` (Lens Suite: `npm run release`). El script ejecuta `web-ext lint` sobre el manifest de Gecko.
2. Subir `dist/x-focus-gecko-1.3.1.zip` en <https://addons.mozilla.org/developers/> como canal listed.
3. Copiar los campos EN o ES de §1–§2 y revisar la declaración de datos y permisos de §3.
4. Enviar a revisión. No publicar desde este repositorio: lo hace Sergio.
