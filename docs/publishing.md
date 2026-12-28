---
title: Drafts and publishing
description: How mooBuilder saves drafts, checks a design before publishing it, lists every unpublished change of the site, and brings a discarded draft or an unsaved change back.
---

# Drafts and publishing

Every change is saved as a draft a moment after you make it. There is no save button. Visitors only ever see what is published, until you select **Publish**. Each zone, each design of a category, each static page, each menu, the navigation bar, the global styles and each [Moodle page](/moodle-pages) have their own draft and are published on their own, or together from [Unpublished changes](#unpublished-changes).

## The check before publishing

When you publish a zone, a category design or a static page, mooBuilder looks for things that may not be ready for visitors. If it finds any, **Before you publish** lists them:

![The Before you publish dialogue with the things to check in a page](/images/publish-check.webp)

- **A claim to confirm**, **A detail to replace with yours** and **A date from a template**: what a visitor would take for a fact, such as a price, a name, a figure or an official diploma. They come first, one by one.
- **Button without a link**, **Link without a text**, and links to a static page that is not published or does not exist.
- **Image without alternative text**. If an image only decorates, turn on **Decorative image** in its block.
- Sample texts of the templates you have not changed, together in one row.

**Show me** takes you to the field. It is only a warning: **Publish anyway** publishes the page as it is. **Back to editing** closes the dialogue.

### When the global styles are not published

If the [global styles](/global-styles) have a draft, visitors would see the page with the current colours and fonts, not the ones of your preview. The dialogue says so first, and offers:

- **Publish with the global styles**: publishes both. The global styles change the whole site, not only this page.
- **Publish only this page**.
- **Back to editing**.

## Unpublished changes

A dot in the navigation of the editor marks each part with a draft. **Unpublished**, at the end of the navigation, lists every draft of the site: zones, category designs, static pages, menus, the navigation bar, the global styles and the Moodle pages.

![The Unpublished changes page with several drafts selected](/images/unpublished.webp)

For each draft it shows when it was saved and whether it is **Ready** or has things to check. From here you can:

- **Review** one: it opens in its editor.
- Select several and **Publish** them together.
- **Discard** one. A notice lets you undo it.

The global styles are published first, then the menus, the navigation bar and the designs, each with its own [history](/history). If one fails, the others are published, and the one that failed stays in the list with the reason. If the global styles fail, nothing else is published, so that your visitors never see the new pages with the old look.

## Discard and undo

**Discard draft**, in the top bar, deletes the draft at once, without asking, and takes the editor back to what is published. A notice, **Draft discarded.**, appears at the bottom of the preview with **Undo** for 20 seconds, longer while the pointer or the keyboard focus is on it. If you discarded from the keyboard, the focus goes to **Undo**.

**Undo** brings the draft back as it was, with its undo history, and saves it as a draft again. Ctrl+Z (Cmd+Z on a Mac) does the same until your next change, also once the notice is closed or gone: closing the notice only hides it. Making any new change or leaving the page makes the discard final.

## When a change cannot be saved

If the site does not answer, the editor says **Your last change is not saved yet**. The change stays in the window and is sent again after 2, 4, 8, 16 and 30 seconds, or at once with **Try now**. Do not close the page meanwhile: if you try, your browser asks you to confirm.

If your session ended, or your account can no longer change the design of the site, the change is kept in your browser. Sign in again, with **Sign in again**, and open the same editor: the change comes back, saved as a draft. It is kept for a day, in that browser only.
