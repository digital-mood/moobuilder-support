---
title: FAQ
description: Short answers about mooBuilder, its plans and pricing, licence, compatibility, the editor, zones and designs.
---

# FAQ

Short answers, each pointing to the page with the full picture.

## About mooBuilder

**What is mooBuilder?**
A theme for Moodle with a visual builder. It is a child theme of Boost: site administrators compose the front page, the login and sign up pages, the dashboard, the header, the footer, the pages of a course, the categories, the quiz page, the error and maintenance pages and their own static pages from blocks, without writing code. It is a digitalMood product. Start with [First steps](/getting-started).

**Which Moodle versions does it support?**
Moodle 5.3 LTS. Moodle 4.x is not supported. See [Requirements and installation](/installation).

**Will my site change when I activate it?**
No. Until you publish something, a site with mooBuilder looks exactly like a site with Boost. A zone you never design keeps Boost's look.

**Do my Boost settings still apply?**
No. mooBuilder keeps its own configuration, so the settings of the Boost settings form (preset, brand colour, background images, raw SCSS) do not apply while mooBuilder is active. Set colours, fonts and corners in the [global styles](/global-styles). The colour modes setting of Boost is the exception: mooBuilder follows it.

**What happens if I switch back to another theme?**
Your designs stay stored, but the site stops showing them, and the addresses of your [static pages](/static-pages#what-visitors-see) answer page not found. Select mooBuilder again and they are back. The editor keeps working meanwhile, and warns you that mooBuilder is not the active theme.

**In which languages is the editor?**
English. The texts of your designs are yours: write them in any language. On a site with several languages, [translate the texts](/translations) of each block in the editor, field by field; the multi-language content filter of Moodle keeps working too.

## Plans, pricing and licence

**How is mooBuilder sold?**
On the Moodle Marketplace, in three annual plans:

| Plan | Sites | Price |
|---|---|---|
| Standard | 1 site | 89 USD per year |
| Pro | Up to 10 sites | 199 USD per year |
| Agency | Unlimited sites | 399 USD per year |

The three plans are billed yearly and renew automatically. They include the same theme and differ in the number of sites.

**Can I cancel?**
Yes, you can cancel before the renewal.

::: warning Placeholder
Cancellation details as set by the Moodle Marketplace: pending, to be provided by Joaquin.
:::

**Is there a licence key?**
No. mooBuilder has no licence check and makes no outbound connection. The number of sites of your plan is not checked by the code.

**What is the licence of the code?**
The GNU General Public License, version 3 or later, like Moodle itself.

## The editor

**Who can use the editor?**
Only people with the `moodle/site:config` capability, that is, site administrators. See [The editor](/editor).

**Do I need to save?**
No. Every change is saved as a draft a moment after you make it. Visitors see it only after **Publish**.

**I discarded a draft by mistake. Can I get it back?**
Yes, if you act at once: the **Undo** of the notice that appears after **Discard draft**, or Ctrl+Z (Cmd+Z on a Mac) at any time before your next change, even once the notice is gone. A new change, or leaving the page, makes the discard final. See [Discard and undo](/editor#discard-and-undo).

**Can I show a block only to some people?**
Yes: to people who are logged in, to guests, to some roles or to some system cohorts. See [Visibility](/visibility).

**Can I reuse a block?**
Duplicate it within a zone, or save it and insert a copy in any zone. See [Saved blocks](/saved-blocks).

**Can I upload SVG images?**
No. Designs take JPEG, PNG, GIF and WebP images, up to the upload limit of the site.

**Can I use my own font?**
Yes, as a WOFF2 file of up to 2 MB. It is stored on your site and served from it. See [Fonts](/global-styles#fonts).

## Zones and pages

**My front page design does not show.**
Check that mooBuilder is the active theme, that the design is published, and that **Enable Home** is on in **Site administration > Appearance > Navigation**. Moodle 5.3 turns the Home page off on new sites. With **Force login** on, visitors who are not logged in never reach the front page.

**Can each course have its own design?**
No. The course zone is one design for every course, printed at the top of the main page of each course. The [course header](/blocks/courseheader) block fills in the name, teachers and progress of each course. The same goes for the enrol page, the activity pages and the reports. Categories are different: they have a general design, and any category can have a design of its own. See [Categories](/zones#categories).

**Why does my maintenance page not show a block?**
The maintenance page is rendered once, when it is published, as a visitor without a session sees it. Blocks hidden from guests, or limited to roles or cohorts, never show there, and it takes no block that reads data of the site. See [Maintenance page](/zones#maintenance-page).

**What is the address of a static page?**
`/theme_moobuilder/page/<address>` when Moodle's router is configured on your site, `/r.php/theme_moobuilder/page/<address>` otherwise. The editor always shows the real one. See [Static pages](/static-pages#the-address-of-a-page).

**Does mooBuilder have a dark mode?**
It follows the colour modes of Boost: turn on **Enable colour modes** in the Experimental settings of Boost. See [Dark mode](/global-styles#dark-mode).

## Moving and removing

**Can I copy my designs to another site?**
Yes, with **Download everything** on one site and an import on the other. Everything arrives as drafts. See [Import, export and design packs](/import-export).

**What do I lose if I uninstall?**
Every design, static page, global style and image mooBuilder stored. Export everything first if you may need them again. See [Uninstalling](/uninstalling).
