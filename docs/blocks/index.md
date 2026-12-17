---
title: Blocks
description: The thirteen block types of mooBuilder, what each one shows and which zones take it.
---

# Blocks

A design is an ordered list of blocks. mooBuilder has thirteen block types. Each one has its own settings in the **Content** tab, and they all share the [design options](/docs/design-options) and the [visibility](/docs/visibility) settings.

| Block | What it shows |
|---|---|
| [Hero](/docs/blocks/hero) | A large title, a subtitle and a button |
| [Text](/docs/blocks/text) | Free HTML content |
| [Image](/docs/blocks/image) | One image with its alternative text and a caption |
| [Columns](/docs/blocks/columns) | Up to four columns, each with a title and HTML content |
| [Courses](/docs/blocks/courses) | Cards of courses of the site, a category, the visitor's own courses, or courses you choose |
| [Course header](/docs/blocks/courseheader) | The category, name, teachers, activities and progress of the current course |
| [Button](/docs/blocks/button) | A single call to action |
| [Cards](/docs/blocks/cards) | Up to six cards, each with an image, a title, a short text and a link |
| [Video](/docs/blocks/video) | A video played by the media players of the site |
| [Frequently asked questions](/docs/blocks/faq) | Up to ten questions that open their answer |
| [Testimonials](/docs/blocks/testimonials) | Up to six quotes, each with a name, a role and a photo |
| [Stats](/docs/blocks/stats) | Up to six figures, each with a label |
| [Divider](/docs/blocks/divider) | A line, a short bar or a blank space |

## Which zones take which blocks

Most blocks go anywhere. Two rules limit them:

- The **Error page** and the **Maintenance page** print while the site may be in a limited state, so they take no block that reads data of the site when it is displayed: no **Courses** and no **Course header**.
- The **Course header** goes only in the **Course** zone.

| Block | Front page, login, dashboard, header, footer | Course | Error and maintenance pages | Static pages |
|---|---|---|---|---|
| Courses | Yes | Yes | No | Yes |
| Course header | No | Yes | No | No |
| Every other block | Yes | Yes | Yes | Yes |

**Add block** only offers the types the zone takes. A design with a block its zone does not take is refused, also on [import](/docs/import-export).

## Grids that follow the block

The columns, courses, cards, testimonials and stats blocks lay their items on a grid that follows the width of the block, not of the window. Each column is at least 220 pixels wide (160 for stats), and the grid takes as many columns as fit, up to what the block asks for. When the items do not fit one row, the last row keeps what is left. When that last row would be half empty or more, the items are shared out in rows of the same length instead, if that adds at most one row: four items where three fit go in two rows of two, six where four fit in two rows of three. A grid never drops to one column while two fit.

## Texts and languages

Texts are formatted by Moodle when a page is displayed, never when the design is saved. HTML content goes through the text filters enabled on your site, such as the multi-language content filter. Short texts (titles, labels, names) are formatted like other names in Moodle, so filters apply to them only when **Filter all strings** is on in the filter settings of the site.
