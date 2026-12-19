---
title: Badges block
description: The badges block of mooBuilder, the badges the person looking has earned, and optionally those still to earn, as a grid or a list.
---

# Badges

A badges block shows the badges of the site and of the courses that the person looking has earned, the newest first, with their images. It reads live data of Moodle each time the page is displayed, through the APIs of Moodle and with the permissions of the person looking, and mooBuilder caches nothing of it.

## Variants

### Grid (the default)

A card for each badge, with the date it was earned.

![A badges block in the variant Grid](/images/block-badges-grid.png)

### List

A line for each badge, with its description and when it was earned.

![A badges block in the variant List](/images/block-badges-list.png)

## Settings

The help at the top of the **Content** tab says: *Shows nothing while badges are disabled on the site (Site administration > Badges > Badges settings), to visitors without a session and the guest user, and to a user with no badge to show. Only the badges of the site can be shown still to earn. The preview of the editor shows example badges.*

| Setting | What it does |
|---|---|
| **Variant** | **Grid** or **List**. See [Variants](#variants). |
| **Label above the title** | A short label above the title. |
| **Title** | The heading of the block. Left empty, it is not shown. |
| **Introduction** | A short text under the title. |
| **Level of the title** | **Heading 2**, or **Heading 3** for a block that sits under another heading of the page. See [the shared heading](/blocks/variants#the-shared-heading). |
| **Text of the link next to the title** | The text of a link shown next to the title. |
| **Link next to the title** | Where the link next to the title goes. The link shows only with a text and an address. |
| **Number of badges** | How many badges to show. **3** to **12**. |
| **Show badges still to earn** | Also shows the badges of the site the person has not earned yet, dimmed, to those allowed to see the badges of the site. |

## Zones

The **Front page**, **Login page**, **Dashboard**, **Header**, **Footer** and **Course** zones, and static pages. **Add block** does not offer it in the **Error page** or the **Maintenance page**. It reads data of the site, so it does not go in the error and maintenance pages, which print while the site may be in a limited state.

## Notes

- In the preview of the editor it shows example values, never the data of the admin who is editing.
