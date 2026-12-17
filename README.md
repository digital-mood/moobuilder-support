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

The pages mark the place of each screenshot with an HTML comment, which shows nothing on the site:

```
<!-- screenshot: /images/editor-layout.png | the editor with the front page zone, ... -->
```

To add one, put the PNG in `docs/public/images/` with the name of the comment, and replace the
comment with the image and a short alternative text:

```
![The editor with its five areas](/images/editor-layout.png)
```

Pending screenshots:

| File | Page | What it shows |
|---|---|---|
| `block-button.png` | `docs/blocks/button.md` | Three button blocks one under the other with the looks Brand colour, Secondary colour and Outline |
| `block-cards.png` | `docs/blocks/cards.md` | A cards block with three cards, each with an image, a title and a text |
| `block-columns.png` | `docs/blocks/columns.md` | A columns block with three columns in the footer zone |
| `block-courseheader.png` | `docs/blocks/courseheader.md` | A course header on the main page of a course, with the brand background, the teacher, the activities, the progress bar and the course image |
| `block-courses.png` | `docs/blocks/courses.md` | A courses block with a title and six course cards on two rows |
| `block-divider.png` | `docs/blocks/divider.md` | The three styles of divider between text blocks: Line, Short bar and Blank space |
| `block-faq.png` | `docs/blocks/faq.md` | A frequently asked questions block with a title and three questions, the second one open |
| `block-hero.png` | `docs/blocks/hero.md` | A hero on the front page with a background image, the dark layer, a title, a subtitle and a button |
| `block-image.png` | `docs/blocks/image.md` | An image block with a caption, and its Content tab with the thumbnail of the image |
| `block-stats.png` | `docs/blocks/stats.md` | A stats block with a title and four figures |
| `block-testimonials.png` | `docs/blocks/testimonials.md` | A testimonials block with a title and three quotes with names, roles and photos |
| `block-text.png` | `docs/blocks/text.md` | A text block with a heading, a paragraph and a list, and its Content tab open with TinyMCE |
| `block-video.png` | `docs/blocks/video.md` | A video block with a YouTube video in the player of the site and a caption |
| `design-tab.png` | `docs/design-options.md` | The Design tab of a hero block with the brand colour as background and a background image with the dark layer |
| `editor-layout.png` | `docs/editor.md` | The editor with the front page zone, labelled areas: navigation at the left, top bar, block list, preview, settings panel |
| `add-block.png` | `docs/editor.md` | The Add a block dialogue with the Block types tab open |
| `design-packs.png` | `docs/getting-started.md` | The Design packs dialogue with the three packs and the list of what the chosen pack saves as drafts |
| `starter-templates.png` | `docs/getting-started.md` | An empty front page zone showing Start from a template with the three front page templates |
| `global-styles.png` | `docs/global-styles.md` | The Global styles view with a custom brand colour, an uploaded font and the sample components in the preview |
| `dark-mode.png` | `docs/global-styles.md` | The same front page design in light mode and dark mode side by side |
| `import-export.png` | `docs/import-export.md` | The Import or export this zone dialogue with the Export and Import sections |
| `pack-summary.png` | `docs/import-export.md` | The Design packs dialogue with the University pack chosen and the list of zones it saves as drafts |
| `editor-overview.png` | `docs/overview.md` | The editor with the front page zone open, a hero block selected and its Content tab in the panel |
| `saved-blocks.png` | `docs/saved-blocks.md` | The Saved blocks tab of Add a block with two saved blocks |
| `pages-list.png` | `docs/static-pages.md` | The Pages view with three pages in different states and the New page button |
| `page-settings.png` | `docs/static-pages.md` | The editor of a static page with no block selected and the Page settings in the panel |
| `visibility-tab.png` | `docs/visibility.md` | The Visibility tab of a block with Logged in users on, Guests off and one role chosen |
| `zone-login.png` | `docs/zones.md` | The login page with a login zone design (a hero with a background image) in the left panel |

## Known issues

- `npm audit` reports advisories in `esbuild` / `vite` (transitive dependencies of
  VitePress 1.6.4) with no fix available on the 1.x line. They only affect the local
  development server (`docs:dev`), not the static site that is published.

## Reporting sensitive issues

Issues are public. Never post credentials, personal data or production dumps. If a report
involves a security vulnerability, do not open a public issue: follow [SECURITY.md](SECURITY.md).
