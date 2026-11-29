# Adding an extension

This repository is a catalog, not a bundle. Every extension is independent and can use a different
architecture, as long as it ships source, documentation and a clear privacy story. The steps below
are the repeatable path for a browser extension of any purpose: Salesforce, X, a productivity tool,
a developer utility, a reading aid, etc.

## 1. Pick a slug and a version

- **Slug:** lowercase, hyphens, no spaces (`x-focus`, `tab-notes`, `salesforce-audit`). It is used for
  the folder, page, privacy URL, asset folder and release tag.
- **Version:** follow the `manifest.json` version and use the same value on the page and in the release.
- **Release tag:** `<slug>-v<version>`, for example `x-focus-v1.3.0`.

## 2. Add the source

Create `extensions/<slug>/` and keep the shared source there:

```text
extensions/<slug>/
├── manifests/
│   ├── chromium.json      Chromium manifest
│   └── gecko.json         Gecko manifest, when the extension supports Firefox/Zen
├── ...                    shared background, content scripts, app, styles
├── README.md              what it does, install for each engine, permissions, limits
├── PRIVACY.md             source of truth for the privacy page
├── TESTING.md             optional checklist for manual verification
├── images/                icons used by both manifests
└── preview/               optional local demo, no real data
```

If an extension only supports one engine, a single manifest is fine, but it must not contain keys for the
other browser. For dual-engine extensions, **do not mix Chromium and Gecko keys in one manifest**: use
`manifests/chromium.json` and `manifests/gecko.json`, and stage each package with its own manifest. The
X Focus `tools/package-browsers.sh` is the reference implementation.

Requirements:

- Every manifest must be valid JSON and MV3 unless there is a documented reason otherwise.
- Use only the permissions the extension actually needs.
- Do not include tokens, API keys, customer data or generated `dist/` folders.
- A README that explains installation without assuming a private environment, with separate steps for
  each engine the extension supports.
- A privacy policy that states what is stored, what is transmitted and where it runs.

## 3. Add the catalog card

Open `docs/index.html` and add an `<article class="card">` next to the existing one, using a unique
`id="<slug>"`. Keep this information consistent:

- icon and name;
- category (the site or product it works with);
- status (`Open source`, `Beta`, `Published`...);
- one-line tagline;
- four concrete features;
- minimum version per engine, manifest version and extension version;
- links to the detail page, source and release ZIP.

Also add the extension to the catalog table in `README.md`.

## 4. Add the detail page

Create `docs/extensions/<slug>.html`. Copy the structure of
[`docs/extensions/x-focus.html`](docs/extensions/x-focus.html) and change:

- `<title>`, description and Open Graph tags;
- icon, name, tagline and the short fact panel;
- features and screenshots;
- install steps;
- permissions and limits;
- links to the privacy page and the release.

Use existing classes (`.detail-hero`, `.detail-grid`, `.detail-card`, `.shot-grid`, `.step-list`,
`.detail-callout`) instead of adding page-specific CSS. If a new layout is genuinely reusable, add it
to `docs/assets/site.css` with a comment, not inline.

## 5. Add the privacy page

Create `docs/privacy/<slug>.html` from
[`docs/privacy/x-focus.html`](docs/privacy/x-focus.html). It must answer:

- What data is stored and under which key.
- Where it is stored (local browser, remote service, none).
- Whether the extension makes network requests, and to which origins.
- Which browser permissions it requests and why.
- How the user can delete the data.
- A contact route and a review date.

The page must be public and stable: it may be used as the privacy-policy URL in a store listing.

## 6. Add assets

```text
docs/assets/<slug>.png                     icon (128 px)
docs/assets/screenshots/<slug>/*.png       real UI or clearly labelled demo
```

- Screenshots must not contain real customer data, private messages or personal account details.
- If a screenshot comes from a local demo, say so in the caption.
- Use descriptive file names (`01-timeline-100.png`), not random hashes.
- Optimize PNGs before committing.

## 7. Build clean ZIPs and release them

Each ZIP must be installable on its own: `manifest.json` at the ZIP root, no parent folder, no `dist/`,
no `.DS_Store` and no secrets. Do not put both manifests in one ZIP.

```bash
cd extensions/<slug>
./tools/package-browsers.sh
# dist/<slug>-chromium-<version>.zip
# dist/<slug>-gecko-<version>.zip
```

If the extension supports only one engine, adapt the script or build a single ZIP with that manifest.
Create the release only after the source has been reviewed:

```bash
gh release create <slug>-v<version> \
  "dist/<slug>-chromium-<version>.zip" \
  "dist/<slug>-gecko-<version>.zip" \
  --title "<Name> v<version>" \
  --notes "Release notes..."
```

## 8. Verify

- [ ] Every manifest parses and the versions match across manifests, page and release.
- [ ] `node --check` passes for every JavaScript file (or the project's own check).
- [ ] The detail page loads from `docs/` with no broken asset or link.
- [ ] The privacy page has no placeholder text and a real review date.
- [ ] The Chromium ZIP installs in a clean Chrome profile and the extension starts.
- [ ] The Gecko ZIP loads temporarily in Firefox/Zen, or is signed for permanent distribution.
- [ ] The catalog card and README table link to the right page and source.
- [ ] No secrets, personal data or customer data were committed.
- [ ] The GitHub Pages deployment from `main` / `docs` succeeded.

## House style

- Spanish first, with English content on the same page and the ES/EN switch.
- No external fonts, scripts, trackers or CDNs.
- The page must work without JavaScript; the switch is an enhancement.
- State permissions and limits plainly. Do not promise compatibility that was not tested.
- One extension can have a completely different architecture from another; only the catalog and
  documentation conventions are shared.
