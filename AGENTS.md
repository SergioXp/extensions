# AGENTS.md — Open Extensions standard

This is the operating manual for any agent working in this workspace. Read it before creating,
changing, documenting, publishing or reviewing an extension. Its goal is simple: every extension
should feel like part of the same family even when it solves a completely different problem.

The public repository is also the public catalog: **https://github.com/SergioXp/extensions**.
The live site is **https://sergioxp.github.io/extensions/**.

## 1. Workspace layout

The workspace root has two product areas. Do not create extension folders at the root.

```text
Extensiones/
├── salesforce/                    Salesforce work, one independent repo per extension
│   ├── auditlens/
│   ├── fastSalesforce/
│   ├── dupelens/
│   ├── accesslens/
│   ├── containerlens/             Salesforce accounts + Firefox containers (Chromium + Gecko)
│   └── salesforce-extensions/     Salesforce hub and Pages site
└── publicas/                      Public open-source extensions + GitHub Pages
    ├── AGENTS.md                  this file
    ├── README.md
    ├── ADDING-EXTENSIONS.md       step-by-step publishing checklist
    ├── extensions/
    │   └── x-focus/               shared source + manifests/chromium.json and gecko.json
    └── docs/                      catalog and extension pages
```

- **Salesforce extensions** stay in `salesforce/` and keep their own repositories and conventions.
  The Salesforce hub is `salesforce/salesforce-extensions/`.
- **Public extensions** live in `publicas/extensions/<slug>/` and are catalogued in `publicas/docs/`.
- Do not move, rename or publish a repository without explicit authorization.
- Do not add a new top-level category without asking. If a new category is genuinely needed, create a
  short proposal first.

## 2. Non-negotiable rules

1. **One extension, one job.** A small tool with a clear promise beats a dashboard with five half-features.
2. **No secrets in the repository.** No API keys, tokens, cookies, customer data, personal inboxes or
   `.env` values. Public repositories are public forever.
3. **Least privilege.** Request only the browser permissions the extension actually uses. Explain every
   permission in the README and on the privacy page.
4. **No remote code.** No CDN scripts, `eval`, `new Function`, remote modules or externally hosted CSS.
   MV3 forbids it and the Chrome Web Store rejects it.
5. **Local first.** Prefer `chrome.storage.local`, the current tab and a local UI. A backend is an
   exception that needs a written reason in the README.
6. **No surprise telemetry.** No analytics, tracking pixels, advertising or third-party beacons unless
   the user explicitly asks for that product and the page discloses it before install.
7. **Readable source.** Plain JavaScript, CSS and HTML are preferred. Do not add a bundler, framework or
   dependency unless the problem genuinely requires it.
8. **Accessible by default.** Keyboard access, visible focus, semantic HTML, useful labels, sufficient
   contrast, reduced-motion support and no color-only state.
9. **Documentation is part of the product.** An extension is not done until its README, catalog page,
   privacy page, tests and release exist.
10. **Verify before claiming.** Run the checks. A build, a visual review and a working install are
    different things; report what was actually verified.

## 3. Naming and identity

- **Slug:** lowercase, hyphenated, stable (`x-focus`, `tab-notes`, `org-audit`). It is used for the
  folder, page, assets, privacy URL and release tag.
- **Display name:** short, specific and human. Do not imply affiliation with the platform it modifies.
- **Version:** SemVer `MAJOR.MINOR.PATCH` in every manifest; keep manifests, page, README and release
  in sync.
- **Release tag:** `<slug>-v<version>` (for example `x-focus-v1.3.0`).
- **License:** MIT for this public repository unless a different license is explicitly agreed.
- **Brand voice:** direct, calm, specific. Explain the problem and the limit. No hype, no “revolutionary”,
  no fake urgency, no claims that were not tested.
- **Trademarks:** use “for Salesforce” as a compatibility suffix, never as a product name. For X, say
  “for X” or “X Focus”; include a non-affiliation note on the site and README.
- **Icons:** one 128 px master plus 16/24/32/48. Simple silhouette, readable at 16 px, no tiny text,
  no external image services. Generate them locally with the extension's tool when possible.

## 4. Extension structure

The exact files depend on the extension, but the default public structure is:

