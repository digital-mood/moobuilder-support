---
title: Course header block
description: The course header block of mooBuilder, the category, name, teachers, activities and progress of the current course, for the course page and enrol page zones.
---

# Course header

A course header introduces the course a visitor is in: its category, its name, its teachers, the number of activities they can see and their progress, with an optional course image.

![A course header with the brand background, the teacher, the activities, the progress bar and the course image](/images/block-courseheader.png)

## Settings

| Setting | What it does |
|---|---|
| **Show the teacher** | Shows the teachers of the course. On by default. |
| **Show progress** | Shows the progress of the visitor with a bar. On by default. |
| **Show the course image** | Shows the course image beside the title. Off by default. |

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
