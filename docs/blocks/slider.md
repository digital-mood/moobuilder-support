---
title: Slider block
description: The slider block of mooBuilder, up to eight slides, one large slide at a time or a carousel of cards, with optional autoplay.
---

# Slider

A slider block holds up to eight slides, shown one at a time or as a line of cards that scrolls card by card.

## Variants

### Hero slides (the default)

One large slide at a time on a band of dark ink, each with a label, a title, a text, a button in the brand colour and an image. The design options can give it another background.

![A slider block in the variant Hero slides](/images/block-slider-hero.webp)

### Card carousel

A heading above a line of cards, each with an image, a title that links to its page and a short line, which scrolls card by card.

![A slider block in the variant Card carousel](/images/block-slider-cards.webp)

## Settings

| Setting | What it does |
|---|---|
| **Variant** | **Hero slides** or **Card carousel**. See [Variants](#variants). |
| **Label above the title** | A short label above the title. Only in **Card carousel**. |
| **Title** | The heading of the block. Left empty, it is not shown. Only in **Card carousel**. |
| **Introduction** | A short text under the title. Only in **Card carousel**. |
| **Level of the title** | **Heading 2**, or **Heading 3** for a block that sits under another heading of the page. See [the shared heading](/blocks/variants#the-shared-heading). |
| **Advance on their own** | On, the slides advance on their own. Off by default. |
| **Time on each slide** | How long each slide stays while they advance on their own: **5 seconds**, **7 seconds** or **10 seconds**. |
| **Slides** | The list of slides, up to eight. **Add another** adds one, **Remove** takes one away; drag the handle or use the arrows to reorder them. A new block starts with three. |
| &nbsp;&nbsp;**Image** | The image of the slide. |
| &nbsp;&nbsp;**Alternative text** | What the image shows, for screen readers. |
| &nbsp;&nbsp;**Decorative image** | On, the image adds nothing to the text around it: screen readers skip it and its alternative text is not used. |
| &nbsp;&nbsp;**Background colour** | The colour of the slide while it has no image. |
| &nbsp;&nbsp;**Label above the title** | A short label above the title of the slide. Only in **Hero slides**. |
| &nbsp;&nbsp;**Title** | The title of the slide. |
| &nbsp;&nbsp;**Text** | A short text. |
| &nbsp;&nbsp;**Button text** | The text of the button of the slide. Only in **Hero slides**. |
| &nbsp;&nbsp;**Link** | Where the button goes (**Hero slides**) or where the title links to (**Card carousel**). |

The texts of the heading, and the title, text and button of each slide, can be edited right in the preview.

## Zones

Every zone but the **Quiz page**, which takes only text, images, notices and dividers, and every static page.

## Notes

- Buttons go to the previous and the next slide, or to any one of them.
- While the slides advance on their own, a button stops and starts them. They never advance on their own for a visitor who asks for reduced motion, they stop while the pointer is over the block, and once the keyboard focus goes into it they stay stopped until that button starts them again. While they advance on their own they are not announced to screen readers.
- Without JavaScript every slide is shown, one below the other.
- In the preview of the editor the slider works as on the site and keeps its current slide while the preview is drawn again, but never advances on its own.
