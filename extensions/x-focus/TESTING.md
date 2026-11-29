# X Focus — checklist en X real

## Antes de empezar

- [ ] Paquetes generados con `./tools/package-browsers.sh`.
- [ ] Chromium: `dist/chromium/` recargada en `chrome://extensions`; o Gecko: `dist/gecko/` cargada
      temporalmente desde `about:debugging` en Firefox 140+ o Zen.
- [ ] Sesión iniciada en <https://x.com>.
- [ ] Los dos laterales ocultos y el botón **Ancho** visible abajo.
- [ ] El centro arranca en **100%**, sin el margen enorme a la derecha.
- [ ] Con un lateral visible, el centro sigue usando el ancho disponible y no deja todo el hueco a la derecha.
- [ ] Consola de DevTools abierta y sin errores de la extensión.

## 75%

- [ ] Abrir **Ancho** → **75%**. El slider aparece y la etiqueta dice `75%`.
- [ ] La columna ocupa aproximadamente el 75% del ancho útil.
- [ ] Los márgenes izquierdo y derecho son iguales; la columna sigue centrada.
- [ ] No aparece scroll horizontal.
- [ ] La cabecera, los posts, las imágenes y el composer siguen dentro de la columna.
- [ ] Hacer scroll en el timeline: funciona con normalidad.
- [ ] Abrir un post individual y una página de perfil: el 75% se mantiene y no se rompe el layout.
- [ ] Pulsar el tirador derecho: el centro conserva el 75% del espacio libre y el lateral queda a la derecha, sin un hueco grande.
- [ ] Cerrar el lateral: se recupera el 75%.
- [ ] Recargar X: el 75% sigue seleccionado.
- [ ] Redimensionar la ventana: el 75% se recalcula y sigue centrado.

## 100%

- [ ] Abrir **Ancho** → **100%**. La etiqueta dice `100%`.
- [ ] La columna empieza en el borde izquierdo y termina en el derecho, sin huecos laterales.
- [ ] No aparece scroll horizontal.
- [ ] El timeline, el header y el composer ocupan todo el ancho, sin quedarse en 600 px.
- [ ] Los posts largos, hilos, imágenes y vídeos no desbordan.
- [ ] Hacer scroll y abrir un post: no hay saltos ni recortes.
- [ ] Abrir/cerrar el lateral derecho: al abrirlo el centro conserva el 100% del espacio libre y el lateral queda a la derecha; al cerrarlo ocupa todo el ancho.
- [ ] Recargar X: el 100% sigue seleccionado.
- [ ] Redimensionar la ventana: sigue ocupando el 100% sin scroll horizontal.

## Original y slider

- [ ] Con **Original**, el slider no se muestra, la columna vuelve a 600 px y queda centrada (no pegada a la izquierda).
- [ ] Elegir 75%, mover el slider a 85%: la etiqueta y el ancho cambian a 85%.
- [ ] Elegir 100%, bajar el slider a 60%: la columna se centra y no hay scroll horizontal.
- [ ] Cerrar el panel con `Esc` y con clic fuera.

## Páginas y estados que conviene mirar

- [ ] Home.
- [ ] Un perfil.
- [ ] Un post con respuestas.
- [ ] Notificaciones.
- [ ] Mensajes (la columna central no debe quedar deformada).
- [ ] Explorar / búsqueda.
- [ ] Tema claro y oscuro.

## Paquetes separados

- [ ] `./tools/package-browsers.sh` termina con 0 errores y genera `dist/chromium/`, `dist/gecko/` y los
      dos ZIPs `x-focus-chromium-<versión>.zip` y `x-focus-gecko-<versión>.zip`.
- [ ] El `manifest.json` de Chromium no contiene `browser_specific_settings`.
- [ ] El `manifest.json` de Gecko no contiene `minimum_chrome_version` y sí el ID `x-focus@sergioxp`.

## Chromium

- [ ] Abrir `chrome://extensions`, activar el modo de desarrollador y cargar `dist/chromium/`.
- [ ] Abrir X, comprobar laterales, 75/100/Original, slider, recarga y resize.
- [ ] Consola de DevTools sin errores de la extensión.

## Gecko (Firefox / Zen)

- [ ] `web-ext lint` sobre `dist/gecko/` termina con 0 errores y 0 warnings.
- [ ] `web-ext run` con Firefox 140+ o Zen (Gecko) instala el complemento temporal sin errores. En este
      equipo se verificó con Zen 1.24.3b en `/Applications/Zen.app/Contents/MacOS/zen`.
- [ ] `about:debugging#/runtime/this-firefox` carga `dist/gecko/manifest.json` sin errores.
- [ ] En `about:debugging`, la extensión aparece como temporal y con el ID `x-focus@sergioxp`.
- [ ] Abrir X, comprobar laterales, 75/100/Original, slider, recarga y resize.
- [ ] Consola del navegador sin errores de la extensión.
- [ ] Cerrar y abrir el navegador: el complemento temporal desaparece (es el comportamiento esperado).
- [ ] Si se firma con AMO, instalar el XPI firmado y repetir los puntos anteriores en un perfil limpio.

## Si algo falla

Anotar:

- ancho de la ventana (`window.innerWidth`),
- valor elegido (75, 100 u otro),
- página de X,
- captura y mensaje de consola,
- si hay scroll horizontal (`document.documentElement.scrollWidth > window.innerWidth`).
