# moobuilder-support

Public documentation and support portal for **mooBuilder**, a product by **digitalMood**.

- Documentation site: https://support.moobuilder.io
- Product site: https://moobuilder.io
- Bug reports and feature requests: [GitHub Issues](https://github.com/digital-mood/moobuilder-support/issues/new/choose)

This repository does not contain the mooBuilder source code.

## Local development

Requires Node.js 20 or later.

```bash
npm ci
npm run docs:dev      # local dev server
npm run docs:build    # production build (docs/.vitepress/dist), fails on dead links
npm run docs:preview  # preview the production build
```

The site is built with [VitePress](https://vitepress.dev) and deployed to GitHub Pages by
`.github/workflows/deploy.yml` on every push to `main`. `docs/public/CNAME` holds the custom
domain, `support.moobuilder.io`.

## Layout

- `docs/index.md` is the home page. The other Markdown files in `docs/` are the pages, served at
  the root of the site (`docs/editor.md` is `/editor`, `docs/blocks/hero.md` is `/blocks/hero`).
- `docs/.vitepress/config.ts` holds the navigation, the sidebar, the footer and the address of the
  site (`siteUrl`), used for the canonical link, the Open Graph tags and `sitemap.xml`.
- `docs/.vitepress/theme/` extends the default theme: the mooBuilder logo, the design tokens in
  light and dark, Inter, and the footer with the trademark notices on every page.

## Design tokens and fonts

`docs/.vitepress/theme/tokens.css` is a verbatim copy of `styles/tokens.css` of the mooBuilder
plugin, the CSS export of its Figma tokens: do not edit it by hand. Its dark values apply under
`[data-bs-theme="dark"]`, the attribute of Moodle; `tokens-dark.css` repeats them under
`html.dark`, the class VitePress uses, so copy the dark block there too after a new export.
`custom.css` maps the variables of VitePress onto the tokens.

The Inter files in `docs/.vitepress/theme/fonts/` are under the SIL Open Font License
(`fonts/OFL.txt`).

## Screenshots

The screenshots of the pages are in place, in `docs/public/images/`, each shown with a short
alternative text:

```
![The editor with its five areas labelled](/images/editor-layout.webp)
```

All of them were taken on 2026-12-28 for release 1.0.0, on a clean Moodle 5.3.2+ site (build
20261215, PostgreSQL 18) with mooBuilder 1.0.0 (build 2026122706, tag `v1.0.0`), with Playwright
and headless Chromium at a viewport of 1440 by 900 pixels and a device scale factor of 2, in the
light colour mode. They are WebP files of 1600 pixels wide at most. An image narrower than the
page says its width after it, `{width=340}`.

- **The site** uses the design pack Online academy with its own colours, a navigation bar with a
  top row and a menu, and invented courses, people, marks and events. The images are the ones of
  the design packs.
- **The blocks** (`block-<type>-<variant>`) were rendered one by one with the templates and the
  styles of the site, and cropped. The blocks that read data show the data of an invented learner,
  or of the teacher of the course for the course analytics and the participants.
- **Two stand-ins**: the capture environment could not reach openstreetmap.org, so the map of the
  two map screenshots is a drawing, and `block-video` shows the drawing of a player that
  mooBuilder uses as the example of that block.
- **The languages** offered by the editor and the language selector come from language packs with
  their `langconfig.php` alone.
- The address of the site is shown as `https://moodle.example.org` where the editor prints it.

Three were taken on 2026-12-29 with release 1.0.1 (build 2026122902, tag `v1.0.1`), on the same site:
`block-gallery-grid`, `block-todo-summary` and `design-layer`. The dialogues of the design packs, of
**Add a block** and of **Add a section** were compared with 1.0.1 and look the same.

The videos are in `docs/public/videos/`: MP4 (H.264) of 1600 by 1000 pixels, without sound, each with
its poster `<name>-poster.webp`, recorded on the same site with release 1.0.0. They have no sound, so
the line under each one says what it shows. They load only when somebody plays them (`preload="none"`).

To replace a screenshot, take it again on a clean site at the same viewport and keep its file name. A
new screenshot goes in the same folder, with a name in lower case and hyphens.

## Known issues

- `npm audit` reports advisories in `esbuild` / `vite` (transitive dependencies of
  VitePress 1.6.4) with no fix available on the 1.x line. They only affect the local
  development server (`docs:dev`), not the static site that is published.

## Reporting sensitive issues

Issues are public. Never post credentials, personal data or production dumps. If a report
involves a security vulnerability, do not open a public issue: follow [SECURITY.md](SECURITY.md).
