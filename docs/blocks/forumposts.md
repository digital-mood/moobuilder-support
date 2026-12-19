---
title: Recent forum posts block
description: The recent forum posts block of mooBuilder, the discussions with the latest posts in the forums the person looking can read.
---

# Recent forum posts

A recent forum posts block lists the discussions with the latest posts in the forums the person looking can read, with who started them, where, when and how many replies they have. It is a block of the personal area: it goes only in the dashboard and course zones. In the course zone it reads the course of the page, and in the dashboard all the courses of the person looking. It reads Moodle on every page and caches nothing, unless this page says otherwise, and it prints nothing to visitors without a session or to the guest user.

## Variants

### List (the default)

One discussion per line.

![A recent forum posts block in the variant List](/images/block-forumposts-list.png)

### Cards with excerpt

A card for each discussion with the start of its first post.

![A recent forum posts block in the variant Cards with excerpt](/images/block-forumposts-cards.png)

## Settings

The help at the top of the **Content** tab says: *Shows nothing to visitors without a session. Each person sees only the discussions the forums let them read.*

| Setting | What it does |
|---|---|
| **Variant** | **List** or **Cards with excerpt**. See [Variants](#variants). |
| **Label above the title** | A short label above the title. |
| **Title** | The heading of the block. Left empty, it is not shown. |
| **Introduction** | A short text under the title. |
| **Level of the title** | **Heading 2**, or **Heading 3** for a block that sits under another heading of the page. See [the shared heading](/blocks/variants#the-shared-heading). |
| **Text of the link next to the title** | The text of a link next to the title, to the forums of the course. The link shows only in the course zone. |
| **Number of items** | How many discussions to show: **3** to **10**. |

## Zones

The **Dashboard** and **Course** zones. **Add block** does not offer it in the **Front page**, **Login page**, **Header**, **Footer**, **Error page** or the **Maintenance page**.

## Notes

- The forum decides what each person sees: groups, timed and private posts, and question and answer forums, whose replies are not counted for those who may not see them yet.
- In the preview of the editor it shows example values, never the data of the admin who is editing.
