# Publicar X Focus en addons.mozilla.org (ficha pública, canal listed)

Material de la ficha de AMO. **Enviada el 3 de diciembre de 2026 y pendiente de revisión**:
<https://addons.mozilla.org/es-ES/firefox/addon/x-focus-hide-sidebars/>.

- Complemento: `x-focus@sergioxp` (complemento **nuevo**, creado con ese envío; no hay `.xpi` firmado
  todavía)
- Ficha pública: <https://addons.mozilla.org/es-ES/firefox/addon/x-focus-hide-sidebars/> (en revisión)
- Paquete enviado: `dist/x-focus-gecko-1.3.0.zip`
- Política de privacidad: <https://sergioxp.github.io/extensions/privacy/x-focus.html>
- Página de la extensión: <https://sergioxp.github.io/extensions/extensions/x-focus.html>

## 0. Estado del envío

| Elemento | Estado |
| --- | --- |
| Paquete 1.3.0 | **Listo**: 10 entradas, `manifest.json` en la raíz, `web-ext lint` con 0 errores y 0 avisos |
| Ficha ES/EN (§3–§4) | **Lista** para copiar y pegar |
| Capturas 1388×900 | **Listas**: 3, con datos inventados (`store/screenshots/`); AMO admite 10 |
| Icono 128×128 | **Listo**: `images/icon-128.png` (lo toma del paquete) |
| Política de privacidad | **Publicada** y enlazada |
| Licencia | **MIT** (el repo `publicas` tiene `LICENSE`) |
| Cuenta de desarrollador | **Hecha** (la misma con la que se firmaron las cuatro de Salesforce) |
| Envío y revisión | **Enviada** el 3 dic 2026 · pendiente de revisión |

La **1.3.0 no está consumida**: X Focus nunca se ha subido a AMO, ni listed ni unlisted, así que no hay
que subir de parche. Si al crear el complemento AMO responde «Duplicate add-on ID found», entonces sí
existe un registro unlisted oculto: para, sube la versión a **1.3.1** en los dos manifests, reempaqueta y
usa esa (§2.1).

Chromium no entra en este envío: el ZIP de Chromium se publica en GitHub Releases, y la cuenta de la
Chrome Web Store está en el límite de tres extensiones publicadas (AuditLens, DupeLens y FastSalesforce).
AMO no tiene ese límite.

## 1. Paquete de subida

| Dato | Valor |
| --- | --- |
| Archivo | `dist/x-focus-gecko-1.3.0.zip` |
| Tamaño | 16.338 bytes |
| SHA-256 | `e144b553a01765e951ca2d2ff51a1a0b778222255efe9b209721d92a6d19e453` |
| Contenido | `manifest.json` de Gecko en la raíz, `content.js`, `content.css`, `images/` (5 iconos) |
| Excluido | `*.md`, `preview/`, `tools/`, `manifests/`, `dist/`, `.DS_Store` |

Regenerarlo tras cualquier cambio de código:

```bash
./tools/package-browsers.sh
unzip -Z1 dist/x-focus-gecko-1.3.0.zip
shasum -a 256 dist/x-focus-gecko-1.3.0.zip
```

## 2. Reglas de AMO que condicionan este envío

1. **La versión no se puede reutilizar, nunca.** AMO acepta cada número de versión una sola vez por
   complemento, en cualquiera de los dos canales y aunque la versión se borre después. La 1.3.0 está
   limpia (§0), así que el envío va con 1.3.0. Si AMO dijera «Duplicate add-on ID found» al crearlo, es
   que hay un registro unlisted: cambia a **1.3.1** en `manifests/chromium.json` y `manifests/gecko.json`,
   reempaqueta y sube esa.
2. **No firmes por unlisted antes de subirla como listed.** `./tools/sign-gecko.sh` no existe en este
   repo, pero si firmas el ZIP a mano desde AMO, la versión se consume y el envío público de esa misma
   versión se rechaza. La firma de la versión pública la hace AMO al aprobarla. El ZIP que se sube va sin
   firmar, y así está.
3. **Es un complemento nuevo, no una versión nueva.** No hay ficha previa que convertir: se crea el
   complemento con el ID `x-focus@sergioxp` y en el primer paso se elige **«On this site»** (listed).
   El ID queda fijado para siempre y coincide con el del manifest.
4. **Código fuente.** El ZIP lleva JavaScript sin minificar ni empaquetar, así que no debería pedir
   código fuente. Si el revisor lo pide: `git archive --format=zip -o /tmp/x-focus-source-1.3.0.zip HEAD`
   desde `publicas/` (en `dist/` no hay fuente).
