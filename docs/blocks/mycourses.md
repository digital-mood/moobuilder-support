---
title: My courses block
description: The my courses block of mooBuilder, the courses the person looking is enrolled in, with their progress and the next activity.
---

# My courses

A my courses block shows the courses the person looking is enrolled in, each with its image, its category, its progress and the next activity to do. It reads live data of Moodle each time the page is displayed, through the APIs of Moodle and with the permissions of the person looking, and mooBuilder caches nothing of it.

## Variants

### Cards with progress (the default)

A grid of cards, each with the image, the progress and the next activity, or **Completed**.

![A my courses block in the variant Cards with progress](/images/block-mycourses-cards.png)

### List

One course per line with a **Continue** button, or **Review** once it is complete.

![A my courses block in the variant List](/images/block-mycourses-list.png)

## Settings

The help at the top of the **Content** tab says: *Shows nothing to visitors without a session and the guest user, unless the block has a text for them, and nothing to a user enrolled in no course. The preview of the editor shows example courses.*

| Setting | What it does |
|---|---|
| **Variant** | **Cards with progress** or **List**. See [Variants](#variants). |
| **Label above the title** | A short label above the title. |
| **Title** | The heading of the block. Left empty, it is not shown. |
| **Introduction** | A short text under the title. |
| **Level of the title** | **Heading 2**, or **Heading 3** for a block that sits under another heading of the page. See [the shared heading](/blocks/variants#the-shared-heading). |
| **Text of the link next to the title** | The text of a link shown next to the title. |
| **Link next to the title** | Where the link next to the title goes. The link shows only with a text and an address. |
| **Number of courses** | How many courses to show. **2** to **12**. |
| **Show the progress** | Shows the progress of each course that tracks the completion of the person. |
| **Text for visitors without a session** | A text for visitors without a session and the guest user, shown with a **Log in** button. Left empty, they see nothing. |

## Zones

The **Front page**, **Login page**, **Dashboard**, **Header**, **Footer** and **Course** zones, and static pages. **Add block** does not offer it in the **Error page** or the **Maintenance page**. It reads data of the site, so it does not go in the error and maintenance pages, which print while the site may be in a limited state.

## Notes

- In the preview of the editor it shows example values, never the data of the admin who is editing.
