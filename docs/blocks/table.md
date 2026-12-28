---
title: Table block
description: The table block of mooBuilder, a table written with the table tools of TinyMCE, striped or bordered, with a column of statuses shown as badges.
---

# Table

A table block holds a table you write with the table tools of Moodle's TinyMCE.

## Variants

### Striped (the default)

Every other row tinted.

![A table block in the variant Striped](/images/block-table-striped.webp)

### Bordered

A border around every cell.

![A table block in the variant Bordered](/images/block-table-bordered.webp)

## Settings

| Setting | What it does |
|---|---|
| **Variant** | **Striped** or **Bordered**. See [Variants](#variants). |
| **Label above the title** | A short label above the title. |
| **Title** | The heading of the block. Left empty, it is not shown. |
| **Introduction** | A short text under the title. |
| **Level of the title** | **Heading 2**, or **Heading 3** for a block that sits under another heading of the page. See [the shared heading](/blocks/variants#the-shared-heading). |
| **Table** | The table, edited with Moodle's TinyMCE and its table tools. A new block starts with a small example table. |
| **Status column** | The column whose cells can show as badges: **None** (the default) or **Column 1** to **Column 8**. See [Statuses](#statuses). |
| **Statuses** | The list of statuses, up to twelve. |
| &nbsp;&nbsp;**Text, exactly as in the cells** | The text of the status. |
| &nbsp;&nbsp;**Tone** | **Success**, **Warning**, **Danger**, **Information** or **Neutral**. |

The texts of the heading can be edited right in the preview.

## Statuses

A column of the table can show badges, such as *Open*, *Few places left* or *Full*.

1. Write the table with the plain text of each status in one column.
2. Choose that column in **Status column**.
3. Add each status to **Statuses**, with its text and its tone.

A cell of that column whose text is exactly the text of a status, letter case included, shows as a badge. Any other cell stays as you wrote it, also one that holds a link or an image. The colours of the badges follow light and dark mode. On a [translated](/translations) table, translate the statuses too: the cells are compared in the language shown.

![A table block with a column of statuses shown as badges](/images/block-table-statuses.webp)

## Zones

Every zone but the **Quiz page**, which takes only text, images, notices and dividers, and every static page.

## Notes

- A table wider than the block scrolls sideways in a region of its own, which the keyboard can reach and screen readers name by the title of the block.
- Mark the first row as a header row in TinyMCE, so that screen readers read each cell with its column.
- Styles of your own inside the cells are not kept. For badges, use the [statuses](#statuses).
