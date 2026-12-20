---
title: Category header block
description: The category header block of mooBuilder shows the category of the page, its breadcrumb, name, description, image and number of courses and subcategories, for the category zone.
---

# Category header

A category header shows the category whose page is open: a breadcrumb, the label **Category**, its name, its description, its image and how many courses and subcategories it has. Since it reads the category of the page, one general design of the [category zone](/zones#categories) gives every category its own header.

## Variants

### Banner (the default)

A band in the brand colour, or in the background colour of the block, with the image at its side and the figures large.

![A category header Banner for the Business category, with its description, 4 courses, 1 subcategory and its image](/images/block-categoryheader-banner.png)

### Split

The texts on the page, the figures in pills, beside a large image.

![A category header Split for the Science category, with 5 courses and 2 subcategories in pills beside its image](/images/block-categoryheader-split.png)

## Settings

The help at the top of the **Content** tab says: *Shows the category of the page, so the general design takes the texts, the image and the figures of each category it is shown on. The image is the first image of the description of the category. The figures count only the courses (those of its subcategories included) and the subcategories the person looking can see. Shows nothing at the top of the list of categories. In the preview, the category being designed gives the texts; with the general design, an example category does.*

| Setting | What it does |
|---|---|
| **Variant** | **Banner** or **Split**. |
| **Description** | The description of the category, as plain text. |
| **Category image** | The first image of the description of the category. |
| **Number of courses** | The courses the person looking can see, those of its subcategories included. |
| **Number of subcategories** | The subcategories the person looking can see. |
| **Breadcrumb** | The parents of the category that the person looking can see, then the category. |

All are on by default.

## The image of a category

Moodle has no image field for categories, so the block takes the first image of the description of the category (**Edit category**, **Description**). Only an image whose address starts with `https://` or `http://`, or one uploaded in the description, is used.

## Zones

The **Categories** zone only. **Add block** does not offer it anywhere else.

## Notes

- At the top of the list of categories, where there is no category, it prints nothing.
- The name is a heading of level 2: the heading of Moodle on that page is already the name of the category.
- While the site forces the login, visitors without a session do not see it.