5. **Declaración de datos: ninguna.** El manifest declara
   `browser_specific_settings.gecko.data_collection_permissions.required: ["none"]`; la respuesta del
   formulario tiene que ser la misma (no se recogen ni transmiten datos).
6. **Ficha y contenido se revisan aparte.** La revisión de código y la de la ficha son dos colas
   distintas: completar «Describe Add-on» no adelanta la de código. Cuenta con días, no con minutos.

## 3. Campos de la ficha

| Campo | Límite | Valor |
| --- | --- | --- |
| Nombre | 50 | `X Focus — Hide Sidebars` (23) |
| URL del complemento | 30 | `x-focus` |
| Resumen | 250 | el `description` del manifest (120 car.): `Hide X's sidebars and keep only the timeline. Toggle each side and choose the feed width: original, 75%, 100% or custom.` |
| Categorías | 2 | **Appearance** (*Apariencia*): cambia la interfaz de X, no su contenido |
| Etiquetas | 10 | `x`, `twitter`, `sidebar`, `timeline`, `layout`, `width`, `minimal`, `focus` |
| Licencia | — | *MIT License* |
| Política de privacidad | URL | <https://sergioxp.github.io/extensions/privacy/x-focus.html> |
| Página principal | opcional | <https://sergioxp.github.io/extensions/extensions/x-focus.html> |
| Correo de soporte | — | `sergiogonzalezhidalgo@gmail.com` |
| Sitio de soporte | opcional | <https://sergioxp.github.io/extensions/extensions/x-focus.html> |
| Capturas | 1–10, ≥640 px de ancho | las 3 de `store/screenshots/` (1388×900) |
| Idiomas de la ficha | — | español (principal) e inglés |

El resumen es exactamente el `description` del manifest, para que ficha y extensión no se contradigan.

## 4. Descripción

### Español

```
Quita las dos barras laterales de X y deja solo el timeline.

X está pensado para tres columnas. X Focus esconde la navegación de la izquierda y la columna de la
derecha, y deja la columna central con el ancho que elijas:

• 100% por defecto: el timeline ocupa todo el ancho disponible, sin la franja vacía que queda al lado de
  los 600 px de X.
• Presets de 75% y 100%, más un slider de 50% a 100% para cualquier valor intermedio.
• Original devuelve los 600 px de X, centrados.
• Un tirador fijo en cada borde recupera o esconde ese lateral sin entrar en ajustes: > a la izquierda,
  < a la derecha.
• Con un lateral abierto, el centro sigue usando el espacio libre; con los dos abiertos, X vuelve a su
  layout normal.
• Recuerda si cada lateral está visible y el ancho elegido.

Todo ocurre en tu navegador: no hay cuenta, servidores, analítica, telemetría ni peticiones de red. Solo
se guardan tres valores en el almacenamiento local. No lee posts, mensajes, imágenes ni cookies, y no
modifica tu cuenta ni la configuración de X.

Depende de los selectores públicos de X, así que una futura actualización de X puede requerir una versión
nueva del complemento.

Funciona en Firefox 140 o superior en escritorio, y en navegadores basados en Gecko como Zen. Se instala
desde AMO con un clic.

No está afiliada, patrocinada ni respaldada por X Corp. X es una marca de X Corp.
```

### English

```
Remove both X sidebars and keep only the timeline.

X is designed for three columns. X Focus hides the left navigation and the right column, and leaves the
central column at the width you choose:

• 100% by default: the timeline uses the full available width, without the empty gap beside X's 600 px.
• 75% and 100% presets, plus a 50%–100% slider for anything in between.
• Original restores X's 600 px, centered.
• A fixed handle on each edge brings that sidebar back or hides it without opening any settings: > on
  the left, < on the right.
• With one sidebar open, the center still uses the free space; with both open, X returns to its normal
  layout.
• Remembers whether each sidebar is visible and the chosen width.

Everything happens in your browser: no account, servers, analytics, telemetry or network requests. It
stores only three values in local storage. It never reads posts, messages, images or cookies, and it does
not change your account or X settings.

It relies on X's public selectors, so a future X update may need a new version of the extension.

Works on Firefox 140 or later on desktop, and on Gecko-based browsers such as Zen. Installs from AMO in
one click.

Not affiliated with, endorsed by, or sponsored by X Corp. X is a trademark of X Corp.
```

## 5. Notas para el revisor / Reviewer notes

