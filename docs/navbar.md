---
title: Navigation bar
description: Build the navigation bar at the top of the pages of Moodle from pieces, with a top row, menus, buttons, heights, colours, a transparent bar and the bar on phones.
---

# Navigation bar

The navigation bar is the bar at the top of the pages of Moodle, with the logo, the navigation, the search and the user menu. mooBuilder lets you build it from pieces: the pieces of Moodle, which keep working as they do in Moodle, and pieces of your own, such as a link, a button or one of your [menus](/menus).

![The navigation bar of a site with a top row with a text and links, and a main row with the logo, a menu, the Enrol now button and the Log in link](/images/navbar-site.webp)

The site has one navigation bar, with a draft, **Publish**, **Discard draft** and a [version history](/history), like the global styles. Until you publish one, every page shows the navigation bar of Boost, exactly as Boost prints it, so a site that never builds one sees no change.

## Where it shows

The published navigation bar replaces the bar of Boost on every page with a navigation bar: the site home page, the dashboard, the courses and their activities, the static pages and the pages of administration. The login pages, the quiz pages with a browser security rule, the maintenance page and the pages embedded in other pages keep the bar of Boost or none, as before.

If the stored bar cannot be read or drawn, the page prints the bar of Boost instead, never an error.

## Opening the editor

Open **Navigation bar**, in the **Design** group of the navigation of the editor, between **Global styles** and **Menus**. The first time, the editor starts from the bar of Boost: the logo and the primary navigation at the left, and the search, the language, the colour mode, the edit mode, the notifications, the output of other plugins and the user menu at the right.

![The navigation of the editor with Navigation bar selected in the Design group](/images/editor-navigation.webp){width=232}

