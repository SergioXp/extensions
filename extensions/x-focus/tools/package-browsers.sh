#!/usr/bin/env bash
#
# Genera los dos paquetes de X Focus por separado.
#
# - Chromium: dist/chromium y x-focus-chromium-<versión>.zip
# - Gecko:    dist/gecko y x-focus-gecko-<versión>.zip
#
# La fuente (content.js, content.css e images/) es común; cada paquete recibe
# solo su propio manifest. No se mezclan claves de Chrome y de Firefox.
#
# Requiere Node 20+ y conexión la primera vez (npx descarga web-ext).
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd -P)"
cd "$ROOT"

WEB_EXT_VERSION="${WEB_EXT_VERSION:-10.8.0}"
CHROMIUM_MANIFEST="manifests/chromium.json"
GECKO_MANIFEST="manifests/gecko.json"
VERSION="$(node -p "require('./${CHROMIUM_MANIFEST}').version")"
GECKO_VERSION="$(node -p "require('./${GECKO_MANIFEST}').version")"

if [ "$VERSION" != "$GECKO_VERSION" ]; then
  echo "Las versiones de los manifests no coinciden: $VERSION / $GECKO_VERSION" >&2
  exit 1
fi

DIST="$ROOT/dist"
CHROMIUM_DIR="$DIST/chromium"
GECKO_DIR="$DIST/gecko"
CHROMIUM_ZIP="$DIST/x-focus-chromium-${VERSION}.zip"
GECKO_ZIP="$DIST/x-focus-gecko-${VERSION}.zip"

rm -rf "$DIST"
mkdir -p "$CHROMIUM_DIR/images" "$GECKO_DIR/images"

stage() {
  local target="$1"
  local manifest="$2"
  cp "$manifest" "$target/manifest.json"
  cp content.js content.css "$target/"
  cp background.js growth.js onboarding.html whats-new.html "$target/"
  cp -R _locales "$target/"
  cp images/icon-*.png "$target/images/"
}

stage "$CHROMIUM_DIR" "$CHROMIUM_MANIFEST"
stage "$GECKO_DIR" "$GECKO_MANIFEST"

node - "$CHROMIUM_DIR/manifest.json" <<'NODE'
const manifest = require(process.argv[2]);
if (manifest.browser_specific_settings) {
  throw new Error('El manifest de Chromium no debe contener browser_specific_settings');
}
if (!manifest.minimum_chrome_version) {
  throw new Error('Falta minimum_chrome_version en el manifest de Chromium');
}
NODE

node - "$GECKO_DIR/manifest.json" <<'NODE'
const manifest = require(process.argv[2]);
if (manifest.minimum_chrome_version) {
  throw new Error('El manifest de Gecko no debe contener minimum_chrome_version');
}
if (!manifest.browser_specific_settings?.gecko?.id) {
  throw new Error('Falta el ID Gecko en el manifest de Gecko');
}
NODE

echo "== Chromium: ZIP limpio =="
(
  cd "$CHROMIUM_DIR"
  zip -rq "$CHROMIUM_ZIP" . -x "*.DS_Store" -x "__MACOSX/*"
)
echo "$CHROMIUM_ZIP"

echo
echo "== Gecko: web-ext lint =="
npx --yes "web-ext@${WEB_EXT_VERSION}" lint --source-dir "$GECKO_DIR"

echo
echo "== Gecko: web-ext build =="
npx --yes "web-ext@${WEB_EXT_VERSION}" build \
  --source-dir "$GECKO_DIR" \
  --artifacts-dir "$DIST" \
  --filename "$(basename "$GECKO_ZIP")" \
  --overwrite-dest

check_zip() {
  local archive="$1"
  local mode="$2"
  local listing
  listing="$(unzip -Z1 "$archive")"
  for required in manifest.json background.js content.js content.css growth.js onboarding.html whats-new.html _locales/en/messages.json images/icon-16.png images/icon-128.png; do
    if ! grep -qxF "$required" <<< "$listing"; then
      echo "Falta $required dentro de $archive" >&2
      exit 1
    fi
  done
  unzip -p "$archive" manifest.json > "/tmp/x-focus-${mode}-manifest.json"
  node - "$mode" "/tmp/x-focus-${mode}-manifest.json" <<'NODE'
const mode = process.argv[2];
const manifest = require(process.argv[3]);
if (mode === 'chromium' && manifest.browser_specific_settings) {
  throw new Error('El ZIP de Chromium contiene claves Gecko');
}
if (mode === 'gecko' && !manifest.browser_specific_settings?.gecko?.id) {
  throw new Error('El ZIP de Gecko no contiene el ID Gecko');
}
NODE
}

check_zip "$CHROMIUM_ZIP" chromium
check_zip "$GECKO_ZIP" gecko

echo
echo "Paquetes listos:"
ls -lh "$CHROMIUM_ZIP" "$GECKO_ZIP"
echo
echo "Carpetas para cargar en desarrollo:"
echo "  Chromium: $CHROMIUM_DIR"
echo "  Gecko:    $GECKO_DIR"