```
X Focus solo cambia el CSS de x.com y twitter.com. No hay backend, ni peticiones de red, ni cuenta.

1. Instala el complemento y abre https://x.com (con sesión o sin ella). Las dos barras laterales deberían
   estar ocultas y la columna central ocupando todo el ancho.
2. Pasa el ratón por el borde izquierdo o el derecho: aparece un tirador con una flecha que muestra u
   oculta ese lateral.
3. Abajo en el centro hay un botón «Ancho» con Original, 75% y 100%. Al elegir 75% o 100% aparece un
   slider de 50% a 100%.
4. Recarga la página: se conserva lo elegido.

Permisos: solo `storage`, para recordar si cada lateral está visible y el ancho. El content script se
inyecta únicamente en x.com y twitter.com. No hay `cookies`, `tabs`, `scripting`, código remoto ni
telemetría, y la declaración de datos es «none». El JavaScript se envía sin minificar, así que se puede
revisar directamente desde el ZIP.

X Focus only changes the CSS of x.com and twitter.com. There is no backend, no network request and no
account. After installing, open x.com: both sidebars should be hidden and the center should use the full
width. Hover either edge to reveal a handle, and use the «Width» button at the bottom center for the
Original, 75% and 100% presets and the 50%–100% slider. The only permission is `storage`; the content
script runs only on x.com and twitter.com, the data collection declaration is «none», and the ZIP ships
unminified JavaScript.
```

## 6. Pasos en el Developer Hub

1. Entra en <https://addons.mozilla.org/developers/addons/> y pulsa **Submit a New Add-on** (X Focus aún
   no tiene ficha).
2. Sube `dist/x-focus-gecko-1.3.0.zip` y, cuando pregunte cómo distribuirla, **«On this site»** (listed).
   Es el paso que crea la ficha pública; «On your own» la dejaría unlisted y sin página.
3. Espera la validación (unos segundos). Debe salir con 0 errores y 0 avisos.
4. En **Describe Add-on** pon el nombre y la URL `x-focus` de §3. Rellena el resto de campos, pega las
   descripciones de §4, sube las 3 capturas y las notas de §5.
5. Responde «none» en la declaración de datos, igual que el manifest.
6. Envía a revisión. La ficha pública es
   <https://addons.mozilla.org/es-ES/firefox/addon/x-focus-hide-sidebars/>: AMO añadió el sufijo
   `-hide-sidebars` al slug, así que es esa URL y no `/x-focus/`.
   cuando se apruebe.

## 7. Después de aprobar

1. En el hub, descarga el `.xpi` firmado de la 1.3.0 (o instálalo desde la ficha).
2. Guárdalo en `store/signed/x-focus@sergioxp.xpi`. No lo dejes solo en `dist/`: `package-browsers.sh`
   borra `dist/` entero en cada ejecución.
3. Comprueba que lleva la firma y que la versión es la pública:

   ```bash
   unzip -Z1 store/signed/x-focus@sergioxp.xpi | grep META-INF/
   unzip -p store/signed/x-focus@sergioxp.xpi manifest.json | node -p 'JSON.parse(require("fs").readFileSync(0,"utf8")).version'
   ```

4. En Zen, `about:addons` → engranaje → *Instalar complemento desde archivo…* y elige el `.xpi`.
   En `about:debugging#/runtime/this-firefox` debe salir con `signedState = 2`.
5. En el hub, cambia el estado de X Focus de «Código abierto» a «Publicada · 1.3.0» y sustituye los
   enlaces de descarga directa por el de la ficha de AMO cuando la release de GitHub ya no sea el canal
   principal.

## 8. Pendientes y riesgos

- **Código legible.** El repo `publicas` es MIT y el JavaScript ya está en GitHub sin minificar; publicar
  en AMO no cambia nada en ese sentido.
- **Dependencia del DOM de X.** Si X cambia sus `data-testid` o la estructura de columnas, habrá que
  actualizar `content.css` y `content.js` y subir versión nueva.
- **Marca.** El nombre usa «X» y la descripción incluye el aviso de no afiliación. Si un revisor lo
  cuestiona, la alternativa es «X Focus — Timeline Only».
- **Sin ficha en Chromium.** El ZIP de Chromium se distribuye en GitHub Releases; la cuenta de la Chrome
  Web Store está en el límite de tres extensiones publicadas.
- **Capturas:** son de la maqueta local `preview/demo.html`, con contenido inventado y sin datos de
  ninguna cuenta.
- **No firmar 1.3.0 por unlisted** (§2.2): quemaría la versión del envío público.