The editor has the usual three columns: the tree of the bar at the left, the preview in the middle and the settings at the right. The top bar has the same status, **Undo**, **Redo**, **Import and export**, **Version history**, the width buttons, **Discard draft** and **Publish** as a zone (see [The editor](/editor#top-bar)).

<video controls muted playsinline preload="none" width="1600" height="1000" poster="/videos/navbar-poster.webp" aria-label="Video: changing the navigation bar">
  <source src="/videos/navbar.mp4" type="video/mp4">
</video>

*Video without sound, 27 seconds: adding the Colour mode piece, giving the bar the brand colour, checking it at phone width, publishing it and seeing it on the site.*

## Rows and areas

A bar has a **Main** row and, if you want one, a **Top** row above it, for short links or a notice. The tree names them **Row 1** and **Row 2** from the top, each with its role. Each row has three areas, **Left**, **Centre** and **Right**, which hold the pieces in the order they print.

![The tree of the navigation bar: Row 1 and Row 2, each with its Left, Centre and Right areas and their pieces](/images/editor-navbar-tree.webp){width=280}

- **Rows**, in the **Layout** tab of the bar, chooses **One row** or **Two rows**. **Add row**, under the tree, adds the top row too. Removing the top row can be undone.
- **Add piece**, under the tree, adds a piece after the selected one, or at the right of the main row when none is selected. **Where**, in its dialogue, chooses any other area.
- The handle drags a piece, also to another area or row. The arrows move it from the keyboard, and at the edge of an area they move it into the next or previous area, or row.
- **Duplicate** copies one of your own pieces, and **Remove** removes a piece. **Undo** brings it back.

An area holds up to twelve pieces.

## Pieces

**Add a piece** lists the pieces in two groups. A piece that cannot go where you are adding it says why: **Added** (a piece of Moodle already in the bar), **Main row only**, **One per row** or **Area full**.

![The Add a piece dialogue with the pieces From Moodle and Your own](/images/editor-navbar-add-piece.webp){width=640}

### Pieces of Moodle

| Piece | What it is |
|---|---|
| **Logo** | The logo of the site, its name, or both. See [The logo](#the-logo). |
| **Primary navigation** | The links of the primary navigation of Moodle (Home, Dashboard, My courses, Site administration and the ones other plugins add). |
| **Search** | The global search of Moodle: a field on wide screens, an icon that opens the field below 1200 pixels. |
| **Language** | The language menu of Moodle, for visitors. People who are logged in choose their language in the user menu. |
| **Notifications** | The notifications and the messages of Moodle. Main row only. |
| **User menu** | The picture, the name and the menu of the person, or the **Log in** link. |
| **Edit mode** | The edit mode switch of Moodle. Main row only. |
| **Plugin output** | What other plugins add to the bar. Main row only. |
| **Colour mode** | The light and dark mode menu of Boost, when the colour modes of Boost are on. Main row only. |

Each piece of Moodle can be placed once, and Moodle prints it as it does in Boost: you choose where it goes, not what it does.

**User menu**, **Edit mode**, **Plugin output** and **Notifications** always print, so that nobody loses the way to their account, to the edit mode or to what other plugins add. If you leave one out, it goes at the end of the main row. Everyone sees them: their **Visibility** tab only says so.

### Your own pieces

| Piece | Settings |
|---|---|
| **Link** | **Text** and **Link**, and in **Design** its **Look**: **Normal** or **Emphasis**. |
| **Button** | **Text** and **Link**, and in **Design** its **Look**: **Brand colour** or **Outline**. |
| **Text** | A short text, such as a notice. |
| **Divider** | A thin line between pieces. |
| **Menu** | One of your published [menus](/menus), with its panels and mega menus. **Name for screen readers** names the navigation of the menu; empty, it takes the name of the menu. **Edit in Menus** opens the menu. |

Links follow the rules of the links of the menus: an address that starts with `https://` or with `/` for a page of your site, `mailto:` and one email address, or `tel:` and a phone number. See [Menus](/menus#links). A link or a button without a text and a link does not show.

A bar holds up to two **Menu** pieces, one per row, and shows the published version of the menu only: a menu that was never published, or was deleted, prints nothing.

![The settings of the Enrol now button: its Text and its Link, with the Content, Design and Visibility tabs](/images/editor-navbar-piece.webp){width=340}

The texts of your pieces are [translatable](/translations): with a language chosen in the top bar, you edit the text in that language. The look of a piece is the same in every language.

### The logo

| Setting | What it does |
|---|---|
| **Show** | **Logo**, **Site name** or **Both**. A site without a logo shows its name. |
| **Logo image** | An image for the bar. **Change** uploads one. Empty: the compact logo of the site (**Site administration > Appearance > Logos**), or its name while it has none. |
| **Height** | The height of the image, from 16 pixels to the height of the row less 16. |
| **Link** | Where a click on the logo goes. Empty: **Site home**. |

### Visibility of a piece

The pieces that do not always print (the logo, the primary navigation, the search, the language, the colour mode and your own pieces) have a **Visibility** tab, the same as a block: who sees the piece, when, on which devices and in which languages. See [Visibility](/visibility#pieces-of-the-navigation-bar).

### What the preview tells you

The preview shows every piece, whatever its visibility. A piece that has nothing to show on the site, or not to everyone, is outlined in the preview with a note that says why, for example:

- **Language**: *Not shown on the site: one language installed*, or *the language menu of Moodle is off*, or *Not shown to people who are logged in: they choose the language in the user menu*.
- **Search**: *Not shown on the site: global search is off*.
- **Colour mode**: *Not shown on the site: the colour modes of Boost are off*.
- **Plugin output**: *Not shown on the site: no plugin adds anything to the bar*.
- **Menu**: *Not shown on the site until the menu is published*, or *choose a menu, made in Design > Menus*.
- **Link** and **Button**: *Not shown on the site: add a text and a link*.

## Settings of the bar

While no piece is selected, the panel shows the settings of the bar in three tabs. **Settings of the bar**, at the top of the panel of a piece, comes back to them.

### Layout

![The Layout tab of the navigation bar, with Rows, Height, Width, Position and On scroll](/images/editor-navbar-layout.webp){width=340}

| Setting | What it does |
|---|---|
| **Rows** | **One row** or **Two rows**. |
| **Height** | The height of the main row: **Small** (56 pixels), **Default** (72) or **Large** (80). The top row is 40 pixels high. |
| **Width** | **Full width**, from edge to edge, **Contained**, lined up with the content of the page, or **Wide**, lined up with the blocks of width **Wide**. |
| **Position** | **Sticky** keeps the bar at the top of the screen while the page scrolls, as in Boost. **Static** lets it scroll away with the page. |
| **On scroll** | **Nothing**, **Shadow** (a shadow once the page scrolls) or **Shrink** (a main row 16 pixels lower, never below 48, from 992 pixels wide up). |

The side drawers of Moodle, the space at the top of the page and the timer of a quiz follow the height of the bar. When the bar shrinks, only the bar changes: the page and the drawers keep their place, so nothing moves under it. The change is not animated for people who ask their system for less motion.

### Design

![The Design tab of the navigation bar, with Background, Transparent over the first block, Hover and active link, and Border and shadow](/images/editor-navbar-design.webp){width=340}

| Setting | What it does |
|---|---|
| **Background** | **Page background**, **Subtle grey**, **Brand colour**, **Secondary colour** (the colours of the [global styles](/global-styles)) or, once the [custom colours](/global-styles#custom-colours) are unlocked, a colour of the palette or your own, which stays the same in light and dark mode. |
| **Text and links** | For a bar of one colour: **Automatic**, which picks dark or white, whichever reads better, **Dark** or **White**. |
| **Transparent over the first block** | The first block of the page slides under the bar. See [A transparent bar](#a-transparent-bar). |
| **After scrolling** | With a transparent bar: **Stay transparent**, or **Solid** once the page scrolls. |
| **Hover and active link** | How the link of the page shown is marked, in the primary navigation and in a menu: **Colour**, **Underline** or **Pill**. |
| **Colour of the pill and the hover** | **Automatic**, or a colour of the palette while the custom colours are unlocked. |
| **Border and shadow** | **None**, **Border** or **Shadow** under the bar. |

Left on **Automatic**, the text of the bar, and everything laid over it (the pill of the active link, a button under the pointer), always reaches a contrast of 4.5:1 on its background. Short checks under the fields show the contrast of the text, the hover and the active link, and warn you if a colour you chose falls below it. The search field keeps the colours of the page, so that it reads on any background.

### Mobile

![The Mobile tab of the navigation bar, with Height on phones, Menu button and the pieces that stay in the bar](/images/editor-navbar-mobile.webp){width=340}

| Setting | What it does |
|---|---|
| **Height on phones** | **Small** (48 pixels), **Default** (56) or **Large** (64). |
| **Menu button** | The side of the button that opens the navigation drawer: **Left** or **Right**. |
| **Stays in the bar** | The pieces of the main row that stay in the bar on phones, and wherever the bar folds. **Notifications**, **Edit mode**, **Plugin output** and **Colour mode** always stay. |

See [On phones](#on-phones).

## A transparent bar

With **Transparent over the first block** on, the bar has no background over the first block of the page, which slides under it, and takes the text colour of that block.

![A transparent navigation bar over the image of a hero block](/images/navbar-transparent.webp)

The bar is transparent only where it can be sure the text stays readable:

- The first thing under the bar is a zone of mooBuilder: the header zone on any page, otherwise the front page zone on the site home page, or the design of a static page.
- The top of that zone is painted by exactly one part with a background of its own, a colour or an image with a layer over it: the first section, the first row in it, or, in a row of one column, the first block. That part must not be hidden on any device.

In any other case the bar stays solid: on any other page, without a background, with an image without a layer, with two backgrounds at the top, or with a part hidden on a device. On a transparent bar, the part under it keeps room for the bar above its content, so that nothing of it is hidden.

A transparent bar needs JavaScript. It becomes solid as soon as the page scrolls, unless **After scrolling** says **Stay transparent**; then it turns solid once that part is no longer under it. On wide screens it also stays solid while an open drawer narrows the content of the page.

## On phones

Below 992 pixels the bar shows only the main row, at the height of **Height on phones**, with the pieces of **Stays in the bar** and the menu button.

![The navigation bar on a phone, with the menu button, the site name and the Log in link](/images/navbar-phone.webp){width=390}

The menu button opens the navigation drawer of Boost. It holds the primary navigation of Moodle, as in Boost, then every other piece the bar hides, in the order of the design: the top row first, then the left, centre and right areas of the main row.

![The navigation drawer on a phone, with the primary navigation, the text and links of the top row, the menu and the Enrol now button](/images/navbar-phone-drawer.webp){width=390}

- A link, a button and a text are items of the drawer.
- A menu shows under its name, and its panels open in place as an accordion.
- The search is a search field of its own, and the language menu of a visitor lists the languages.
- The user menu shows the picture and the name of the person over the links of their menu, or the link to log in.
- The logo, the primary navigation and the dividers are not repeated in the drawer. **Edit mode**, **Notifications**, **Plugin output** and **Colour mode** always stay in the bar.
- The pieces of the top row always go into the drawer.

Without a published bar, or with one that hides nothing on phones, the drawer is exactly the one of Boost.

## When the pieces do not fit

The pieces of the bar are never drawn over each other. On a wide screen, when the pieces of a row need more room than there is, the whole bar folds as on a phone: the menu button, the pieces of **Stays in the bar**, and the others in the drawer.

The editor warns you when a row does not fit on a screen 1280 pixels wide: the tree marks it **Does not fit**, and the **Layout** tab says why. It is only a warning. It counts the pieces you see as an administrator: other people may have fewer, and a wider bar.

To keep the bar wide on a laptop, put texts and links in the top row, leave out the pieces you do not need, and check the site at 1280 pixels as an administrator, a teacher and a student.

## How visitors use the menus of the bar

A **Menu** piece works like the [menu block](/blocks/menu) of the header: an item with a panel opens it below the bar with a click or with Enter, never when the pointer only passes over it, Escape closes it, and only one panel is open at a time.

![A Menu piece with the Courses mega menu open below the bar: three columns of links and a featured course](/images/navbar-mega-menu.webp)

## Publish, history and delete

Changes are saved as a draft on their own, and **Publish** makes them live, as in the other editors. Every publication is kept in the [version history](/history), to preview or restore one.

**Delete navigation bar**, at the end of the settings of the bar, asks first: the site shows the navigation bar of Boost again. The published version stays in the history, where you can restore it and publish it again; the draft is lost.

The navigation bar also travels with [import and export](/import-export#navigation-bar).

## Navigation bar or header zone

The navigation bar and the [header zone](/zones) work together. The navigation bar is the bar of Moodle at the very top, with the pieces of Moodle and your links, buttons and menus. The header zone prints under it, with blocks: a banner, a hero, a notice. Use the **Menu** piece of the bar for the main navigation of the site, and the [menu block](/blocks/menu) for a menu inside the header zone or in the footer.
