---
title: Course progress block
description: The course progress block of mooBuilder, the progress of the person looking in the course of the page and the activity to continue with, as a band, a card or by sections.
---

# Course progress

A course progress block shows how far the person looking has got in the course of the page, and the activity to continue with. It reads live data of Moodle each time the page is displayed, and mooBuilder caches nothing of it.

## Variants

### Band (the default)

The progress, the next activity and the button on one line.

![A course progress block in the variant Band](/images/block-courseprogress-band.webp)

### Card

The same in a box, for a column.

![A course progress block in the variant Card](/images/block-courseprogress-card.webp)

### Sections

A bar with a part for each section of the course that has something to complete, with its name and its state: completed, in progress or not started. With more than six sections the names fold and only the current one shows.

![A course progress block in the variant Sections](/images/block-courseprogress-sections.webp)

## Settings

The help at the top of the **Content** tab says: *Shows the progress of the person looking in the course of the page. Shows nothing in a course without completion tracking, to visitors and to people who are not enrolled. The preview of the editor shows an example.*

| Setting | What it does |
|---|---|
| **Variant** | **Band**, **Card** or **Sections**. See [Variants](#variants). |
| **Label above the title** | A short label above the title. |
| **Title** | The heading of the block. Left empty, it is not shown. |
| **Introduction** | A short text under the title. |
| **Level of the title** | **Heading 2**, or **Heading 3** for a block that sits under another heading of the page. See [the shared heading](/blocks/variants#the-shared-heading). |
| **Next activity** | Shows the name of the activity to continue with. On by default. |
| **Continue button** | A button to that activity: the first one the person has not completed and can open. On by default. An activity that is hidden or restricted for them is never named. |
| **Button colour** | **Automatic**, **Brand** or **Secondary**. |
| **Button colour of your own** | A colour of the palette or any other, while the [custom colours](/global-styles#custom-colours) are unlocked. It takes the place of **Button colour**, and its text is dark or white, whichever reads better. |
| **Colour of the progress** | Fills the bar with a colour of the palette or any other, while the [custom colours](/global-styles#custom-colours) are unlocked. Where it does not show well over the background, the bar keeps the colour of the text. |

## Zones

The **Course page** zone only. **Add a block** does not offer it anywhere else.

## Notes

- The percentage is the one Moodle gives for the course, the same as in [My courses](/blocks/mycourses).
- It needs completion tracking, on the site and in the course (**Course settings > Completion tracking**).
- For the progress in all the courses of a person, use the [progress](/blocks/progress) block.
