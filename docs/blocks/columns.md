---
title: Columns block
description: The legacy columns block of mooBuilder, up to four columns side by side, each with a title and HTML content, kept for designs made before 0.10.0.
---

# Columns

A columns block sets up to four columns side by side, each with a title and free content.

::: info A block of earlier releases
Since 0.10.0 a design is laid out in [sections, rows and columns](/layout), and a row of several columns can hold any block. The columns block is kept so that the designs that have it render and can be edited as before, but **Add block** no longer offers it. For new designs, use a row with the columns you need.
:::

![A columns block with three columns in the footer zone](/images/block-columns.webp)

## Settings

| Setting | What it does |
|---|---|
| **Columns** | The list of columns, up to four. **Add another** adds one, **Remove** takes one away; drag the handle or use the arrows to reorder them. A new block starts with three. |
| **Title** | The heading of a column. |
| **Content (HTML)** | The content of a column, edited with Moodle's TinyMCE. |

## Zones

Every zone but the **Quiz page**, and every static page, where a design already has it.

## Notes

- Each column is at least 220 pixels wide. When the block is too narrow for all of them, it takes fewer columns, down to one. See [grids that follow the block](/blocks/#grids-that-follow-the-block).
- Its columns are not the columns of a row: they cannot hold other blocks, and they follow the width of the block, not the settings **On tablet** and **On phone** of a row.
