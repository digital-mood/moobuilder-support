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
![The editor with its five areas labelled](/images/editor-layout.png)
```

They were taken on 2026-12-18 on a clean Moodle 5.3.2 site with mooBuilder 0.3.0 (build
2026121806, commit `40b908b` of the plugin repository, installed from its zip), with Playwright
and headless Chromium at a viewport of 1440 by 900 pixels and a device scale factor of 1, in the
light colour mode; the two Design packs dialogues were taken 1100 pixels high, so that their whole list shows. `dark-mode.png` puts a light and a dark capture of the front page side by side,
at 1280 by 900 each, scaled to 75 %. Most are cropped to the element they show (a block, a
dialogue or the settings panel). The content is example content: the images are abstract
illustrations and initials made for the purpose, and the names are invented. The address of the
site is shown as `https://moodle.example.org` where the editor prints it.

Seven of them were taken again on 2026-12-19 for release 0.10.0, the same way, on a clean
Moodle 5.3.2+ site (build 20261215) with mooBuilder 0.11.0 (build 2026121906, tag `v0.11.0`,
installed from its zip), with a Spanish language pack of its `langconfig.php` alone so that the
editor offers translations: `editor-layout`, `editor-overview`, `design-tab`, `visibility-tab`,
and the new `editor-structure`, `translations` and `history`.

The 81 screenshots of release 0.11.0 were taken on 2026-12-19 on the same site, the same way:
the two variants of each new block type and of the frequently asked questions block
(`block-<type>-<variant>.png`), `block-variant-field`, `icon-picker`, and `add-block` again with
the new block types. Each block was published on a static page of its own and captured there, as a
visitor without a session, cropped to the block. The blocks that show the data of the person
looking (Moodle data and personal area: badges, calendar, upcoming deadlines, my courses,
progress, recently accessed, course analytics, recent forum posts, grades, participants, quiz
attempts and to do) show the example values of the preview of the editor: they were rendered for
that preview and captured on the dashboard of the site. The capture environment could not reach
openstreetmap.org, so the map area of the two map screenshots is a plain stand-in labelled
"Map of OpenStreetMap"; on a real site the map of OpenStreetMap shows there.

The 24 screenshots of release 0.12.0 were taken on 2026-12-19 the same way, on a new clean
Moodle 5.3.2+ site (build 20261215, PostgreSQL 18) with mooBuilder 0.12.0 (build 2026121910,
tag `v0.12.0`, installed from its zip), with the Company academy design pack, an invented menu
and invented categories, courses and people: the six new zones (`zone-enrol`, `zone-activity`,
`zone-report`, `zone-category`, `zone-category-own`, `zone-quiz-page`, `zone-signup` and
`zone-login-footer`, which replaces `zone-login`), the two variants of the new block types
(`block-catalogue-*`, `block-coursedetails-*`, `block-categoryheader-*`, `block-menu-header` and
`block-menu-footer`), the editor (`editor-navigation`, `editor-zone-group`,
`editor-category-select`, `editor-section-library`, `editor-new-page`, `editor-menus-list` and
`editor-menu`) and `add-block` again with the icons of every block type. The enrol, category and
catalogue pages were captured as a logged in user who is not enrolled, the activity and quiz pages
as an enrolled student, and the report as the administrator.

To replace one, take it again on a clean site at the same viewport and keep its file name. A
new screenshot goes in the same folder, with a name in lower case and hyphens.

## Known issues

- `npm audit` reports advisories in `esbuild` / `vite` (transitive dependencies of
  VitePress 1.6.4) with no fix available on the 1.x line. They only affect the local
  development server (`docs:dev`), not the static site that is published.

## Reporting sensitive issues

Issues are public. Never post credentials, personal data or production dumps. If a report
involves a security vulnerability, do not open a public issue: follow [SECURITY.md](SECURITY.md).
