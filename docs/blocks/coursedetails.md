---
title: Course details block
description: The course details block of mooBuilder shows what someone deciding to enrol wants to know about a course, its name, summary, duration, start date, custom fields, teachers, price and image.
---

# Course details

A course details block shows what someone deciding whether to enrol wants to know about the course of the page: its name with its category, its summary, details such as the duration and the start date, its teachers, its price and its image. It is made for the [enrol page](/zones#enrol-page).

## Variants

### With image (the default)

The name, the course image, the summary, the details in a line and the price.

![A course details block With image: the category, the name, the course image, the summary, the details and the teacher](/images/block-coursedetails-image.webp)

### Compact

A card with the price first, the details in rows and the teachers, for a narrow column beside the other variant.

![A course details block Compact: the category, the name, the duration, the start date, the course fields and the teacher](/images/block-coursedetails-compact.webp){width=420}

### Bar

One line with the facts you choose, such as the teachers, the number of activities, the dates and the progress, and the button to continue. Made to go under a [course header](/blocks/courseheader).

![A course details block in the variant Bar](/images/block-coursedetails-bar.webp)

The **Course details** starter template of the enrol page puts a **With image** block and a **Compact** one side by side.

## Settings

| Setting | What it does |
|---|---|
| **Variant** | **With image**, **Compact** or **Bar**. |
| **Facts to show** | **Teacher**, **Your group**, **Activities**, **Duration**, **Start date**, **End date**, **Your progress** and the custom course fields. A fact the course does not have, or the person may not see, is left out and the others take its room. Only in **Bar**. |
| **In a box** | On, the line goes in a box. Only in **Bar**. |
| **Continue button** | A button to the first activity the person has not completed and can open. On by default. Only in **Bar**. |
| **Button colour** | **Automatic**, **Brand** or **Secondary**. Only in **Bar**. |
| **Button colour of your own** | A colour of the palette or any other, while the [custom colours](/global-styles#custom-colours) are unlocked. It takes the place of **Button colour**, and its text is dark or white, whichever reads better. Only in **Bar**. |
| **Colour of the progress** | Fills the bar and draws the icons and the line. Where it does not show well over the background, they keep the colour of the text. Only in **Bar**. |
| **Line above** | A line at the top of the section, in the colour of the progress. Only in **Bar**. |
| **Course name** | The name of the course as a heading, with its category above it. On by default. Turn it off where the page already shows the name, such as under a [course header](/blocks/courseheader) block, or beside another course details block. Not in **Bar**. |
| **Summary** | The summary of the course. Only in **With image**. |
| **Teachers** | The course contacts set in the site administration, with their initials. |
| **Custom fields** | Shows the details chosen in **Fields to show**. |
| **Fields to show** | **Duration**, **Start date** and the custom course fields whose visibility is not **Nobody**. |
| **Price** | The price of the enrolment methods of the course that have a cost. See [Price](#price). |
| **Course image** | The course image, or the pattern Moodle generates. Only in **With image**. |

## What it shows

- **Duration**: from the start date to the end date of the course, in weeks or days. A course without an end date shows no duration.
- **Start date**: the start date of the course.
- **Custom fields**: each person sees the fields their visibility setting allows (a field visible to teachers only shows only to them), with the value Moodle formats. A field without a value in the course is left out.
- **Teachers**: the course contacts of the course list of Moodle (the roles chosen in **Course contacts**, at **Site administration > Appearance > Courses**).

## Price

The price is never typed in the block or stored in the design: it is read each time from the enabled enrolment methods of the course that have a cost, such as **Enrolment on payment**, whose enrolment is open. With several prices, the block shows the lowest one as **From**. When the method gives access for a limited time, a line says how long, such as **Access for 1 year**. A course without such a method shows no price.

## Zones

The **Course page** and **Enrol page** zones only. **Add block** does not offer it anywhere else.

## Notes

- In the editor preview there is no course, so the block shows example values (**Course name**, **6 weeks**, **12 January 2027**, **USD 49.00**, **Teacher name**).
- While the site forces the login, visitors without a session do not see it.
- The name is a heading of level 2: the heading of Moodle on the page stays the main heading.
