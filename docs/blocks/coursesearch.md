---
title: Course search block
description: The course search block of mooBuilder, a search box for the courses of the site, with popular searches or with filters and results on the page.
---

# Course search

A course search block is a search box for the courses of the site. Each visitor only finds the courses they may see, through the course search of Moodle.

## Variants

### Hero (the default)

A large search box that sends the search to the course search of Moodle (`course/search.php`), with up to eight popular searches as links below it.

![A course search block in the variant Hero](/images/block-coursesearch-hero.png)

### With filters and results

A search box with a category, up to three filters and an order, and the courses found below it, on the page the block is on.

![A course search block in the variant With filters and results](/images/block-coursesearch-filters.png)

## Settings

The help at the top of the **Content** tab says: *Hero sends the search to the course search of Moodle. With filters and results shows the courses found on the page the block is on. Its filters are custom course fields of type menu that everyone can see; a site without them shows none. The preview of the editor shows the courses of the site, or examples when it has none.*

| Setting | What it does |
|---|---|
| **Variant** | **Hero** or **With filters and results**. See [Variants](#variants). |
| **Label above the title** | A short label above the title. |
| **Title** | The heading of the block. Left empty, it is not shown. |
| **Introduction** | A short text under the title. |
| **Level of the title** | **Heading 2**, or **Heading 3** for a block that sits under another heading of the page. See [the shared heading](/blocks/variants#the-shared-heading). |
| **Text of the empty search box** | The text in the empty search box. |
| **Button label** | The text of the search button. |
| **Text before the popular searches** | The text before the popular searches. Only in **Hero**. |
| **Popular searches** | Searches offered as links below the box, up to eight. Only in **Hero**. |
| &nbsp;&nbsp;**Search** | The search the link runs. |
| **Category before a search** | The category whose courses show before a search, or **All categories**. It is also the first choice of the category filter. Only in **With filters and results**. |
| **Filters** | Up to three filters made from custom course fields. See [Filters](#filters). Only in **With filters and results**. |
| &nbsp;&nbsp;**Custom course field** | A custom course field of type menu. |
| **Order of the results** | **Newest first** (the default) or **A to Z**, the order the results start with. Only in **With filters and results**. |
| **Number of results** | How many results to show. **3**, **6**, **9** or **12**. Only in **With filters and results**. |

## Filters

In **With filters and results**, the form has the search, a category, up to three filters and the order.

- A filter is a custom course field of type **menu** (**Site administration > Courses > Course custom fields**), such as a level or a length. The block offers only fields that everyone may see on a course, so a filter never shows a value its visitors may not see. A site without such fields shows no filters.
- A course with no value in a field counts as having its default value.
- The order is **Newest first** (the default) or **A to Z**, by name.

## Results without reloading the page

With JavaScript, the results load in place: a change of a filter or of the order searches at once, the address bar takes the address of the search (so it can be shared or bookmarked), and screen readers hear how many courses were found. The block asks the same page for its results in the background, so the permissions of Moodle stay those of the page, and the page draws that block alone, not the rest of the design. Without JavaScript, the page loads again with the results.

## Two searches on one page

The parameters of a search carry the id of its block, so two course search blocks on one page keep their own search, and a search in one keeps the search of the other.

## Zones

The **Front page**, **Login page**, **Dashboard**, **Header**, **Footer** and **Course** zones, and static pages. **Add block** does not offer it in the **Error page** or the **Maintenance page**. It reads data of the site, so it does not go in the error and maintenance pages, which print while the site may be in a limited state.

## Notes

- While the site forces the login, visitors without a session do not see it.
