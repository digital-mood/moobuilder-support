---
title: Static pages
description: Build standalone pages with mooBuilder blocks, such as an about page, a contact page or a legal notice, with their own address, access and search engine settings.
---

# Static pages

Static pages are standalone pages built with blocks: an about page, a contact page, a legal notice, a campaign landing. Each one has its own address on your site, keeps the header and footer zones of the site, and is published on its own.

## The list of pages

Open **Pages** in the navigation of the editor. The list shows, for each page, its **Title**, its **Address**, **Who sees it**, its **Status** and when it was **Updated**, with these **Actions**:

- **View page** opens the page on the site.
- **Duplicate** copies the page, with its design as a draft, under the title "(copy)" and a new address.
- **Delete** deletes the page and its designs, after you confirm. Visitors who open its address then find nothing. This cannot be undone.

The **Status** is **Draft** (never published), **Published**, or **Unpublished changes** (published, with a draft that differs).

**New page** opens a dialogue to start the page:

- **Start from**: **Blank page** (an empty page, to build with sections and blocks) or one of the page templates that come with mooBuilder: **Landing page**, **Courses**, **About us**, **Contact**, **Pricing**, **FAQ** and **Event**. The summary under the fields says what the template holds.
- **Title**, **Address** (left empty, it is made from the title) and **Who sees it**. You can change them later, in the settings of the page.

**Create page** creates the page with the design of the template as its draft, and opens it. Visitors see nothing of it until you publish it.

![The New page dialogue with the Landing page template chosen and the title Spring open day](/images/editor-new-page.webp)

The **Courses** template is built around the [course catalogue](/blocks/catalogue): a heading, the catalogue with its search and filters, and a call to action.

![The Pages view with several pages in different states and the New page button](/images/pages-list.webp)

## Editing a page

Opening a page edits its design like a zone, with the same automatic draft, **Publish** and **Discard draft**. Until the page is published for the first time, the status in the top bar says **Not published**. It takes every block type except the personal area blocks and the blocks tied to one zone (course header, course details, course progress, course cards, category header and menu). A page without blocks also offers the **About page** and **Course catalogue** starter templates.

While no block is selected, the panel shows the **Page settings**. They apply at once: only the design waits for **Publish**.

| Setting | What it does |
|---|---|
| **Title** | Shown in the browser tab and in search results, and the main heading (h1) of the page for screen readers, visually hidden unless the design has an h1 of its own. Required. |
| **Address** | Lower case letters, numbers and hyphens, with no hyphen at the start or the end. Unique: two pages cannot share an address. The field shows the full address on your site. |
| **Who sees it** | **Everyone**, **Logged in** or **Restricted**. See below. |
| **Show in search engines** | Turn it off for pages that are not for the public: the page then asks search engines not to index it. |
| **Description** | One sentence for search results. |

![The editor of a static page with no block selected and the Page settings in the panel](/images/page-settings.webp)

## Who sees a page

| Choice | Who sees the page |
|---|---|
| **Everyone** | Every visitor, logged in or not. If the site forces login, visitors have to log in first, as for any page of the site. |
| **Logged in** | People who are logged in with an account. Visitors who are not logged in are asked to log in first; the guest user does not see the page. |
| **Restricted** | Members of any of the system cohorts you choose. With none chosen, only the admins who build the pages see it. |

The admins who build the pages (people with `moodle/site:config`) see every page. A logged in visitor who is not allowed to see a page (outside its cohorts, or the guest user) gets Moodle's page not found, as if the page did not exist, so a restricted page is never revealed.

## The address of a page

Every page is served by Moodle's router. Its address depends on how your site is set up:

- When the web server sends every unknown address to Moodle's router (the router is configured), the address is `https://your-site/theme_moobuilder/page/<address>`.
- Otherwise it goes through `r.php`: `https://your-site/r.php/theme_moobuilder/page/<address>`.

You do not need to work this out: the **Address** field and **View page** always use the real address of your site. If you configure the router later, the addresses change to the shorter form.

## What visitors see

A page shows its published design in Moodle's standard layout, with the header and footer zones of the site and the page title in the breadcrumbs.

- An address that matches no page shows Moodle's page not found.
- A page that was never published also shows page not found to everyone except the admins who build the pages, who see its draft there, to check it. Visitors are not asked to log in first, even when the page is for logged in users or restricted, or the site forces login.
- While mooBuilder is not the active theme of the site, every static page shows page not found: only mooBuilder prints them. The **Pages** view of the editor then shows the notice **Pages are only shown while mooBuilder is the active theme. With the current theme of the site, their addresses answer page not found.**
- Once a page is published, everybody sees the published design, admins included. Changes wait in the draft until you publish again.
- The admins who build the pages also see a bar above the page with its state. The round pencil at the bottom right, [Edit this page](/editor#edit-this-page), opens the page in the editor.

## Pages and import or export

**Download everything**, in the [import and export](/import-export) dialogue, carries the published static pages, by their address, with their settings. Importing one saves its design as the draft of the page with that address, or creates the page with the settings of the file. Cohorts of a restricted page travel by id number.
