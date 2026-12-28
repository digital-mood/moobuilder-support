---
title: Upcoming deadlines block
description: The upcoming deadlines block of mooBuilder, the activities the person looking has to do in the next days, as a list, grouped by day, in date boxes or as a table.
---

# Upcoming deadlines

An upcoming deadlines block lists the activities the person looking has to do in the next days, as the timeline of the Dashboard of Moodle does: the action events of the calendar (assignments, quizzes, forums with a due date...) of the courses they are enrolled in. It reads live data of Moodle each time the page is displayed, through the APIs of Moodle and with the permissions of the person looking, and mooBuilder caches nothing of it.

## Variants

### List (the default)

One deadline per line, with a pill that says how soon (due today, tomorrow, in some days) and the day and time.

![An upcoming deadlines block in the variant List](/images/block-deadlines-list.webp)

### Grouped by day

The deadlines in columns under today, tomorrow, the days of the week, next week and later.

![An upcoming deadlines block in the variant Grouped by day](/images/block-deadlines-grouped.webp)

### Date boxes

Each deadline in a box with its day in a mark of the brand colour.

![An upcoming deadlines block in the variant Date boxes](/images/block-deadlines-dates.webp)

### Table

A table with the activity, the date and how soon it is.

![An upcoming deadlines block in the variant Table](/images/block-deadlines-table.webp)

## Settings

The help at the top of the **Content** tab says: *Shows nothing to visitors without a session and the guest user, and to a user with nothing due in the days it looks ahead. The preview of the editor shows example deadlines.*

| Setting | What it does |
|---|---|
| **Variant** | **List**, **Grouped by day**, **Date boxes** or **Table**. See [Variants](#variants). |
| **Label above the title** | A short label above the title. |
| **Title** | The heading of the block. Left empty, it is not shown. |
| **Introduction** | A short text under the title. |
| **Level of the title** | **Heading 2**, or **Heading 3** for a block that sits under another heading of the page. See [the shared heading](/blocks/variants#the-shared-heading). |
| **Text of the link next to the title** | The text of a link shown next to the title. |
| **Link next to the title** | Where the link next to the title goes. The link shows only with a text and an address. |
| **Number of deadlines** | How many deadlines to show. **3** to **20**, **5** by default. |
| **Look ahead** | How far ahead it looks: **7 days**, **14 days** (the default) or **30 days**. |
| **This course only** | On, only the deadlines of the course of the page. Off (the default), those of every course of the person. It matters in the **Course page** zone. |

## Zones

Every zone but the **Error page**, the **Maintenance page** and the **Quiz page**, and static pages. It reads data of the site, so it does not go in the error and maintenance pages, which print while the site may be in a limited state.

## Notes

- When there are more deadlines than it shows, a **More deadlines in the calendar** link opens the upcoming events of the calendar of Moodle.
- For a teacher with many courses, it costs as much as the timeline of Moodle. See [Known limitations](/known-limitations).
- In the preview of the editor it shows example values, never the data of the admin who is editing.
