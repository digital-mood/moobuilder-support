---
title: Recently accessed block
description: The recently accessed block of mooBuilder, the courses or the activities the person looking opened last.
---

# Recently accessed

A recently accessed block shows what the person looking opened last, to pick up where they left off. It reads live data of Moodle each time the page is displayed, through the APIs of Moodle and with the permissions of the person looking, and mooBuilder caches nothing of it.

## Variants

### Cards (the default)

The courses they accessed last, each with the last activity they opened in it.

![A recently accessed block in the variant Cards](/images/block-recentcourses-cards.png)

### Compact list

The last activities they opened, made to fit a narrow column.

![A recently accessed block in the variant Compact list](/images/block-recentcourses-compact.png)

## Settings

The help at the top of the **Content** tab says: *Shows nothing to visitors without a session and the guest user, and to a user who has opened no course yet. The activities come from the plugin Recently accessed items: without it, Compact list shows the courses. The preview of the editor shows examples.*

| Setting | What it does |
|---|---|
| **Variant** | **Cards** or **Compact list**. See [Variants](#variants). |
| **Label above the title** | A short label above the title. |
| **Title** | The heading of the block. Left empty, it is not shown. |
| **Introduction** | A short text under the title. |
| **Level of the title** | **Heading 2**, or **Heading 3** for a block that sits under another heading of the page. See [the shared heading](/blocks/variants#the-shared-heading). |
| **Text of the link next to the title** | The text of a link shown next to the title. Only in **Cards**. |
| **Link next to the title** | Where the link next to the title goes. The link shows only with a text and an address. Only in **Cards**. |
| **Number of items** | How many items to show. **3**, **4**, **6** or **8**. |

## Zones

The **Front page**, **Login page**, **Dashboard**, **Header**, **Footer** and **Course** zones, and static pages. **Add block** does not offer it in the **Error page** or the **Maintenance page**. It reads data of the site, so it does not go in the error and maintenance pages, which print while the site may be in a limited state.

## Notes

- The activities are those that the standard plugin **Recently accessed items** records, only from courses the person can still access and only the activities they can see. Without that plugin, **Compact list** shows the courses.
- In the preview of the editor it shows example values, never the data of the admin who is editing.
