---
title: Course categories block
description: The course categories block of mooBuilder, the subcategories of a category with the number of courses in each, as cards or chips.
---

# Course categories

A course categories block shows the subcategories of a category, each with the number of courses the person looking can see in it, as links to the category in the course list of Moodle. It reads live data of Moodle each time the page is displayed, through the APIs of Moodle and with the permissions of the person looking, and mooBuilder caches nothing of it.

## Variants

### Cards (the default)

A grid of cards, with a link to all the courses beside the heading.

![A course categories block in the variant Cards](/images/block-coursecategories-cards.png)

### Chips

Pills on a line that wraps, centred.

![A course categories block in the variant Chips](/images/block-coursecategories-chips.png)

## Settings

The help at the top of the **Content** tab says: *Shows nothing when the category has no subcategory the person looking can see. The preview of the editor shows the categories of the site, or examples with the icon of the block when there are none.*

| Setting | What it does |
|---|---|
| **Variant** | **Cards** or **Chips**. See [Variants](#variants). |
| **Label above the title** | A short label above the title. |
| **Title** | The heading of the block. Left empty, it is not shown. |
| **Introduction** | A short text under the title. |
| **Level of the title** | **Heading 2**, or **Heading 3** for a block that sits under another heading of the page. See [the shared heading](/blocks/variants#the-shared-heading). |
| **Text of the link next to the title** | The text of a link shown next to the title. Only in **Cards**. |
| **Link next to the title** | Where the link next to the title goes. The link shows only with a text and an address. Only in **Cards**. |
| **Subcategories of** | **Top level** for the categories at the top of the site, or a category to show its subcategories. The list shows the categories you can see. |
| **Number of categories** | How many categories to show. **4**, **6**, **8** or **12**. |
| **Show the number of courses** | Shows how many courses each category has, counting its subcategories and only the courses the visitor can see. |
| **Icon** | The [icon](/blocks/icons) of every category that has no icon of its own. |
| **Icons of the categories** | Icons for some categories, up to twenty-four. |
| &nbsp;&nbsp;**Category** | The category. |
| &nbsp;&nbsp;**Icon** | Its [icon](/blocks/icons). |

## Zones

The **Front page**, **Login page**, **Dashboard**, **Header**, **Footer** and **Course** zones, and static pages. **Add block** does not offer it in the **Error page** or the **Maintenance page**. It reads data of the site, so it does not go in the error and maintenance pages, which print while the site may be in a limited state.

## Notes

- In the preview of the editor it shows the real categories of the site, which are not personal, or examples with the icon of the block on a site without any.
- While the site forces the login, visitors without a session do not see it, since Moodle would send them to the login page for the same content.