```text
extensions/<slug>/
├── manifests/
│   ├── chromium.json          Chromium manifest, if supported
│   └── gecko.json             Gecko manifest, if supported
├── content.js                 shared content script, if it modifies a page
├── content.css                page styles, if needed
├── background.js              service worker, only if needed
├── app/                       extension-owned UI (optional)
├── images/                    icons used by the manifest
├── preview/                   local demo, no real account data
├── tools/                     local scripts, no dependencies by default
├── README.md                  what, install, permissions, limits
├── PRIVACY.md                 source of truth for the privacy page
├── TESTING.md                 manual verification checklist
└── CHANGELOG.md               recommended once versions start moving
```

### Manifest

- Use MV3 and set `minimum_chrome_version` explicitly in the Chromium manifest.
- **Do not mix engines in one manifest.** If an extension supports both Chromium and Gecko, keep a
  shared source and separate `manifests/chromium.json` and `manifests/gecko.json`. Each package must
  contain only its own manifest: Chromium keys do not go in the Gecko build and vice versa.
- The Gecko manifest needs `browser_specific_settings.gecko.id`, a real `strict_min_version` and the
  AMO data-collection declaration. Use a package script to stage both variants; do not commit `dist/`.
- Load content scripts only on the origins they need.
- Avoid `tabs`, `scripting`, `activeTab`, `history`, `cookies` or broad host permissions unless the
  feature cannot work without them.
- Keep the public `name`, `description` and version aligned with the catalog page.
- The ZIP root must contain `manifest.json`; never ship a parent folder inside the ZIP.

### Code

- Use an IIFE or modules; do not leak globals.
- Prefix storage keys and message names with the extension slug (`xf-`, `al:`), so extensions can share a
  browser without collisions.
- Observe the page with `MutationObserver` when the target is a SPA; do not poll aggressively.
- Put UI in a Shadow DOM when injecting into a page with strong styles.
- Avoid `innerHTML` with untrusted text. Build nodes or escape values.
- Use `light-dark()` or CSS custom properties for themes; do not duplicate a palette in several selectors.
- Keep a single source of truth for state. Persist only what is needed and provide a reset path.
- Add comments for non-obvious DOM hacks and explain what breaks when the target site changes.
- No background daemon is needed for a simple content script; do not add one “for later”.

### Permissions and privacy

Every extension page must state:

- what is stored and under which key;
- whether anything leaves the browser;
- every Chrome permission and why;
- which origins the content script runs on;
- how to delete the data (uninstall or clear extension data);
- a contact route and a review date.

The privacy page must be public, stable and usable as a store privacy-policy URL. If the extension makes
no network requests, say so plainly. If it does, list the exact origins and the data sent.

## 5. Repository standard (GitHub)

- The public monorepo is `SergioXp/extensions`; the working folder is `publicas/`.
- Repository description: a short sentence about the catalog, not a keyword list.
- Homepage: the GitHub Pages URL.
- Topics: `browser-extension`, `chrome-extension`, `open-source` plus one or two relevant product tags.
- Default branch: `main`. Protect it when collaboration starts.
- License: MIT at the repository root.
- `.gitignore` must exclude `dist/`, `release/`, `node_modules/`, archives, `.env*`, `.DS_Store` and
  generated junk.
- Commits: one intention per commit, imperative subject, explain the why in the body if it is not obvious.
- Never commit a ZIP, a CRX, a PEM key or a generated screenshot with personal data.
- Use GitHub Issues for bugs and ideas; use releases for installable artifacts.
- Do not publish a repository, release or Pages deployment unless the user authorized that action.

### Salesforce repositories

The folders under `salesforce/` are independent repositories. They keep their existing architecture:
session cookie (`sid`), REST/Tooling read-only queries, no OAuth, no backend. Do not copy their internals
into a public extension without checking for customer data, org-specific identifiers and licensing.

## 6. GitHub Pages standard

The site is plain HTML/CSS/JS served from `publicas/docs/` with GitHub Pages source `main` + `/docs`.
No build step, no Jekyll features, no external fonts, no third-party scripts.

```text
docs/
├── .nojekyll
├── index.html                 catalog
├── extensions/<slug>.html     detail page
├── privacy/<slug>.html        policy
└── assets/
    ├── site.css               shared visual system
    ├── site.js                optional ES/EN switch
    ├── <slug>.png             128 px icon
    └── screenshots/<slug>/
```

Every page must:

- be Spanish-first with English content and the ES/EN switch;
- work without JavaScript (the switch is an enhancement);
- use semantic landmarks, a skip link and visible focus;
- include title, description, canonical/OG basics and a local favicon;
- use relative local links that work under `/extensions/`;
- include the extension version, status, minimum version per engine, permissions and source link;
- state if screenshots come from a demo and contain invented data;
- avoid claims of Chrome Web Store publication until the listing exists.

