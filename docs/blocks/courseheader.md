---
title: Course header block
description: The course header block of mooBuilder, the category, name, teachers, activities and progress of the current course, for the course page and enrol page zones.
---

# Course header

A course header introduces the course a person is in: its category, its name, its teachers, the number of activities they can see and their progress, and optionally its image and a button to continue.

## Variants

### Standard (the default)

The texts, with the course image beside the title if you turn it on.

![A course header block in the variant Standard](/images/block-courseheader-default.webp)

### Full image

The image of the course behind the texts, under a layer that keeps them readable.

![A course header block in the variant Full image](/images/block-courseheader-image.webp)

### Split

The texts at one side and the image of the course at the other.

![A course header block in the variant Split](/images/block-courseheader-split.webp)

## Settings

| Setting | What it does |
|---|---|
| **Variant** | **Standard**, **Full image** or **Split**. See [Variants](#variants). |
| **Title size** | **Large** or **Display**. Only in **Full image** and **Split**. |
| **Line under the name** | A line of text for every course. Only in **Full image** and **Split**. |
| **Show the teacher** | Shows the teachers of the course. On by default. |
| **Number of activities** | Shows how many activities the person can see. On by default. |
| **Show progress** | Shows the progress of the person with a bar. On by default. |
| **Continue button** | A button to the first activity the person has not completed and can open. See [The button to continue](#the-button-to-continue). Only in **Full image** and **Split**. |
| **Show the course image** | Shows the course image beside the title. Off by default. Only in **Standard**. |
| **Image for courses without one** | A course shows its own image. This one shows for the courses that have none. Without it, Moodle draws a pattern. |
| **Layer over the image** | **Dark, with light text**, **Gradient from the text side**, **Light, with dark text** or **Light gradient from the text side**. Only in **Full image**. |
| **Part of the image in sight** | **Centre**, **Top** or **Bottom**: the part that stays when the image is cut to its place. Only in **Full image** and **Split**. |
| **Keep the image in sight** | On, on small screens the image goes under the text, without a layer over it. Only in **Full image**. |
| **Image side** | **End** (the right in English) or **Start**. Only in **Split**. |
| **Image reaches** | **Edge of the screen**, **Edge of the screen, one corner rounded** or **Content column**. Only in **Split**. |
| **Look of the category** | **Text**, **Pill** or **Outline**. Only in **Full image** and **Split**. |
| **Button colour** | **Automatic**, **Brand** or **Secondary**. Only in **Full image** and **Split**. |
| **Button colour of your own** | A colour of the palette or any other, while the [custom colours](/global-styles#custom-colours) are unlocked. It takes the place of **Button colour**, and its text is dark or white, whichever reads better. Only in **Full image** and **Split**. |

## The button to continue

The button says **Start** before anything is completed and **Continue** after that, with the name of the activity. It goes to the first activity, in the order of the course, that tracks completion, is not completed and that the person can open. It does not show without completion tracking, to people who are not enrolled, when everything is done, or on the enrol page. An activity that is hidden or restricted for someone is never named to them.

## Zones

The **Course page** and **Enrol page** zones only. **Add block** does not offer it anywhere else. On the enrol page, as on the main page of the course, the block takes the place of the heading of the page.

## What it shows

- **Category**: the category of the course, linking to it.
- **Name**: the full name of the course. On the main page of a course, it is the main heading of the page: while the block shows, Moodle's own course heading is left out, so the name appears once. The rest of Moodle's header, and the course navigation, stay.
- **Teachers**: the course contacts that the course list of Moodle shows (the roles chosen in **Course contacts**, at **Site administration > Appearance > Courses**).
- **Activities**: the number of activities the visitor can see that have a page of their own.
- **Progress**: the completion progress of the visitor, as Moodle computes it. It only shows when completion tracking is enabled on the site, the course tracks completion and the visitor is logged in. Otherwise the progress and its bar are left out.
- **Course image**: the course image, or the pattern Moodle generates for a course without one.

In the editor preview there is no course, so the block shows example values (**Category**, **Course name**, **Teacher name**, six activities, 40 % progress).

## Notes

- The **Introduction** template of the course zone gives the block the brand colour as background. Its colours follow the text colour of the block, so it reads well on any background.
- If the block is hidden from a visitor by its [visibility](/visibility), Moodle's own course heading shows for that visitor.
