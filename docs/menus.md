---
title: Menus
description: Build the menus of the site once in mooBuilder, with levels, mega menus, icons, translations and visibility, and show them in the navigation bar or with the menu block of the header or the footer.
---

# Menus

A menu is kept once and shown by a **Menu** piece of the [navigation bar](/navbar), or by the [menu block](/blocks/menu) of the header or the footer zone. In the header it is a navigation that can open panels and mega menus; in the footer it is groups of links. Menus have their own draft, **Publish**, **Discard draft** and [version history](/history), like a zone: the site only ever shows the published menu.

## The list of menus

Open **Menus**, in the **Design** group of the navigation of the editor. The list shows, for each menu, its **Name** with how many items it has and how many open a mega menu, where it is **Used in** (the navigation bar or the zones whose menu block shows it, or **Not used yet**) and its **Status**: **Not published**, **Published** or **Unpublished changes**. Each row has **Edit menu**, **Duplicate** and **Delete menu**.

![The Menus view with two published menus, one used in the footer and one in the header](/images/editor-menus-list.png)

**New menu** creates an empty menu and opens it. You can rename it later.

**Delete menu** deletes the menu and its history, after you confirm. A menu block or a **Menu** piece of the navigation bar that showed it is left empty: the page prints the rest, never an error, and the editor preview says that its menu was deleted. This cannot be undone.

## Editing a menu

Opening a menu shows the tree of its items at the left, a preview of the menu in the header zone in the middle and the settings at the right. While no item is selected, the panel has the **Name** of the menu: no two menus share a name, because an [import](/import-export#menus) finds a menu by its name.

![The menu editor with the Courses item selected: a mega menu of three columns with a featured item](/images/editor-menu.png)

### Items

- **Add item** adds an item at the end of the bar, and **Add an item under it**, on a selected item, adds one inside it.
- The handle drags an item, and the arrows move it from the keyboard. At the edge of its level, an item moves into the previous or next item of the level above.
- **Duplicate** copies an item with everything under it, and **Remove** removes it. **Undo** brings it back.

A menu holds up to ten items in the bar, three levels and twelve items under each item. The tree says what each item is: **Link**, **Mega menu** or **Column**.

### Settings of an item

| Setting | What it does |
|---|---|
| **Text** | The text of the item. Translatable: with a language chosen in the top bar, it is the text in that language. |
| **Link** | The address the item goes to. See [Links](#links). |
| **Icon** | An optional icon of the [icon set](/blocks/icons), shown before the text. |
| **Description** | One line under the link, in a panel or in the footer. |
| **Opens** | Items of the bar only. **Link**: a panel with the items under it, one under another, the third level indented. **Mega menu**: a wide panel in columns. |
| **Columns** | Mega menus only: **2**, **3** or **4**. |
| **Featured item** | Mega menus only. An image, a label, a title, a text and a link text with its link, shown at the end of the panel. |

In a mega menu, the items under the item of the bar are the headings of the columns, and their items are the links of each column. On a phone the panel opens as a list, without the featured item.

On an item with a panel, the item of the bar becomes a button that opens the panel, and its own link is the last link inside the panel (**Go to** and its text).

Each item also has a **Visibility** tab, the same as a block: who sees it, when, on which devices and in which languages. See [Visibility](/visibility#menu-items).

## Links

The links of a menu are checked when it is saved, when it is imported and when it is shown. Only these are kept:

- addresses that start with `https://` or `http://`,
- addresses of your site that start with `/`, such as `/course/index.php`,
- `mailto:` links with one valid email address and nothing else, such as `mailto:hello@example.org`: no `?subject`, `?cc` or `?bcc`, no list of addresses, no percent encoding,
- `tel:` links with only digits, a `+` at the start, spaces and hyphens, such as `tel:+34 600 123 456`.

The help under the **Link** field of an item sums up these rules, with an example of a `tel:` link.

Anything else, such as a `javascript:` or `data:` address, written in any case, with spaces in front or with HTML entities, is removed. A link to another site gets `rel="noopener"`.

## Translations and history

With more than one language installed, the **Language of the texts** selector of the top bar edits the texts of the items in a language, as for a block (see [Translations](/translations)). The links stay the same in every language.

Every publication is kept in the [version history](/history), the last 20 versions, to preview or restore one.

## How visitors use a menu

In the header:

- An item with a panel opens it below the bar with a click or with Enter, never when the pointer only passes over it. One panel is open at a time.
- Escape closes the panel and takes the focus back to its button. A click or the focus outside closes it too.
- Below 992 pixels, the menu folds into one button, and the panels open as an accordion.
- Without JavaScript, every item of the bar is its own link, with its panel shown as a list under it, so every link can be reached.

The menu is a navigation named by the name of the menu, and its panels follow the disclosure pattern of accessible menus of websites, never the ARIA role menu of applications.

In the footer, each item of the bar is a group with its items as links, without panels.

## Menu piece, menu block or links block

- Use the **Menu** piece of the [navigation bar](/navbar) for the main navigation of the site, in the bar of Moodle at the very top of every page, beside the pieces of Moodle. On phones it goes into the navigation drawer as an accordion. A bar holds up to two, one per row.
- Use the [menu block](/blocks/menu) to show a menu inside a zone: in the header zone, under the navigation bar, for example in a banner, or as groups of links in the footer.
- Use the [links block](/blocks/links) for a short list of links that belongs to one place, such as a column of a footer, edited in the block itself.

The piece and the block show the same menus, kept once in **Menus**: a change you publish there reaches every place that shows the menu.
