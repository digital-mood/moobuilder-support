---
title: Hero block
description: The hero block of mooBuilder, a large title, a subtitle and up to two buttons, over an image, beside one, as a band or in a card.
---

# Hero

A hero is the large opening part of a page: a title, a subtitle and up to two buttons. It usually goes first on the front page or in the login panel.

## Variants

### Default

The texts over the background of the block, often an image under a layer.

![A hero block in the variant Default, over a background image](/images/block-hero-default.webp)

### Split

The texts at one side and an image at the other.

![A hero block in the variant Split, the texts beside an image](/images/block-hero-split.webp)

### Band

A low band with the texts at one side and the buttons at the other, such as a call to action before the footer.

![A hero block in the variant Band](/images/block-hero-band.webp)

### Card

The texts in a solid box over the background image.

![A hero block in the variant Card, the texts in a box over the image](/images/block-hero-card.webp)

## Settings

| Setting | What it does |
|---|---|
| **Variant** | **Default**, **Split**, **Band** or **Card**. See [Variants](#variants). |
| **Label above the title** | A short label above the title. |
| **Look of the label** | **Text**, **Pill** or **Outline**. The pill takes the colour of the first button, or an outline when that colour is automatic. |
| **Title** | The large heading. |
| **Title size** | **Default**, **Large** or **Display**. Large and Display grow with the screen and never cut a word on a phone. |
| **Subtitle** | A sentence below the title. Left empty, it is not shown. |
| **Button label** | The text of the button. |
| **Button link** | Where the button goes. |
| **Button colour** | **Automatic**, **Brand** or **Secondary**. |
| **Button colour of your own** | A colour of the palette or any other, while the [custom colours](/global-styles#custom-colours) are unlocked. It takes the place of **Button colour**, and its text is dark or white, whichever reads better. |
| **Second button label** | The text of a second, outlined button. |
| **Second button link** | Where the second button goes. |
| **Image** | The image beside the texts. Only in **Split**. |
| **Alternative text of the image** | What screen readers say instead of the image. Only in **Split**. |
| **Decorative image** | On, screen readers skip the image. Only in **Split**. |
| **Image side** | **End** (the right in English) or **Start**. Only in **Split**. |
| **Image reaches** | **Edge of the screen**, **Edge of the screen, one corner rounded**, **Content column**, **Card with the text** or **Edge of the screen, fading into the background**. Only in **Split**. |
| **Part of the image in sight** | **Centre**, **Top** or **Bottom**: the part that stays when the image is cut to its place. With **Top** or **Bottom** the image is taller on small screens. Only in **Split**. |
| **Keep the image in sight** | On, the box is narrower and, on small screens, the image goes under it. Only in **Card**. |

A button only shows when it has both a label and a link. The label above the title, the title, the subtitle and the labels of the buttons can be edited right in the preview.

The image of **Default** and **Card** is the background image of the [design options](/design-options), with the layer that keeps the text readable.

## Greeting the person by name

Write `{firstname}` in the title or the subtitle to greet the person by their first name, such as *Welcome back, {firstname}*. Visitors without an account see the sentence without the name.

## Zones

Every zone but the **Quiz page**, which takes only text, images, notices and dividers, and every static page.

## Notes

- In the login zone, a hero stretches to fill the left panel of the login page, so a design with a single hero and a background image covers that panel.