Catalog card requirements: icon, name, one-line promise, category, status, four concrete features,
version/Chrome/MV3, detail link, source link and release ZIP. Add the row to the README table too.

Detail page requirements: hero, short fact panel, “what it does”, screenshots with honest captions,
install steps (ZIP and source), how it works, permissions/limits, privacy link and source/release links.

Privacy page requirements: data stored, network behavior, origins, permissions, retention, deletion,
contact and review date, in both languages.

Visual language:

- system font stack only; no external fonts;
- light and dark support through the existing palette and `light-dark()`;
- 1120 px content width, 16 px base radius, restrained shadows;
- one accent color per catalog (the current accent is violet);
- no carousels, autoplay, tracking embeds or cookie banners.

## 7. Documentation and release process

For each extension, create or update:

1. `extensions/<slug>/README.md` — problem, features, install, permissions, limits, development checks.
2. `extensions/<slug>/PRIVACY.md` — source for the public policy.
3. `extensions/<slug>/TESTING.md` — manual checklist with real scenarios and a failure report format.
4. `docs/extensions/<slug>.html` — catalog detail page.
5. `docs/privacy/<slug>.html` — public policy.
6. `docs/index.html` — catalog card.
7. `README.md` — catalog table row.

Release checklist:

```bash
# 1. Version and checks
node --check <every js file>
node -e "JSON.parse(require('fs').readFileSync('manifests/chromium.json','utf8'))"
node -e "JSON.parse(require('fs').readFileSync('manifests/gecko.json','utf8'))"

# 2. Separate packages, one manifest each, at the ZIP root
./tools/package-browsers.sh

# 3. Tag and release both assets (only with authorization)
gh release create <slug>-v<version> \
  dist/<slug>-chromium-<version>.zip \
  dist/<slug>-gecko-<version>.zip \
  --title "<Name> v<version>" --notes-file release/notes-<slug>-<version>.md
```

Before publishing: verify each ZIP content, install the Chromium build in a clean Chrome profile and
load the Gecko build temporarily in Firefox/Zen, check 404s, confirm the
privacy page is public, and wait for the Pages build to finish. After publishing: open the live page in
a browser, check console/network errors, and verify the release asset downloads.

## 8. Agent workflow

1. **Inspect first.** Read this file, the category README, the extension README/PRIVACY/TESTING and the
   existing `docs/` pattern. Check `git status` and remotes.
2. **State the scope.** One clear user problem, one slug, one page, one privacy policy, one release.
3. **Implement the smallest complete version.** Keep the manifest minimal, the UI consistent and the
   source dependency-free.
4. **Test locally.** Run syntax checks, open `preview/demo.html` or load the extension unpacked. Test
   the real target if credentials/session are available; otherwise say exactly what was not tested.
5. **Document.** README, privacy, testing, detail page, catalog card, table row.
6. **Review the page.** Desktop and narrow viewport, both languages, no broken assets, no overflow.
7. **Commit intentionally.** Do not mix unrelated extensions. Never commit secrets.
8. **Publish only when asked.** Push, create the release and enable/verify Pages only with authorization.
9. **Report.** End with links, checks actually run, and any remaining limitation.

## 9. Definition of done

- [ ] Every manifest parses; versions and browser-specific keys are consistent everywhere.
- [ ] The extension does one thing and does it completely.
- [ ] Permissions are minimal and documented.
- [ ] No network, secrets, analytics or personal data unless explicitly designed and disclosed.
- [ ] Source is readable, prefixed and free of remote code.
- [ ] The ZIP installs in a clean profile.
- [ ] README, PRIVACY, TESTING and CHANGELOG exist where applicable.
- [ ] Catalog card, detail page and privacy page are live and linked.
- [ ] The release asset downloads and contains the manifest at its root.
- [ ] Both languages and the narrow layout were reviewed.
- [ ] The final report states what was tested and what was not.

## 10. Related documents

- [`README.md`](README.md) — catalog and repository overview.
- [`ADDING-EXTENSIONS.md`](ADDING-EXTENSIONS.md) — the repeatable publishing checklist with code snippets.
- [`extensions/x-focus/README.md`](extensions/x-focus/README.md) — reference implementation of a public extension.
- [`docs/extensions/x-focus.html`](docs/extensions/x-focus.html) — reference detail page.
- [`docs/privacy/x-focus.html`](docs/privacy/x-focus.html) — reference privacy page.
