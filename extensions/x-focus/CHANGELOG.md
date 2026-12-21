# Changelog

## 1.3.2 — 2026-12-21
- Added a permanent "☕ Support the project" / "☕ Apoyar el proyecto" link to Ko-fi at the bottom of the width settings menu, opened in a new tab.
- Donations are optional: no popups, no install notices and no new requests; no new permissions, no telemetry and no tracking parameters. All features stay free and complete.

## 1.3.1 — 2026-12-20
- Added a short first-install onboarding (once), a review prompt after a value moment or the third session (once, with "Don't show again" and a store link chosen by browser), a "More tools" section and support links in settings/help, and a What's new page that only opens for major or minor updates.
- Added localised name and description in English and Spanish (`_locales/en/messages.json`, `_locales/es/messages.json`) for Chromium and Gecko.
- No new permissions, no telemetry, no backend and no new network calls.

## 1.3.0 — 2026-11-29

- Split the extension into independent Chromium and Gecko packages. Each one has its own manifest and
  no longer carries keys for the other engine.
- Added `manifests/chromium.json`, `manifests/gecko.json` and `tools/package-browsers.sh`.
- The package script produces `x-focus-chromium-<version>.zip` and `x-focus-gecko-<version>.zip`.
- Firefox/Gecko: added the add-on ID, minimum Firefox versions and the no-data-collection declaration.
- Verified the temporary Gecko install with Zen 1.24.3b through `web-ext run`, using an isolated
  headless profile.

## 1.2.0 — 2026-11-29

- The center starts at **100%** when both sidebars are hidden, removing the large empty margin.
- Width is calculated from the free space, so it also works with one sidebar open.
- The whole content block is centered when a sidebar is hidden.
- `Original` still restores X's 600 px, centered.
- Legacy `auto` state is migrated to 100%.
- Public source release, changelog, privacy page and catalog entry.

## 1.1.1

- Scoped the width CSS to the branch containing `primaryColumn`.
- Hid the slider in `Original` so it cannot show a width that is not applied.
- Removed the redundant `xf-focus` state class.

## 1.1.0

- Added the `Ancho` panel with Original / 75% / 100% presets.
- Added a 50–100% slider and persisted the chosen width.

## 1.0.0

- First local version: hides both X sidebars, adds edge handles and remembers their state.
