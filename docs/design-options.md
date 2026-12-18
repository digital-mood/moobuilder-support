---
title: Design options
description: The Design tab every mooBuilder block has, background colour, background image and its layer, space above and below, alignment and width.
---

# Design options

Every block, whatever its type, has the same **Design** tab. Left alone, a block looks as its type draws it: every option starts at **Default**.

<!-- screenshot: /images/design-tab.png | the Design tab of a hero block with the brand colour as background and a background image with the dark layer -->

## Background colour

**Background colour** gives the block a background:

- **Brand colour** and **Secondary colour** follow the [global styles](/global-styles) (**Follows the global styles.**). Change the colour there and every block that uses it changes with it.
- **Other colour** is any colour you pick.
- **Remove the background colour** goes back to none.

The text of the block turns white or dark, whichever reads better on the colour you choose, and black on middle tones where neither reaches a contrast of 4.5:1. Under the colour the tab shows the contrast of the text with it, and warns you when it is below 4.5:1. In [dark mode](/global-styles#dark-mode) the brand and secondary backgrounds keep the colours of the global styles.

## Background image

**Background image** covers the whole block, centred, over its background colour, which shows while the image loads. Upload it from the field; the field shows a thumbnail of the current image. **Remove image** takes it away.

Once the block has an image, **Layer over the image** appears. The layer keeps the text readable:

| Choice | Effect |
|---|---|
| **Dark, with light text** (the default) | A dark layer (black at 60 %), white text. |
| **Light, with dark text** | A light layer, dark text. |
| **None** | No layer. The text keeps the colour that goes with the background colour. The tab reminds you: **Without a layer, the text keeps its colour over the image. Check that it can be read.**, and the block list marks the block with **Check contrast**. |

Adding, changing or removing the image is a step of its own for **Undo**. A duplicated block uses the same image file. If an image is deleted from the site, the block shows as if it had none.

## Space above and below

**Space above and below**: **Default** (as the block comes), **None**, **Small** or **Large**.

## Alignment

**Alignment**: **Default** (as the block comes), **Left**, **Centre** or **Right**. It aligns the content of the block; a [button](/blocks/button) block, for example, is placed by it.

## Width

**Width**: **Default** (same as the page content), **Narrow** or **Full width**.

On pages with a limited width (a course, the dashboard, the site Home page), Moodle shows an open drawer, such as the course index or the blocks drawer, as a card beside the content column. With a drawer open, the content zones (front page, dashboard, course, error) take the width of the content column, and a full width block spans that column. With the drawers closed they span the whole width. The header and footer zones always span the whole width. See [Zones](/zones).
