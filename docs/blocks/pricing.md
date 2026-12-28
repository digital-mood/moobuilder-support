---
title: Pricing table block
description: The pricing table block of mooBuilder, up to four plans as cards or as a comparison table with up to fifteen rows of features.
---

# Pricing table

A pricing table block shows up to four plans, each with a name, a price and a button, as cards or as a table that compares their features.

## Variants

### Cards (the default)

A card for each plan, side by side, with its badge, description, what it includes and its button.

![A pricing table block in the variant Cards](/images/block-pricing-cards.webp)

### Comparison

A table with a column for each plan, its name, price and button at the top, and a row for each feature. On a narrow block the table scrolls sideways.

![A pricing table block in the variant Comparison](/images/block-pricing-comparison.webp)

## Settings

| Setting | What it does |
|---|---|
| **Variant** | **Cards** or **Comparison**. See [Variants](#variants). |
| **Label above the title** | A short label above the title. |
| **Title** | The heading of the block. Left empty, it is not shown. |
| **Introduction** | A short text under the title. |
| **Level of the title** | **Heading 2**, or **Heading 3** for a block that sits under another heading of the page. See [the shared heading](/blocks/variants#the-shared-heading). |
| **Plans** | The list of plans, up to four. **Add another** adds one, **Remove** takes one away; drag the handle or use the arrows to reorder them. A new block starts with three. |
| &nbsp;&nbsp;**Name** | The name of the plan. |
| &nbsp;&nbsp;**Price** | The price, as you want it shown (`$89`, `Free`...). |
| &nbsp;&nbsp;**Period, such as per month** | What the price is for, shown after it. |
| &nbsp;&nbsp;**Description** | A short line under the name. Only in **Cards**. |
| &nbsp;&nbsp;**Badge, such as Most popular** | A small label at the top of the card. Only in **Cards**. |
| &nbsp;&nbsp;**Highlight this plan** | On, the plan gets a border and its button takes the brand colour. |
| &nbsp;&nbsp;**What the plan includes** | The list of what the plan includes. HTML, edited with Moodle's TinyMCE: a list shows its points with checks. Only in **Cards**. |
| &nbsp;&nbsp;**Button text** | The text of the button of the plan. |
| &nbsp;&nbsp;**Button link** | Where the button goes. The button shows only with a text and an address. |
| **Colour of the highlighted plan** | Fills the highlighted plan with a colour. Its text is dark or white, whichever reads better. Without a colour, the plan has a border of the brand colour. Only in **Cards**, while the [custom colours](/global-styles#custom-colours) are unlocked. |
| **Button of the highlighted plan** | A colour for the button of that plan. Only in **Cards**, with the custom colours unlocked. |
| **Rows of the comparison** | The list of rows of features of the table, up to fifteen. **Add another** adds one, **Remove** takes one away; drag the handle or use the arrows to reorder them. A new block starts with three. Only in **Comparison**. |
| &nbsp;&nbsp;**Feature** | The name of the feature, in the first column. |
| &nbsp;&nbsp;**First plan (empty: included, a hyphen: not included)** | The cell of the first plan: a text shows it, an empty cell means the plan includes the feature (a check), and a hyphen (`-`) that it does not (**Not included**). |
| &nbsp;&nbsp;**Second plan (empty: included, a hyphen: not included)** | The same for the second plan. |
| &nbsp;&nbsp;**Third plan (empty: included, a hyphen: not included)** | The same for the third plan. |
| &nbsp;&nbsp;**Fourth plan (empty: included, a hyphen: not included)** | The same for the fourth plan. |

The texts of the heading, and the name, price, period, description, badge and button of each plan, can be edited right in the preview.

## Zones

Every zone but the **Quiz page**, which takes only text, images, notices and dividers, and every static page.

## Notes

- The cards follow the width of the block: they stack when it is narrow.
- In the editor, clicking a row of the comparison table selects the block and takes the cursor to the row in the panel.
