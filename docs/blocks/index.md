---
title: Blocks
description: The thirteen block types of mooBuilder, what each one shows and which zones take it.
---

# Blocks

A design is laid out in [sections, rows and columns](/layout), and each column holds blocks. mooBuilder has thirteen block types. Each one has its own settings in the **Content** tab, and they all share the [design options](/design-options) and the [visibility](/visibility) settings.

| Block | What it shows |
|---|---|
| [Hero](/blocks/hero) | A large title, a subtitle and a button |
| [Text](/blocks/text) | Free HTML content |
| [Image](/blocks/image) | One image with its alternative text and a caption |
| [Columns](/blocks/columns) | Up to four columns, each with a title and HTML content. Kept for designs made before 0.10.0, no longer offered |
| [Courses](/blocks/courses) | Cards of courses of the site, a category, the visitor's own courses, or courses you choose |
| [Course header](/blocks/courseheader) | The category, name, teachers, activities and progress of the current course |
| [Button](/blocks/button) | A single call to action |
| [Cards](/blocks/cards) | Up to six cards, each with an image, a title, a short text and a link |
| [Video](/blocks/video) | A video played by the media players of the site |
| [Frequently asked questions](/blocks/faq) | Up to ten questions that open their answer |
| [Testimonials](/blocks/testimonials) | Up to six quotes, each with a name, a role and a photo |
| [Stats](/blocks/stats) | Up to six figures, each with a label |
| [Divider](/blocks/divider) | A line, a short bar or a blank space |

## Which zones take which blocks

Most blocks go anywhere. Two rules limit them:

- The **Error page** and the **Maintenance page** print while the site may be in a limited state, so they take no block that reads data of the site when it is displayed: no **Courses** and no **Course header**.
- The **Course header** goes only in the **Course** zone.

| Block | Front page, login, dashboard, header, footer | Course | Error and maintenance pages | Static pages |
|---|---|---|---|---|
| Courses | Yes | Yes | No | Yes |
| Course header | No | Yes | No | No |
| Every other block | Yes | Yes | Yes | Yes |

**Add block** only offers the types the zone takes. A design with a block its zone does not take is refused, also on [import](/import-export).

## Grids that follow the block

The columns, courses, cards, testimonials and stats blocks lay their items on a grid that follows the width of the block, not of the window. Each column is at least 220 pixels wide (160 for stats), and the grid takes as many columns as fit, up to what the block asks for. When the items do not fit one row, the last row keeps what is left. When that last row would be half empty or more, the items are shared out in rows of the same length instead, if that adds at most one row: four items where three fit go in two rows of two, six where four fit in two rows of three. A grid never drops to one column while two fit.

## Texts and languages

Texts are formatted by Moodle when a page is displayed, never when the design is saved. HTML content goes through the text filters enabled on your site, such as the multi-language content filter. Short texts (titles, labels, names) are formatted like other names in Moodle, so filters apply to them only when **Filter all strings** is on in the filter settings of the site.
