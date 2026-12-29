---
title: Design options
description: The Design tab of mooBuilder blocks, sections and rows, background colour, background image and its layer, space above and below, alignment and width.
---

# Design options

Every block, whatever its type, has the same **Design** tab. Left alone, a block looks as its type draws it: every option starts at **Default**, which says the value it gives, such as **Default (left)**.

[Sections and rows](/layout) have the same tab, with two differences: a section has no **Alignment**, and a row has no **Width**, since it takes the width of its section. A background on a section or a row spans every row or column inside it. A column has no design tab: its panel sets only the alignment of its blocks.

![The Design tab of a hero block, with the background colours, the background image, the space, the alignment and the width](/images/design-tab.webp){width=340}

## Background colour

**Background colour** gives the part a background, from a row of swatches:

- **Brand colour** and **Secondary colour** follow the [global styles](/global-styles). Change the colour there and every part that uses it changes with it.
- **Light** and **Dark** follow the colour mode of the page, so their text stays readable in both.
- **Custom colours**, once unlocked for the site, add the colours of the palette and **A colour of your own**. Locked, the field offers **Unlock**. See [Custom colours](/global-styles#custom-colours).

The text turns white or dark, whichever reads better on the colour, and black on middle tones where neither reaches a contrast of 4.5:1. Short checks under the colour show the contrast, and warn you below 4.5:1. In [dark mode](/global-styles#dark-mode) the brand and secondary backgrounds keep the colours of the global styles.

A colour of your own has two more settings:

| Setting | What it does |
|---|---|
| **Text over it** | **Automatic**, **Dark** or **White**. |
| **Dark version** | The colour in dark mode. **Automatic** keeps the hue and darkens it, with the same contrast for the text; **Same** keeps the colour; **Choose** lets you pick it. |

## Background image

**Background image** covers the whole block, centred, over its background colour, which shows while the image loads. Upload it from the field; the field shows a thumbnail of the current image. **Remove image** takes it away.

![The background image of a block and the six choices of Layer over the image](/images/design-layer.webp){width=340}

Once the block has an image, **Layer over the image** appears. The layer keeps the text readable:

| Choice | Effect |
|---|---|
| **Dark, with light text** (the default) | A dark layer (black at 60 %), white text. |
| **Light, with dark text** | A light layer, dark text. |
| **Gradient from the text side** | Black behind the text, fading to leave the rest of the image as it is. White text. |
| **Light gradient from the text side** | The same in white, with dark text. |
| **Gradient from below** | Black from the bottom. White text. |
| **None** | No layer. The text keeps the colour that goes with the background colour. The tab reminds you: **Without a layer, the text keeps its colour over the image. Check that it can be read.**, and the block list marks the block with **Check contrast**. |

Adding, changing or removing the image is a step of its own for **Undo**. A duplicated block uses the same image file. If an image is deleted from the site, the block shows as if it had none.

## Space above and below

**Space above and below**: **Default** (as the block comes), **None**, **Small** or **Large**.

## Over the section above

Sections only. **Over the section above** moves the section up over the bottom of the one above it: **None** (the default), **Small** or **Large**. The section above makes room for it, so nothing is covered. The first section of a zone stays where it is.

## Alignment

**Alignment**: **Default** (as the block comes), **Left**, **Centre** or **Right**. It aligns the content of the block; a [button](/blocks/button) block, for example, is placed by it.

## Width

**Width**: **Default** (same as the page content), **Narrow**, **Wide** (a wider column, with larger titles) or **Full width**. A block inside a row of several columns has no width option: the column sets it.

On pages with a limited width (a course, the dashboard, the site Home page), Moodle shows an open drawer, such as the course index or the blocks drawer, as a card beside the content column. With a drawer open, the content zones take the width of the content column, and a full width block spans that column. With the drawers closed they span the whole width. The header and footer zones always span the whole width. See [Zones](/zones).
