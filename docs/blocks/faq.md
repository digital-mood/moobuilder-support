---
title: Frequently asked questions block
description: The frequently asked questions block of mooBuilder, up to ten questions, each opening its answer when clicked, in boxes or beside an introduction.
---

# Frequently asked questions

A frequently asked questions block lists up to ten questions. Each one opens its answer when clicked.

## Variants

### Boxed (the default)

The heading above, and each question in a box, tinted while it is open.

![A frequently asked questions block in the variant Boxed](/images/block-faq-boxed.webp)

### With intro

The heading, its introduction and an optional button in a column beside the questions, which are separated by lines. Where the block is narrow, they stack.

![A frequently asked questions block in the variant With intro](/images/block-faq-withintro.webp)

## Settings

| Setting | What it does |
|---|---|
| **Variant** | **Boxed** or **With intro**. See [Variants](#variants). |
| **Label above the title** | A short label above the title. |
| **Title** | The heading of the block. Left empty, it is not shown. |
| **Introduction** | A short text under the title. |
| **Level of the title** | **Heading 2**, or **Heading 3** for a block that sits under another heading of the page. See [the shared heading](/blocks/variants#the-shared-heading). |
| **Button text** | The text of the button. Only in **With intro**. |
| **Button link** | Where the button goes. The button shows only with a text and an address. Only in **With intro**. |
| **First question open** | On, the first question starts open. Off by default. |
| **Questions** | The list of questions, up to ten. **Add another** adds one, **Remove** takes one away; drag the handle or use the arrows to reorder them. A new block starts with three. |
| &nbsp;&nbsp;**Question** | The question, always visible. A question without text is not shown, even if it has an answer. |
| &nbsp;&nbsp;**Answer** | The answer, shown when the question is clicked. HTML, edited with Moodle's TinyMCE. |

The texts of the heading and the questions can be edited right in the preview.

## Zones

Every zone but the **Quiz page**, which takes only text, images, notices and dividers, and every static page.

## Notes

- Up to release 0.10.0 the questions were separated by lines. A design made before 0.11.0 takes the default variant, **Boxed**, so its questions now show in boxes; choose **With intro** for lines.
