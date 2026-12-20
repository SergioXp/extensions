# Microsoft Edge Add-ons · X Focus — Hide X Sidebars 1.3.1

Preparado para el envío a Microsoft Edge Add-ons. Edge acepta el mismo ZIP de Chromium y no tiene el límite de 3 publicaciones de Chrome. La cuenta de Partner Center la crea Sergio; nada de este documento se publica solo.

- Paquete para Edge: `dist/x-focus-chromium-1.3.1.zip` (el mismo ZIP de Chromium; sin `update_url` en el manifest).
- Ficha de Chrome: [`CHROME_WEB_STORE.md`](CHROME_WEB_STORE.md) · Ficha AMO: [`AMO_LISTING.md`](AMO_LISTING.md).
- Landing: <https://sergioxp.github.io/extensions/> · Política: <https://sergioxp.github.io/extensions/privacy/x-focus.html> · Soporte: <https://github.com/SergioXp/extensions/issues> · sergiogonzalezhidalgo@gmail.com
- Capturas: 5 capturas 1280×800 en `store/screenshots/` (válidas para Edge; también se aceptan 640×480).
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

How it works: it runs only on x.com and twitter.com pages. It hides the sidebars with CSS and reads the page structure to size the timeline. It makes no network requests, reads no timeline content, and has no backend, account, telemetry or analytics. Everything it saves stays in your browser.

Permissions in plain language:
- **storage** — Saves your layout preferences and local growth flags (onboarding seen, review dismissed) in this browser only. It is never synced to a server.
- **Access to x.com and twitter.com** — Runs only on X pages to hide the sidebars. It makes no network requests and reads no timeline content.

Links:
- Landing: https://sergioxp.github.io/extensions/

Not affiliated with X Corp.
```
(1242 caracteres; Edge pide entre 250 y 10.000 por idioma)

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

Cómo funciona: se ejecuta solo en páginas de x.com y twitter.com. Oculta las barras laterales con CSS y lee la estructura de la página para ajustar el ancho del timeline. No hace peticiones de red, no lee el contenido del timeline y no tiene backend, cuenta, telemetría ni analíticas. Todo lo que guarda se queda en tu navegador.

Permisos en lenguaje llano:
- **storage** — Guarda tus preferencias de diseño y avisos locales de crecimiento (onboarding visto, reseña descartada) solo en este navegador. Nunca se envía a un servidor.
- **Acceso a x.com y twitter.com** — Se ejecuta solo en páginas de X para ocultar las barras laterales. No hace peticiones de red ni lee el contenido del timeline.

Enlaces:
- Landing: https://sergioxp.github.io/extensions/

No está afiliada a X Corp.
```
(1350 caracteres; Edge pide entre 250 y 10.000 por idioma)

## 3. Notas para la certificación

- **Qué hace:** oculta las barras laterales izquierda y derecha de X y deja el timeline al 75 %, 100 % o un ancho personalizado.
- **Sin red ni recogida de datos:** no hace peticiones de red, no lee el contenido del timeline, no usa cookies ni almacenamiento remoto, no tiene backend, cuentas, analítica ni telemetría; no modifica la cuenta, las publicaciones ni los ajustes de X.
- **Datos locales:** guarda las preferencias de diseño (barra izquierda, barra derecha y ancho) bajo `xf-state-v1` y los avisos locales de crecimiento en `storage.local`. Se borran al desinstalar la extensión.
- **Permisos y justificación:**
  - **storage** — guarda las preferencias y los avisos locales en este navegador; nunca se sincroniza con un servidor.
  - **Acceso a x.com y twitter.com** — el content script se ejecuta solo en páginas de X para ocultar las barras laterales y medir la columna central. No lee el contenido del timeline ni hace peticiones de red.
- **Privilegios mínimos:** no pide permisos fuera de `storage` y las páginas de X. La función de crecimiento (onboarding y aviso de reseña) usa `storage.local` y no abre red.
- **Privacidad:** <https://sergioxp.github.io/extensions/privacy/x-focus.html> (la misma URL que enlazan las tiendas; no cambia).
- **Sin datos reales:** capturas de la interfaz.

## 4. Pasos para Sergio en Partner Center

1. Crear la cuenta de desarrollador en Microsoft Partner Center (Edge Add-ons) con la cuenta de Microsoft de Sergio. Es el único paso que no se puede automatizar desde el repo.
2. En **Microsoft Edge Add-ons → New extension**, subir `dist/x-focus-chromium-1.3.1.zip`. Verificar que el manifest tenga versión 1.3.1 y no incluya `update_url`.
3. Rellenar nombre, resumen y descripción con §1 (EN) y/o §2 (ES). Edge admite varios idiomas por ficha: añadir ES como idioma adicional si se quiere.
4. Subir las 5 capturas 1280×800 de `store/screenshots/` en el orden 01 → 05. Añadir tile/marquee si la ficha los solicita.
5. Indicar categoría Productivity, URL de soporte (<https://github.com/SergioXp/extensions/issues>), correo y política de privacidad. Certificación: copiar §3 en las notas para revisores.
6. Enviar a revisión. La primera ficha se crea a mano en Partner Center; después las actualizaciones pueden automatizarse con el script.

## 5. Despliegue en Edge

- La primera ficha se crea a mano en Microsoft Partner Center; después se copian `productId` y `crxId` a `releases/publish.json`.
- El script de publicación ya soporta Edge con la API v1.1, usando credenciales locales fuera del repo (`edge.env`, permisos 600). El plan y `./suite --doctor` comprueban las credenciales con una lectura de solo lectura; no suben paquetes si faltan IDs o si el envío está en revisión.
- Mientras falte la ficha, el plan muestra `Edge pendiente (falta product ID y CRX ID)` con el motivo, sin fallar.
