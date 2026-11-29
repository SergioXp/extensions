# Changelog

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
