---
title: Grades block
description: The grades block of mooBuilder, the course totals of the person looking with a bar against the maximum, in a table or as cards.
---

# Grades

A grades block shows the course totals of the person looking, each with a bar against the maximum. It is a block of the personal area: it goes only in the dashboard and course zones. In the course zone it reads the course of the page, and in the dashboard all the courses of the person looking. It reads Moodle on every page and caches nothing, unless this page says otherwise, and it prints nothing to visitors without a session or to the guest user.

## Variants

### Table (the default)

A table with a row for each course.

![A grades block in the variant Table](/images/block-grades-table.png)

### Cards

A card for each course, the best one outlined.

![A grades block in the variant Cards](/images/block-grades-cards.png)

## Settings

The help at the top of the **Content** tab says: *Shows nothing to visitors without a session. Each person sees only their own course totals, as the gradebook shows them to them.*

| Setting | What it does |
|---|---|
| **Variant** | **Table** or **Cards**. See [Variants](#variants). |
| **Label above the title** | A short label above the title. |
| **Title** | The heading of the block. Left empty, it is not shown. |
| **Introduction** | A short text under the title. |
| **Level of the title** | **Heading 2**, or **Heading 3** for a block that sits under another heading of the page. See [the shared heading](/blocks/variants#the-shared-heading). |
| **Text of the link next to the title** | The text of a link next to the title: to the grades of the course in the course zone, to the grades overview in the dashboard. |
| **Number of items** | How many courses to show: **3** to **10**. |

## Zones

The **Dashboard** and **Course** zones. **Add block** does not offer it in the **Front page**, **Login page**, **Header**, **Footer**, **Error page** or the **Maintenance page**.

## Notes

- Grades are shown as each course displays them, with a letter beside the grade when its display type has one, and with the rank when the grades overview of the course shows it.
- A hidden total, a hidden grade and a total that contains hidden grades follow the settings of the gradebook, and a course that hides its grades from students is left out.
- In the preview of the editor it shows example values, never the data of the admin who is editing.
