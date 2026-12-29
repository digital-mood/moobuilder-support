---
title: To do block
description: The to do block of mooBuilder, the activities with completion the person looking has not finished, as a checklist or a summary.
---

# To do

A to do block lists the activities with completion the person looking has not finished. It is a block of the personal area: it goes only in the dashboard and course zones. In the course zone it reads the course of the page, and in the dashboard all the courses of the person looking. It reads Moodle on every page and caches nothing, unless this page says otherwise, and it prints nothing to visitors without a session or to the guest user.

## Variants

### Checklist (the default)

The activities, the overdue ones first, then those with a date, those without one and those done in the last week, each with where it stands. A box marks an activity of manual completion as done in Moodle.

![A to do block in the variant Checklist](/images/block-todo-checklist.webp)

### Summary

How many activities are overdue, due this week, without a date and done this month. Under those due this week, the next one says whether it is due today, tomorrow or on another date.

![A to do block in the variant Summary](/images/block-todo-summary.webp)

## Settings

The help at the top of the **Content** tab says: *Shows nothing to visitors without a session. Each person sees only their own activities with completion.*

| Setting | What it does |
|---|---|
| **Variant** | **Checklist** or **Summary**. See [Variants](#variants). |
| **Label above the title** | A short label above the title. |
| **Title** | The heading of the block. Left empty, it is not shown. |
| **Introduction** | A short text under the title. |
| **Level of the title** | **Heading 2**, or **Heading 3** for a block that sits under another heading of the page. See [the shared heading](/blocks/variants#the-shared-heading). |
| **Number of items** | How many activities to show: **3** to **10**. Only in **Checklist**. |

## Zones

The **Dashboard** and **Course page** zones. **Add block** does not offer it in any other zone.

## Notes

- Ticking a box of an activity of manual completion marks it as done in Moodle, as the box of the course page does. It needs JavaScript.
- In the preview of the editor it shows example values, never the data of the admin who is editing.
