# Open Extensions

Public hub for small browser extensions. Each extension lives in its own folder, installs separately
and has a page explaining what it does, which permissions it needs and what it does not do.

- **Site:** https://sergioxp.github.io/extensions/
- **Source of the site:** [`docs/`](docs/)
- **Guide for adding extensions:** [`ADDING-EXTENSIONS.md`](ADDING-EXTENSIONS.md)
- **Agent standard:** [`AGENTS.md`](AGENTS.md)
- **License:** MIT

> Personal project. Not affiliated with, sponsored or endorsed by X Corp., Google or any other
> mentioned brand.

## Catalog

| Extension | Browser | What it does | Status | Source |
| --- | --- | --- | --- | --- |
| **X Focus** | **Chromium + Gecko** | Hides both X sidebars and keeps only the timeline, with a 75%/100%/custom width. | Open source, v1.3.0; separate ZIPs for each engine; not yet on a store | [`extensions/x-focus/`](extensions/x-focus/) |

## Principles

- **One extension, one folder.** No shared bundle, no workspace and no dependency between extensions.
- **Static site.** The catalog is plain HTML and CSS, served by GitHub Pages from `docs/`.
- **Explicit permissions.** Every listing states its browser permissions, network access and stored data.
- **Open by default.** Source, build instructions, changelog and release ZIPs are public.
- **No surprise telemetry.** If an extension needs a network service, its page says so before install.

These rules describe this repository, not a promise that every extension has the same architecture.

## Repository layout

```text
extensions/
├── README.md
├── AGENTS.md                  standards for agents and contributors
├── ADDING-EXTENSIONS.md       repeatable process for a new extension
├── LICENSE
├── extensions/
│   └── x-focus/               shared source
│       ├── manifests/         chromium.json + gecko.json
│       └── dist/              generated ZIPs, ignored by git
├── docs/                      GitHub Pages root
│   ├── index.html             catalog
│   ├── extensions/
│   │   └── x-focus.html       detail page
│   ├── privacy/
│   │   └── x-focus.html       privacy policy
│   └── assets/
│       ├── site.css
│       ├── site.js            optional ES/EN switch
│       ├── x-focus.png
│       └── screenshots/x-focus/
└── release/                   local ZIPs, ignored by git
```

## Local preview

There is no build step. Serve `docs/` with any static server:

```bash
python3 -m http.server 8080 --directory docs
# http://127.0.0.1:8080/
```

To preview the extension itself, generate both packages with
`extensions/x-focus/tools/package-browsers.sh`, load `extensions/x-focus/dist/chromium/` from
`chrome://extensions`, load `extensions/x-focus/dist/gecko/manifest.json` temporarily from
`about:debugging#/runtime/this-firefox` (Firefox 140+ or Zen), or open its `preview/demo.html` through
the same static server.

## Adding an extension

Read [`ADDING-EXTENSIONS.md`](ADDING-EXTENSIONS.md). In short:

1. Put the source in `extensions/<slug>/` and, if it supports both engines, add `manifests/chromium.json` and `manifests/gecko.json`.
2. Add a detail page in `docs/extensions/<slug>.html` and a policy in `docs/privacy/<slug>.html`.
3. Add the card to `docs/index.html` and the row to the catalog table above.
4. Add the icon and screenshots under `docs/assets/`.
5. Bump the manifest version, create a clean ZIP and publish a tag/release `<slug>-v<version>`.

## Releases

Each extension is released independently. Tags use `<slug>-v<version>` and release assets are clean
ZIPs with `manifest.json` at the ZIP root, one asset per engine. The current X Focus release is
[`x-focus-v1.3.0`](https://github.com/SergioXp/extensions/releases/tag/x-focus-v1.3.0):

- [`x-focus-chromium-1.3.0.zip`](https://github.com/SergioXp/extensions/releases/download/x-focus-v1.3.0/x-focus-chromium-1.3.0.zip)
- [`x-focus-gecko-1.3.0.zip`](https://github.com/SergioXp/extensions/releases/download/x-focus-v1.3.0/x-focus-gecko-1.3.0.zip)

The Gecko asset is unsigned: use it as a temporary add-on or sign it with AMO for permanent installation.

## Privacy

X Focus stores only local preferences (sidebar visibility, width and local UI notices) in browser storage; it makes no network requests and collects no data.
See the [X Focus policy](https://sergioxp.github.io/extensions/privacy/x-focus.html).

## License

MIT. See [`LICENSE`](LICENSE).
