---
title: Progress block
description: The progress block of mooBuilder, the progress of the person looking in the courses that track their completion, as a summary or a bar per course.
---

# Progress

A progress block shows the progress of the person looking in the courses they are enrolled in that track their completion, as the completion settings of each course say. It reads live data of Moodle each time the page is displayed, through the APIs of Moodle and with the permissions of the person looking, and mooBuilder caches nothing of it.

## Variants

### Summary (the default)

A ring with the average progress, and how many courses are completed, in progress and not started.

![A progress block in the variant Summary](/images/block-progress-summary.png)

### Bars by course

A bar for each course, with the activities completed.

![A progress block in the variant Bars by course](/images/block-progress-bars.png)

## Settings

The help at the top of the **Content** tab says: *Shows nothing to visitors without a session and the guest user, and to a user with no course that tracks their completion (completion must be enabled on the site and in the course). The preview of the editor shows example courses.*

| Setting | What it does |
|---|---|
| **Variant** | **Summary** or **Bars by course**. See [Variants](#variants). |
| **Label above the title** | A short label above the title. |
| **Title** | The heading of the block. Left empty, it is not shown. |
| **Introduction** | A short text under the title. |
| **Level of the title** | **Heading 2**, or **Heading 3** for a block that sits under another heading of the page. See [the shared heading](/blocks/variants#the-shared-heading). |
| **Number of courses** | How many courses to show. **3**, **5**, **8** or **10**. Only in **Bars by course**. |

## Zones

The **Front page**, **Login page**, **Dashboard**, **Header**, **Footer** and **Course** zones, and static pages. **Add block** does not offer it in the **Error page** or the **Maintenance page**. It reads data of the site, so it does not go in the error and maintenance pages, which print while the site may be in a limited state.

## Notes

- It looks at the first twenty courses that track completion: the activities the person can see that track completion, and the completion of the course.
- Completion must be enabled on the site and in each course.
- In the preview of the editor it shows example values, never the data of the admin who is editing.
