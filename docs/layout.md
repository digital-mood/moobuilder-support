---
title: Sections, rows and columns
description: How a mooBuilder design is laid out in sections, rows and columns, the eight row layouts, and how rows stack on tablets and phones.
---

# Sections, rows and columns

A design is laid out in four levels, each one inside the one before:

| Level | What it is | What it holds |
|---|---|---|
| **Section** | A band of the page, as wide as the page. | One or more rows. |
| **Row** | A line of columns that share the width. | As many columns as its layout says, from one to four. |
| **Column** | A share of the width of its row. | Blocks, one under another. |
| **Block** | The content: a hero, a text, a button... See [Blocks](/blocks/). | |

Sections, rows and columns have [design options](/design-options) and [visibility](/visibility) of their own, like blocks. A section with a background colour or image, for example, puts every row inside it on that background.

![The editor with the row of the second section selected: the Structure tree with the row and its two columns, and its layout in the panel](/images/editor-structure.webp)

## The Structure tree

The **Structure** column at the left of the preview shows the design as a tree: sections, the rows of each section, the columns of each row and the blocks of each column, in the order they print. Each section, row and column folds with its arrow, so a long design stays easy to follow.

Selecting an entry opens its settings in the panel at the right. Clicking the preview selects too: a block selects the block, and clicking around blocks selects the column, row or section there, outlined with its name.

Sections, rows and blocks have these actions (columns stay where their row puts them):

- **Drag to reorder**: drag the handle to move it. A block can be dragged to another column, also of another row or section, and into an empty column.
- **Move up** and **Move down** do the same from the keyboard. At the edge of its column, a block moves into the next or previous column; at the edge of its section, a row moves into the next or previous section. That is the keyboard way to move them to another column or section.
- **Duplicate**: the copy appears right below the original, selected. It shares only its images with the original.
- **Rename** (sections and rows): a name of your own, with a double click, F2 or the pencil. It shows only in the editor.
- **Remove**: removes it, with everything inside. **Undo** brings it back.

The tree also tells you when a part has rules of its own: **Scheduled** when it has dates, **Limited** when it has other [visibility](/visibility) rules.

## Add a section, a row or a block

- **Add section**, at the end of the tree, opens the [template library](/editor#template-library): a blank section, a template or a saved section.
- **Add row**, inside each section, opens **Add a row**: choose how many columns it starts with. You can change it later.
- **Add block** is at the end of each column of the tree, in the panel of a column, and in the **+** between the blocks of the preview. It offers the [block types](/blocks/) the zone takes and your [saved blocks](/saved-blocks).

A new zone, or a zone you empty, says **This zone has nothing yet. Add a section, then add blocks to its columns.** It also offers the [starter templates](/getting-started#_2-choose-a-starting-point).

## Row layouts

The layout of a row says how many columns it has and how they share the width:

| Layout | Columns |
|---|---|
| **One column** | The whole width. |
| **Two columns, 1/2 + 1/2** | Two of the same width. |
| **Two columns, 1/3 + 2/3** | A narrow column, then a wide one. |
| **Two columns, 2/3 + 1/3** | A wide column, then a narrow one. |
| **Three columns, 1/3 each** | Three of the same width. |
| **Four columns, 1/4 each** | Four of the same width. |
| **Two columns, 1/4 + 3/4** | A very narrow column, then a wide one. |
| **Two columns, 3/4 + 1/4** | A wide column, then a very narrow one. |

A row can change its layout at any time, in the **Layout** tab of its panel. With fewer columns, the blocks of the columns it no longer has move to its last column: nothing is lost.

## Settings of each level

### Section

- **Design**: background colour, background image and its layer, space above and below, whether it goes [over the section above](/design-options#over-the-section-above), and width. A section has no alignment.
- **Visibility**: who sees the section, when and where.
- **Save section** keeps the whole section, with its rows, columns and blocks, to insert a copy in any zone. See [Saved blocks](/saved-blocks).
- **Duplicate** adds a copy right below it.

### Row

- **Layout**: **Columns** (the layout), **Gap** between the columns (**Small**, **Medium**, the default, or **Large**), **Vertical alignment** of the columns (**Top**, the default, **Middle** or **Bottom**), **A column with nothing to show** (**Keeps its place**, the default, or **Gives its room** to the other columns), and what the columns do **On tablet** and **On phone** (see below).
- **Design**: the options of a section. A row has no width of its own: it takes the width of its section.
- **Visibility**.

### Column

- **Layout**: its width, which the row sets (change it in the panel of the row), and the **Alignment** of its blocks. The alignment applies to every block in the column, unless a block sets its own.
- **Add block**.
- **Visibility**.

A block inside a row of several columns has no **Width** option: the column sets it.

## Tablets and phones

Each row says what its columns do on smaller screens:

| Setting | Choices | Default |
|---|---|---|
| **On tablet** (768 to 991 pixels wide) | **Keep columns** or **Stack** | **Keep columns** |
| **On phone** (below 768 pixels) | **Stack** or **Keep columns** | **Stack** |

Stacked columns keep their order, one under another, so the page reads the same on every screen. A column is never narrower than 10rem (160 pixels at the default text size): when the columns of a row do not fit at that width, four columns go two by two and fewer columns stack, also beside an open drawer of Moodle.

Check each row with the **Desktop width**, **Tablet width** and **Phone width** buttons of the top bar. See [The editor](/editor#preview).

## What takes room on the page

A section, a row of one column, or a column with no design options of its own takes no box on the page: the blocks inside it lay out as if it were not there. Empty sections and columns show in the editor as dashed boxes you can click; the site never shows them.

On the site, a part the visitor may not see is left out. In a row of several columns, a column with nothing to show keeps its place, empty, so the other columns keep their width, unless the row says **Gives its room**. A row or a section with nothing left to show is left out.

## Designs made before 0.10.0

Designs made with earlier releases were a list of blocks. On the update to 0.10.0, each block was put in a section of its own, with one row of one column, keeping its design options and its visibility, so every page looks the same as before. Imported files and saved blocks of earlier releases are upgraded the same way when they are read.

The **Columns** block of earlier releases still renders and can be edited where a design has it, but is no longer offered for new blocks: use a row of several columns instead. See [Columns](/blocks/columns).
