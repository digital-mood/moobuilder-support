---
title: Course catalogue block
description: The course catalogue block of mooBuilder, the full list of courses with a search, filters by category, tags and custom fields, an order, pages and the grid and list views.
---

# Course catalogue

A course catalogue is the full list of the courses of the site, or of one category, for a page such as **Courses**: a search, filters by category, by tags and by custom course fields, an order, pages of results, and the views **Grid** and **List**. Each visitor only finds the courses they may see.

## Variants

The variant is the view the catalogue starts with. Visitors can switch to the other one with the two buttons beside the order, unless you turn the switch off.

### Grid (the default)

The courses as cards, each with its image, its category, its name, its summary and the values of the custom fields used as filters, as badges.

![A course catalogue in the variant Grid with the filters at the left and the courses as cards](/images/block-catalogue-grid.webp)

### List

One course per row, with its image, its name and summary, and a **View course** link. Where the block is narrow, the image goes above the text.

![A course catalogue in the variant List](/images/block-catalogue-list.webp)

## Settings

The help at the top of the **Content** tab says: *The courses the person looking may see, with a search, filters by category, by tags of courses and by custom course fields of type menu that everyone can see, an order, pages and a switch between the grid and the list. What the visitor chooses goes in the address of the page, so a search can be shared. The tags offered are the ones of the most courses. The preview of the editor shows the first page of the courses of the site, or examples when it has none.*

| Setting | What it does |
|---|---|
| **Variant** | **Grid** or **List**, the view the catalogue starts with. |
| **Label above the title**, **Title**, **Introduction**, **Level of the title** | The [shared heading](/blocks/variants#the-shared-heading). The title starts as **Find your next course**. |
| **Text of the empty search box** | The text in the empty search box. |
| **Button label** | The text of the search button. |
| **Courses of** | **All categories**, **The category of the page** (for the [category zone](/zones#categories): the category whose page is shown) or one category. Subcategories are always included. |
| **Filters by custom field** | Up to three custom course fields of type menu, offered as filters. See [Filters](#filters). |
| &nbsp;&nbsp;**Custom course field** | A custom course field of type menu. |
| **Filter by tags** | Offers the tags of the courses as a filter. On by default. |
| **Order of the results** | **Newest first** (the default) or **A to Z**, the order the results start with. |
| **Courses per page** | **6**, **9** (the default), **12**, **18** or **24**. |
| **Show the summary of each course** | On by default. |
| **Let visitors switch between grid and list** | On by default. |

## Filters

- **Category**: the categories inside the category of the block that the visitor may see.
- **Tags**: the tags of the courses the visitor may see, the twelve of the most courses. A visitor can choose up to five, and a course must have every tag chosen.
- **Custom course fields**: fields of type **menu** (**Site administration > Courses > Course custom fields**) that everyone may see on a course, so a filter never shows a value its visitors may not see. A course with no value in a field counts as having its default value.

The filters in use show as chips above the results, each with a button to remove it, and **Clear all**. On a phone the filters fold under one button.

## The address keeps the search

Everything the visitor chooses goes in the address of the page, in parameters that carry the id of the block, so a search can be shared or bookmarked, and **Back** goes back to the search before. Two catalogues on one page keep their own search.

Each value of the address is checked: a choice that does not exist is ignored, the search is cut at 100 characters, and a page out of range shows the nearest one, never past page 100.

It works without JavaScript: the filters are a form, and the pages and views are links. With JavaScript, a change loads in place without reloading the page, and screen readers hear the number of courses found once, after the results load. A search with no results says **No courses match your search** with a way to clear the filters.

## Zones

Every zone but the **Error page**, the **Maintenance page** and the **Quiz page**: it reads data of the site when it is displayed. **The category of the page** only has a meaning in the category zone; elsewhere it lists every category.

## Catalogue or course search

Use the catalogue for a page of courses. The [course search](/blocks/coursesearch) block stays for a search box, such as in a hero, or a short list of results.

## Notes

- While the site forces the login, visitors without a session do not see it.
- The **Courses** page template of [static pages](/static-pages) and the **Course catalogue** section template are built around it.
