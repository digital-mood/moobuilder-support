---
title: Course analytics block
description: "The course analytics block of mooBuilder, for teachers: active learners, activities completed, average grade and completion of a course."
---

# Course analytics

A course analytics block shows teachers how a course is going: its active learners, the activities completed, the average course total and the completion. It is a block of the personal area: it goes only in the dashboard and course zones. In the course zone it reads the course of the page, and in the dashboard all the courses of the person looking. It reads Moodle on every page and caches nothing, unless this page says otherwise, and it prints nothing to visitors without a session or to the guest user.

## Variants

### Key figures (the default)

Four figures: the active learners and the activities completed in the last 30 days, the average course total and the course completion.

![A course analytics block in the variant Key figures](/images/block-courseanalytics-figures.png)

### Activity chart

The learners active and the activities completed in each of the last 12 weeks, drawn as bars. Screen readers read it as a table.

![A course analytics block in the variant Activity chart](/images/block-courseanalytics-chart.png)

## Settings

The help at the top of the **Content** tab says: *Shows only to the people who can see the reports of the course in Moodle (the logs, the grades of everyone or the completion reports), and to anyone else nothing. In the dashboard it counts the courses where they can.*

| Setting | What it does |
|---|---|
| **Variant** | **Key figures** or **Activity chart**. See [Variants](#variants). |
| **Label above the title** | A short label above the title. |
| **Title** | The heading of the block. Left empty, it is not shown. |
| **Introduction** | A short text under the title. |
| **Level of the title** | **Heading 2**, or **Heading 3** for a block that sits under another heading of the page. See [the shared heading](/blocks/variants#the-shared-heading). |
| **Text of the link next to the title** | The text of a link next to the title, to the reports of the course. The link shows only in the course zone. |

## Counted once an hour

The figures are counted at most once an hour and kept in a cache of Moodle, as numbers only (no names, no users), under the courses, the kinds of data the teacher may see and the groups they are limited to. Two teachers with different permissions on the same course never share an entry. The line under the heading says when the figures were counted. The capabilities are checked on every page, before the cache is read.

## Zones

The **Dashboard** and **Course** zones. **Add block** does not offer it in the **Front page**, **Login page**, **Header**, **Footer**, **Error page** or the **Maintenance page**.

## Notes

- Each figure needs the capability of the report of Moodle with the same data in the course: `report/log:view` for the activity, `moodle/grade:viewall` for the average total, and `report/completion:view` or `report/progress:view` for the completion. A teacher without any of them sees nothing.
- The learners are the people whose completion is tracked. In a course of separate groups, only those of the teacher's groups are counted.
- In the dashboard it adds up the last ten courses the teacher accessed with one of those capabilities.
- Where the design in Figma shows the time each learner spent, the block shows the activities completed: Moodle has no reliable measure of that time.
- In the preview of the editor it shows example values, never the data of the admin who is editing.
