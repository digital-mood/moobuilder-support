---
title: Table block
description: The table block of mooBuilder, a table written with the table tools of TinyMCE, striped or bordered.
---

# Table

A table block holds a table you write with the table tools of Moodle's TinyMCE.

## Variants

### Striped (the default)

Every other row tinted.

![A table block in the variant Striped](/images/block-table-striped.png)

### Bordered

A border around every cell.

![A table block in the variant Bordered](/images/block-table-bordered.png)

## Settings

| Setting | What it does |
|---|---|
| **Variant** | **Striped** or **Bordered**. See [Variants](#variants). |
| **Label above the title** | A short label above the title. |
| **Title** | The heading of the block. Left empty, it is not shown. |
| **Introduction** | A short text under the title. |
| **Level of the title** | **Heading 2**, or **Heading 3** for a block that sits under another heading of the page. See [the shared heading](/blocks/variants#the-shared-heading). |
| **Table** | The table, edited with Moodle's TinyMCE and its table tools. A new block starts with a small example table. |

The texts of the heading can be edited right in the preview.

## Zones

Every zone but the **Quiz page**, which takes only text, images, notices and dividers, and every static page.

## Notes

- A table wider than the block scrolls sideways in a region of its own, which the keyboard can reach and screen readers name by the title of the block.
- Mark the first row as a header row in TinyMCE, so that screen readers read each cell with its column.
- Badges and styles of their own inside the cells are not kept. See [Known limitations](/known-limitations).
