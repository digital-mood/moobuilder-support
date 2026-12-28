---
title: Badges block
description: The badges block of mooBuilder, the badges the person looking has earned, and optionally those still to earn, as a grid, a list or a compact row.
---

# Badges

A badges block shows the badges of the site and of the courses that the person looking has earned, the newest first, with their images. It reads live data of Moodle each time the page is displayed, through the APIs of Moodle and with the permissions of the person looking, and mooBuilder caches nothing of it.

## Variants

### Grid (the default)

A card for each badge, with the date it was earned.

![A badges block in the variant Grid](/images/block-badges-grid.webp)

### List

A line for each badge, with its description and when it was earned.

![A badges block in the variant List](/images/block-badges-list.webp)

### Compact

Small pieces in a row, each with the image of the badge, its name and the date. Made for a narrow column or a dashboard with other blocks.

![A badges block in the variant Compact](/images/block-badges-compact.webp)

## Settings

The help at the top of the **Content** tab says: *Shows nothing while badges are disabled on the site (Site administration > Badges > Badges settings), to visitors without a session and the guest user, and to a user with no badge to show. Only the badges of the site can be shown still to earn. The preview of the editor shows example badges.*

| Setting | What it does |
|---|---|
| **Variant** | **Grid**, **List** or **Compact**. See [Variants](#variants). |
| **Label above the title** | A short label above the title. |
| **Title** | The heading of the block. Left empty, it is not shown. |
| **Introduction** | A short text under the title. |
| **Level of the title** | **Heading 2**, or **Heading 3** for a block that sits under another heading of the page. See [the shared heading](/blocks/variants#the-shared-heading). |
| **Text of the link next to the title** | The text of a link shown next to the title. |
| **Link next to the title** | Where the link next to the title goes. The link shows only with a text and an address. |
| **Number of badges** | How many badges to show. **3** to **12**. |
| **Show badges still to earn** | Also shows the badges of the site the person has not earned yet, dimmed, to those allowed to see the badges of the site. |

## Zones

Every zone but the **Error page**, the **Maintenance page** and the **Quiz page**, and static pages. It reads data of the site, so it does not go in the error and maintenance pages, which print while the site may be in a limited state.

## Notes

- In the preview of the editor it shows example values, never the data of the admin who is editing.
