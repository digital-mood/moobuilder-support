---
title: Countdown block
description: The countdown block of mooBuilder, the days, hours, minutes and seconds left until a date, in boxes or in a band.
---

# Countdown

A countdown block counts the days, hours, minutes and seconds left until a date, with a heading and a button.

## Variants

### Boxes (the default)

Each figure in a box under the heading.

![A countdown block in the variant Boxes](/images/block-countdown-boxes.png)

### Bar

The title, the figures and the button in a band in the brand colour.

![A countdown block in the variant Bar](/images/block-countdown-bar.png)

## Settings

| Setting | What it does |
|---|---|
| **Variant** | **Boxes** or **Bar**. See [Variants](#variants). |
| **Label above the title** | A short label above the title. |
| **Title** | The heading of the block. Left empty, it is not shown. |
| **Introduction** | A short text under the title. |
| **Level of the title** | **Heading 2**, or **Heading 3** for a block that sits under another heading of the page. See [the shared heading](/blocks/variants#the-shared-heading). |
| **Date and time** | The date and time to count to, read in the time zone of the site, which the field tells. |
| **Text once the date has passed** | What the block shows in place of the figures once the date has passed. |
| **Button text** | The text of the button. |
| **Button link** | Where the button goes. The button shows only with a text and an address. |

The texts of the heading, the text for the end and the button can be edited right in the preview.

## Zones

The **Front page**, **Login page**, **Dashboard**, **Header**, **Footer**, **Course** and **Error page** zones, and static pages. **Add block** does not offer it in the **Maintenance page**. The maintenance page is stored already rendered, so its figures would never move.

## Notes

- The figures move every second without being announced to screen readers, which hear the date instead.
- Without a date, or once it has passed, the block shows its text for the end.
