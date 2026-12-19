---
title: Changelog
description: Public release notes for mooBuilder, the changes that matter to site administrators, with upgrade notes where an upgrade needs action.
---

# Changelog

Public release notes for mooBuilder.

These notes cover the changes that are visible to site administrators and visitors. See
[Updating](/updating) for how to install a new version.

::: info Where this changelog starts
The public changelog starts at **0.2.0**. Earlier releases are not listed here.
:::

<!-- Add new releases directly below this line, newest first, with the same headings. -->

## 0.10.0 (2026-12-18)

### Added

- **Sections, rows and columns.** A design is now laid out in sections, which hold rows, which
  hold columns of blocks. A row has one of eight layouts, from one column to four, with its gap,
  its vertical alignment, and whether its columns keep side by side or stack on a tablet and on a
  phone. Sections and rows have design options and visibility of their own, and columns have
  their visibility and the alignment of their blocks. See [Sections, rows and columns](/layout).
- **The Structure tree.** The editor shows the design as a tree of sections, rows, columns and
  blocks, which fold, in place of the block list. Blocks are dragged to another column, row or
  section, also with the arrows from the keyboard, and clicking around blocks in the preview
  selects the column, row or section there. See [The editor](/editor#structure-tree).
- **Save a whole section** with its rows, columns and blocks, to insert a copy in any zone. See
  [Saved blocks](/saved-blocks).
- **Tablet preview.** **Tablet width** draws the preview in a frame 768 pixels wide, with the
  styles of a tablet, next to **Desktop width** and **Phone width**. See [Preview](/editor#preview).
- **Visibility by date, device and language.** Any section, row, column or block can show from a
  date and until another, in the time zone of the site, be hidden on desktop, tablet or phone, and
  show only in some languages. The **Visibility** tab groups its settings in **Audience**,
  **Schedule**, **Devices** and **Languages**. See [Visibility](/visibility).
- **Translations.** On a site with several languages, the texts of every block are translated
  field by field from the editor, with no multi-language syntax to write. Visitors see the
  translation of their language, then of its parent language, then the default text. See
  [Translations](/translations).
- **Version history.** The last 20 published versions of each zone, static page and the global
  styles are kept, with who published them and when, to preview read only and to restore as a
  draft. See [Version history](/history).

### Changed

- **Designs of earlier releases are upgraded and look the same.** On the update, each block of a
  design is put in a section of its own with one row of one column, keeping its design options and
  its visibility. Import files and saved blocks of earlier releases are upgraded the same way.
- **The columns block is no longer offered** for new blocks: use a row of several columns. Designs
  that have it render and edit as before. See [Columns](/blocks/columns).
- **The maintenance page is rendered in the default language of the site**, whoever publishes it.
- **The privacy export includes the versions a user published.** See [Privacy](/privacy).

## 0.9.0 (2026-12-18)

### Added

- **Import and delete designs from the command line.** The theme now comes with
  `cli/import_design.php`: import an export file as drafts, or publish it straight away with
  `--publish`, and delete the design of a zone with `--delete --zone=<zone>`. `--delete`
  always needs `--zone`: without it the script deletes nothing and stops with an error. See
  [From the command line](/import-export#from-the-command-line).

### Changed

- **Uninstalling leaves nothing behind.** Besides what Moodle removes, uninstalling now deletes
  the stored maintenance page and the editor navigation preference of each admin. See
  [Uninstalling](/uninstalling).
- **Static pages a visitor may not see answer page not found.** A logged in visitor outside the
  cohorts of a page, and the guest user, get Moodle's page not found instead of an error page. A
  page never published answers page not found before any login. See
  [What visitors see](/static-pages#what-visitors-see).
- **Static pages answer page not found while mooBuilder is not the active theme**, instead of a
  blank page, and the **Pages** view of the editor shows a notice about it.
- **The status says Not published** for a zone or a static page that was never published, instead
  of **Published**. See [Top bar](/editor#top-bar).
- **The login template is now called Greeting** and no longer repeats the heading that Moodle's
  login form prints below it.
- **Design packs no longer include the stats block**, so they show no placeholder figures. The
  **Training portal** template offered on its own keeps them.
- **Accessibility review (WCAG 2.1 AA).** The content zones are inside the main region of the
  page, links in the text of blocks are underlined, the dark layer over a background image is
  darker (black at 60 %), the text over a background colour turns black on middle tones, and a
  static page has its title as its main heading. In the editor, the focus stays on the nearest
  control after a block is moved, duplicated or removed, changes are announced to screen readers,
  the editor is usable in a narrow window, and the contrast of the colours you pick is shown with
  a warning when it is low. See [Design options](/design-options) and
  [Global styles](/global-styles). What is left is in [Known limitations](/known-limitations).
- **Discarding a draft can be undone until your next change.** The notice stays for 20 seconds,
  takes the focus to **Undo** when you discarded from the keyboard, and Ctrl+Z (Cmd+Z on a Mac)
  still brings the draft back after it is gone. See [Discard and undo](/editor#discard-and-undo).

### Fixed

- **Importing a file with fonts or images no longer fails.**
- **An emptied one line text stays editable in the preview**: it keeps a dashed box you can click.
- **Bold text shows as bold with an uploaded font of a single weight.** The font was offered for
  every weight, so bold text kept the weight of the file. It is now the normal weight and the
  browser makes bold from it. See [Fonts](/global-styles#fonts).

## 0.3.0 (2026-12-17)

### Added

- **Course zone and the course header block.** One design printed at the top of the main page of
  every course. The [course header](/blocks/courseheader) block shows the category, the name,
  the teachers, the number of activities and the progress of the course being viewed.
- **Error and maintenance pages.** Two new zones, under **System pages**: one above Moodle's error
  message and page not found, one on the maintenance page. See [Zones](/zones).
- **Static pages.** Standalone pages built with blocks, with their own address, access rules and
  search engine setting. See [Static pages](/static-pages).
- **Import and export.** Move the published designs, static pages and global styles, with their
  images and fonts, between sites as one file. An import is always saved as drafts. See
  [Import, export and design packs](/import-export).
- **Design packs.** Three packs (University, Company academy, Community school) give every zone a
  design and set the global styles at once, as drafts.
- **Edit texts on the preview.** Click a one line text, such as a title or a button label, and
  type it right there.

### Changed

- **Grids keep rows of the same length only when it costs at most one row.** Otherwise every
  column that fits is used and the last row stays short.
- **An uploaded image with the same content as a stored one is reused** instead of being stored
  twice.

## 0.2.0 (2026-12-17)

### Added

- **A new look for the editor**, full screen, with **Back to Moodle** in its top bar and a
  **mooBuilder** link in the primary navigation of Moodle for the admins who can use it.
- **Starter templates** for every zone that has no blocks yet. See [First steps](/getting-started).
- **Visibility by role and cohort**, besides logged in users and guests. See
  [Block visibility](/visibility).
- **Saved blocks**: keep a block and insert a copy of it in any zone. See
  [Saved blocks](/saved-blocks).
- **Dark mode**: zones and blocks follow the colour mode of Boost. See
  [Dark mode](/global-styles#dark-mode).
- **Three block types**: [Testimonials](/blocks/testimonials), [Stats](/blocks/stats) and
  [Divider](/blocks/divider).
- **Undo a discard**: **Discard draft** acts at once and shows a notice with **Undo**. See
  [Discard and undo](/editor#discard-and-undo).

### Changed

- **Grids follow the width of the block**, not of the window. See
  [Grids that follow the block](/blocks/#grids-that-follow-the-block).
