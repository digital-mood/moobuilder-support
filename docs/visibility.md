---
title: Visibility
description: Show a mooBuilder section, row, column, block, menu item or piece of the navigation bar to some people, between two dates, on some devices or in some languages.
---

# Visibility

Every section, row, column and block has a **Visibility** tab. It decides who sees that part on the site, when and where. The editor preview always shows every part, whatever its visibility.

The tab has four groups, each folding to a short summary of what it says: **Audience**, **Schedule**, **Devices** and **Languages**. A part is shown only when all of them agree, and a part inside another is shown only when that one is too: a block in a hidden section is hidden.

![The Visibility tab of a block, with Logged in users on, Guests off, the Student role chosen and two dates in Schedule](/images/visibility-tab.webp){width=340}

## Audience

| Setting | Who it covers |
|---|---|
| **Logged in users** | People with an account. |
| **Guests** | Visitors who are not logged in, and the guest user of Moodle. |
| **Only these roles** | When you choose any, only people who have one of these roles in any context see the part. A student or a teacher of any course matches. |
| **Only these cohorts** | When you choose any, only members of these system cohorts see the part. |

Leave the role and cohort lists empty to set no limit (**Leave empty to show the block to everyone.**). The lists offer the roles that can be assigned in some context and the system cohorts of the site; type in **Search roles** or **Search cohorts** to filter them. Folded, the group says **Everyone**, **Logged in**, **Guests only** or **Nobody**.

For example, a block with **Logged in users** on, **Guests** off and the role Teacher chosen is shown only to logged in people who are teachers somewhere on the site.

## Schedule

**Show from** and **Show until** set when the part starts and stops showing, as a date and a time. Either can be empty: **Show until** left empty keeps it visible (**Leave empty to keep it visible.**). Folded, the group says **Always** or the dates.

- The dates are read in the time zone of the site, which the field tells (**Site time zone:**), never in the one of your browser or of the visitor. A part set to show from 9:00 shows at 9:00 in the time zone of the site, wherever the visitor is.
- **Show from** is included and **Show until** is not: a part from 9:00 until 17:00 shows at 9:00 and no longer at 17:00.
- When **Show until** is not after **Show from**, the tab warns: **It never shows: Show until is not after Show from.**

In the **Structure** tree a part with dates says **Scheduled**, and in the preview the parts outside their dates are dimmed.

## Devices

The switches **Desktop** (992 pixels wide and more), **Tablet** (768 to 991 pixels) and **Phone** (below 768 pixels) show or hide the part on each kind of screen. These are the widths at which [rows stack](/layout#tablets-and-phones). Folded, the group says **Every device** or **Hidden on:** and the devices.

::: warning Hidden with CSS only
A part hidden on a device is still in the HTML of the page: only the styles hide it. Search engines, some screen reader modes and anyone who reads the page source still get it. Never use it to hide information; use the audience, the schedule or the languages, which leave the part out of the page.
:::

## Languages

On a site with more than one language installed, **Only in these languages** shows the part only to visitors who use one of them (**Leave empty to show it in every language.**). Type in **Search languages** to find one. Folded, the group says **Every language** or the languages chosen.

A language also covers the languages that come from it: Spanish (`es`) matches Mexican Spanish (`es_mx`), and English (`en`) matches English of the United States (`en_us`).

To show the same block with its texts in each language, you do not need one block per language: [translate its texts](/translations) instead.

## Menu items

Every item of a [menu](/menus) has the same **Visibility** tab, with the four groups: an item can be only for logged in users, for a role or a cohort, between two dates, on some devices or in some languages. On the site, an item a person may not see is left out, with the items under it. The preview of the menu editor shows every item.

## Pieces of the navigation bar

The pieces of the [navigation bar](/navbar) that do not always print (the logo, the primary navigation, the search, the language, the colour mode, and your links, buttons, texts, dividers and menus) have the same **Visibility** tab, with the four groups. For example, an **Enrol now** button can be only for guests, or a notice in the top row only until a date.

**User menu**, **Edit mode**, **Plugin output** and **Notifications** always print, for everyone, so that nobody loses the way to their account, to the edit mode or to what other plugins add: their **Visibility** tab only says so.

On the site, a piece a person may not see is left out of the bar, and of the navigation drawer on phones. The preview of the navigation bar shows every piece.

## In the error and maintenance pages

The **Error page** and the **Maintenance page** have no **Schedule** and no **Languages** groups. They print while the site may be in a limited state, and the maintenance page is rendered once, when it is published, as a visitor without a session sees it: blocks hidden from guests, or limited to roles or cohorts, never show there. See [Zones](/zones#maintenance-page).

## Good to know

- The visibility is applied each time a page is displayed, never when the design is saved, and nothing of it is cached. A change of a user's roles or cohorts takes effect on the next page they open, and a scheduled part appears on the first page displayed after its date.
- In a row of several columns, a column with nothing to show keeps its place, empty, so that the other columns keep their width, unless the row says **Gives its room**. A row or a section with nothing left to show is left out.
- If a role or cohort you chose is deleted later, it matches nobody. The editor shows it as **Deleted, matches nobody** so you can remove it.
- When a design moves to another site with [import](/import-export), roles travel by their short name, cohorts by their id number and languages by their code. The ones the other site does not have are removed from the parts and listed.
- Visibility hides a part, it does not protect content. To restrict a whole page, use the access setting of a [static page](/static-pages).
