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

## Known issues

- `npm audit` reports advisories in `esbuild` / `vite` (transitive dependencies of
  VitePress 1.6.4) with no fix available on the 1.x line. They only affect the local
  development server (`docs:dev`), not the static site that is published.

## Reporting sensitive issues

Issues are public. Never post credentials, personal data or production dumps. If a report
involves a security vulnerability, do not open a public issue: follow [SECURITY.md](SECURITY.md).
