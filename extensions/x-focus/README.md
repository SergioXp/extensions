# X Focus — Hide Sidebars

Extensión de Chrome que deja **solo la columna central de X** y esconde las dos barras laterales. Cada lado tiene un tirador con una flecha para volver a mostrarlo; al principio ambos están ocultos y la columna ocupa el **100%** del ancho. También se puede dejar en **75%, 100% o un porcentaje a medida**, siempre centrada, o volver al ancho original de X.

## Qué hace

- Oculta la barra izquierda (`header[role="banner"]`).
- Oculta la barra derecha (`[data-testid="sidebarColumn"]`).
- Centra el bloque de contenido y permite estirar la columna de posts (`[data-testid="primaryColumn"]`) sin dejarla pegada a la izquierda.
- Añade un tirador fijo en cada borde, a media altura:
  - izquierda: `>` para mostrar, `<` para ocultar;
  - derecha: `<` para mostrar, `>` para ocultar.
- Añade un botón **Ancho** en la parte inferior central:
  - presets `Original`, `75%` y `100%`; al instalar, el centro arranca en `100%`;
  - al elegir 75% o 100% aparece un slider de `50%` a `100%` para cualquier valor intermedio;
  - en `Original` el slider se oculta y la columna vuelve a los 600 px de X;
  - el ancho porcentual se aplica con al menos un lateral oculto; el porcentaje se calcula sobre el espacio libre y el bloque completo se centra.
- Recuerda el estado de cada lateral y el ancho elegido en `chrome.storage.local`.
- No actúa en la pantalla de login: solo cuando existe la columna central.

## Instalación

1. Abre `chrome://extensions`.
2. Activa **Modo de desarrollador**.
3. Pulsa **Cargar descomprimida** y elige la carpeta `x-focus/`, la que contiene `manifest.json`.
4. Entra en <https://x.com>. Las dos barras aparecerán ocultas y el centro ocupará todo el ancho.

No hay build, ni dependencias, ni background worker.

## Demo local

Abre `preview/demo.html` en Chrome. Es una maqueta con los mismos selectores que X y sirve para probar los tiradores y el ancho sin una sesión real.

La checklist para validarlo en X real está en [`TESTING.md`](TESTING.md).

## Permisos

| Permiso | Para qué |
| --- | --- |
| `storage` | Guardar si cada lateral está visible u oculto y el ancho elegido. |

El content script solo se inyecta en `x.com` y `twitter.com`. No hay peticiones de red, ni analítica, ni servidores propios.

## Privacidad

Solo se guardan dos booleanos (`left` y `right`) y el ancho (`width`) en el almacenamiento local del navegador. No se leen posts, mensajes, cookies ni datos de la cuenta. Ver [`PRIVACY.md`](PRIVACY.md).

## Limitaciones

- Depende de los selectores públicos de X. Si X cambia su estructura, habrá que actualizar `content.css` y `content.js`.
- En anchos pequeños X ya oculta columnas por su cuenta; los tiradores siguen ahí, pero pueden quedar solapados con el contenido.
- El ancho porcentual se aplica con **al menos un lateral oculto**; con los dos abiertos, X vuelve a su columna de lectura de 600 px.
- En `100%` la línea de texto puede quedar muy larga; `75%` suele ser el equilibrio entre aprovechar el espacio y mantener la lectura.
- Solo afecta a la interfaz de X en el navegador; no modifica la cuenta ni la configuración de la web.

## Desarrollo

```bash
node --check content.js
node -e "JSON.parse(require('fs').readFileSync('manifest.json', 'utf8'))"
node tools/make-icons.js
```

Los iconos se generan en `images/` sin dependencias externas.
