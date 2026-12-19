---
title: Calendar block
description: The calendar block of mooBuilder, the events of the calendar of Moodle in the current month or week.
---

# Calendar

A calendar block shows the events of the calendar of Moodle that the person looking can see (site, course, group and their own events, and the activities they may see) in the current month or week. It reads live data of Moodle each time the page is displayed, through the APIs of Moodle and with the permissions of the person looking, and mooBuilder caches nothing of it.

## Variants

### Month (the default)

A table of the month, with up to three events a day and, when a day has more, a link with their number (**2 more**) to the others in the calendar.

![A calendar block in the variant Month](/images/block-calendar-month.png)

### Week

A column for each day of the week.

![A calendar block in the variant Week](/images/block-calendar-week.png)

## Settings

The help at the top of the **Content** tab says: *Visitors without a session and the guest user see the site events only. The buttons open the calendar of Moodle. The preview of the editor shows example events.*

| Setting | What it does |
|---|---|
| **Variant** | **Month** or **Week**. See [Variants](#variants). |
| **Label above the title** | A short label above the title. |
| **Title** | The heading of the block. Left empty, it is not shown. |
| **Introduction** | A short text under the title. |
| **Level of the title** | **Heading 2**, or **Heading 3** for a block that sits under another heading of the page. See [the shared heading](/blocks/variants#the-shared-heading). |

## Zones

The **Front page**, **Login page**, **Dashboard**, **Header**, **Footer** and **Course** zones, and static pages. **Add block** does not offer it in the **Error page** or the **Maintenance page**. It reads data of the site, so it does not go in the error and maintenance pages, which print while the site may be in a limited state.

## Notes

- Each event, and the buttons to the previous and next period and to today, open the calendar of Moodle.
- The days follow the Gregorian calendar and the first day of the week of the calendar settings of the site. An event of several days shows on the day it starts.
- It reads only the days it shows, 100 events at a time and at most 500 in a period. Past that, the days from the last event read on show **More events**, a link to the others in the calendar without their number.
- While the site forces the login, visitors without a session do not see it.
- In the preview of the editor it shows example values, never the data of the admin who is editing.
