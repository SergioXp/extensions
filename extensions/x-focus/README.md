# X Focus — Hide Sidebars

**Versión:** 1.3.0 · Extensiones separadas para **Chromium** y **Gecko**.

Deja **solo la columna central de X** y esconde las dos barras laterales. Cada lado tiene un tirador con
una flecha para volver a mostrarlo; al principio ambos están ocultos y la columna ocupa el **100%** del
ancho. También se puede dejar en **75%, 100% o un porcentaje a medida**, siempre centrada, o volver al
ancho original de X.

## Qué hace

- Oculta la barra izquierda (`header[role="banner"]`).
- Oculta la barra derecha (`[data-testid="sidebarColumn"]`).
- Centra el bloque de contenido y permite estirar la columna de posts (`[data-testid="primaryColumn"]`)
  sin dejarla pegada a la izquierda.
- Añade un tirador fijo en cada borde, a media altura:
  - izquierda: `>` para mostrar, `<` para ocultar;
  - derecha: `<` para mostrar, `>` para ocultar.
- Añade un botón **Ancho** en la parte inferior central:
  - presets `Original`, `75%` y `100%`; al instalar, el centro arranca en `100%`;
  - al elegir 75% o 100% aparece un slider de `50%` a `100%` para cualquier valor intermedio;
  - en `Original` el slider se oculta y la columna vuelve a los 600 px de X;
  - el ancho porcentual se aplica con al menos un lateral oculto; el porcentaje se calcula sobre el
    espacio libre y el bloque completo se centra.
- Recuerda el estado de cada lateral y el ancho elegido en `chrome.storage.local`.
- No actúa en la pantalla de login: solo cuando existe la columna central.

## Dos paquetes, una fuente

La lógica y los estilos son comunes. Cada paquete recibe **solo su manifest**:

```text
manifests/chromium.json   → minimum_chrome_version, sin claves Gecko
manifests/gecko.json      → browser_specific_settings.gecko, sin claves Chrome
content.js, content.css   → fuente común
images/                   → iconos comunes
```

El script de empaquetado genera dos carpetas y dos ZIPs independientes:

```bash
./tools/package-browsers.sh
```

```text
dist/chromium/                         → cargar en Chrome/Chromium
dist/gecko/                            → cargar en Firefox/Zen
dist/x-focus-chromium-1.3.0.zip
dist/x-focus-gecko-1.3.0.zip
```

No hay un `manifest.json` mezclado en la raíz: la raíz es la fuente compartida y los paquetes se generan
en `dist/`.

## Instalación en Chromium

1. Genera los paquetes con `./tools/package-browsers.sh` o descarga el ZIP de Chromium de la release.
2. Abre `chrome://extensions` y activa **Modo de desarrollador**.
3. Pulsa **Cargar descomprimida** y elige `dist/chromium/` (o la carpeta descomprimida del ZIP).
4. Entra en <https://x.com>. Las dos barras aparecerán ocultas y el centro ocupará todo el ancho.

Funciona en Chrome 123+ y en navegadores basados en Chromium que acepten extensiones MV3.

## Instalación en Gecko (Firefox / Zen)

Requiere **Firefox 140 o superior en escritorio**. El manifest declara Firefox para Android 142+, pero
esta versión no se ha probado en Android. Zen usa Gecko; la carga y la interfaz se probaron en Zen
1.24.3b.

1. Genera los paquetes con `./tools/package-browsers.sh` o descarga el ZIP de Gecko de la release.
2. Abre `about:debugging#/runtime/this-firefox` (en Zen, la misma dirección).
3. Pulsa **Cargar complemento temporal** y elige `dist/gecko/manifest.json` (o el `manifest.json` del ZIP
   descomprimido).
4. Entra en <https://x.com> y prueba los laterales, el ancho y la recarga.

El complemento temporal desaparece al cerrar el navegador. Para una instalación permanente hay que
firmarlo con AMO (listed o unlisted) o instalar una política de empresa; el ZIP de Gecko de la release es
un paquete de desarrollo sin firmar. La ficha pública está **enviada y en revisión**
(<https://addons.mozilla.org/es-ES/firefox/addon/x-focus-hide-sidebars/>); cuando se apruebe se instala
desde ahí con «Add to Firefox».

## Demo local

Abre `preview/demo.html` en Chrome. Es una maqueta con los mismos selectores que X y sirve para probar los
tiradores y el ancho sin una sesión real.

La checklist para validarlo en X real está en [`TESTING.md`](TESTING.md).

## Permisos

| Permiso | Para qué |
| --- | --- |
| `storage` | Guardar si cada lateral está visible u oculto y el ancho elegido. |

El content script solo se inyecta en `x.com` y `twitter.com`. No hay peticiones de red, ni analítica, ni
servidores propios.

## Privacidad

Solo se guardan dos booleanos (`left` y `right`) y el ancho (`width`) en el almacenamiento local del
navegador. No se leen posts, mensajes, cookies ni datos de la cuenta. Ver [`PRIVACY.md`](PRIVACY.md).

## Limitaciones

- Depende de los selectores públicos de X. Si X cambia su estructura, habrá que actualizar `content.css`
  y `content.js`.
- En anchos pequeños X ya oculta columnas por su cuenta; los tiradores siguen ahí, pero pueden quedar
  solapados con el contenido.
- El ancho porcentual se aplica con **al menos un lateral oculto**; con los dos abiertos, X vuelve a su
  columna de lectura de 600 px.
- En `100%` la línea de texto puede quedar muy larga; `75%` suele ser el equilibrio entre aprovechar el
  espacio y mantener la lectura.
- Solo afecta a la interfaz de X en el navegador; no modifica la cuenta ni la configuración de la web.

## Desarrollo

```bash
node --check content.js
node -e "JSON.parse(require('fs').readFileSync('manifests/chromium.json', 'utf8'))"
node -e "JSON.parse(require('fs').readFileSync('manifests/gecko.json', 'utf8'))"
node tools/make-icons.js
./tools/package-browsers.sh
```

El script necesita Node 20+ y conexión la primera vez que `npx` descarga `web-ext`. Los ZIPs y las
carpetas de `dist/` no se versionan.

### Probar Gecko con web-ext

```bash
npx --yes web-ext@10.8.0 run \
  --source-dir dist/gecko \
  --firefox /Applications/Zen.app/Contents/MacOS/zen
```

También se puede usar el binario de Firefox 140+ en lugar de Zen. `web-ext` crea un perfil temporal
aislado por defecto.
