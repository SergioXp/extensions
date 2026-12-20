# Microsoft Edge Add-ons · X Focus — Hide X Sidebars 1.3.1

Preparado para el envío a Microsoft Edge Add-ons. Edge acepta el mismo ZIP de Chromium y no tiene el límite de 3 publicaciones de Chrome. La cuenta de Partner Center la crea Sergio; nada de este documento se publica solo.

- Paquete para Edge: `dist/x-focus-chromium-1.3.1.zip` (el mismo ZIP de Chromium; sin `update_url` en el manifest).
- Ficha base: [`CHROME_WEB_STORE.md`](CHROME_WEB_STORE.md) · Ficha AMO: [`AMO_LISTING.md`](AMO_LISTING.md).
- Landing: <https://sergioxp.github.io/extensions/> · Política: <https://sergioxp.github.io/extensions/privacy/x-focus.html> · Soporte: <https://github.com/SergioXp/salesforce-extensions/issues> · sergiogonzalezhidalgo@gmail.com
- Capturas: 5 capturas 1280×800 en `store/screenshots/` (válidas para Edge; también se aceptan 640×480). Datos ficticios.
- Promo: `store/promo-tile-440x280.png` y `store/promo-marquee-1400x560.png` si la ficha los pide.

## 1. Ficha (EN)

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
(1905 caracteres; Edge pide entre 250 y 10.000 por idioma)

## 2. Ficha (ES)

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
(1959 caracteres; Edge pide entre 250 y 10.000 por idioma)

## 3. Notas para la certificación

- **Qué hace:** You want to read X without the left and right sidebars taking space. X Focus hides both X sidebars and keeps only the timeline, at 75%, 100% or your own width. No network requests, no tracking.
- **Solo lectura:** no modifica registros, metadatos ni configuración de Salesforce; no tiene backend ni cuentas.
- **Sin telemetría:** no hay analítica, rastreadores ni llamadas a servidores propios. Las únicas peticiones son a la API de Salesforce del dominio donde el usuario ya tiene sesión.
- **Permisos y justificación:**
- **storage** — Saves your preferences and local growth flags (onboarding seen, review dismissed) in this browser only. It is never synced to a server.
- **Access to x.com and twitter.com** — Runs only on X pages to hide the sidebars. It makes no network requests and reads no timeline content.
- **Salesforce host access** — Runs only on *.salesforce.com, *.force.com and *.salesforce-setup.com pages you open (plus *.visualforce.com for ContainerLens). It does not run on other sites.
- **Privilegios mínimos:** no pide permisos fuera de Salesforce ni acceso a otros dominios que no sean x.com/twitter.com en el content script. La función de crecimiento (onboarding y aviso de reseña) usa `storage.local` y no abre red.
- **Privacidad:** <https://sergioxp.github.io/extensions/privacy/x-focus.html> (la misma URL que enlazan las tiendas; no cambia).
- **Sin datos reales:** capturas con orgs, usuarios y registros ficticios.

## 4. Pasos para Sergio en Partner Center

1. Crear la cuenta de desarrollador en Microsoft Partner Center (Edge Add-ons) con la cuenta de Microsoft de Sergio. Es el único paso que no se puede automatizar desde el repo.
2. En **Microsoft Edge Add-ons → New extension**, subir `dist/x-focus-chromium-1.3.1.zip`. Verificar que el manifest tenga versión 1.3.1 y no incluya `update_url`.
3. Rellenar nombre, resumen y descripción con §1 (EN) y/o §2 (ES). Edge admite varios idiomas por ficha: añadir ES como idioma adicional si se quiere.
4. Subir las 5 capturas 1280×800 de `store/screenshots/` en el orden 01 → 05 (resultado, diagnóstico, exportación, ajustes/privacidad, más herramientas). Añadir tile/marquee si la ficha los solicita.
5. Indicar categoría Developer Tools, URL de soporte, correo y política de privacidad. Certificación: copiar §3 en las notas para revisores.
6. Enviar a revisión. Tras la primera publicación manual, el alta de las demás sueltas se puede automatizar con la API de Partner Center.

## 5. Diseño para ampliar el script de despliegue a Edge (sin credenciales en el repo)

- La API de Microsoft Partner Center para Edge Add-ons usa OAuth 2.0 (Microsoft Entra ID) y un endpoint de ingesta por producto. La primera publicación de cada extensión debe ser manual; después se obtiene un `productId` por extensión.
- Extensión del script (en el repo de herramientas, no en este): nuevo subcomando `--store edge` en `tools/publish-all.mjs` que lea las credenciales de `~/.config/salesforce-publish/edge.json` (fuera del repo, permisos 600) con `tenantId`, `clientId`, `clientSecret` y el mapa `productId` por extensión.
- Flujo: pedir token a Entra ID (`client_credentials`), subir el ZIP con el `productId` correspondiente, actualizar la ficha con los textos de este documento y enviar a revisión. Registrar el resultado en `releases/publish.json` con `store: "edge"`.
- Mientras no exista cuenta o `productId`, el script debe responder `edge: pendiente de primera publicación manual` y no tocar la red.
