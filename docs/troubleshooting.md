---
title: Troubleshooting
description: Where to look when a mooBuilder design does not show or looks wrong, the first checks that settle most cases, symptoms by area, and what to collect before reporting a bug.
---

# Troubleshooting

Something is not doing what it should. This page starts with the **first checks** that settle
most cases, then lists **symptoms by area**, and ends with what to collect before
[reporting a bug](#before-you-report-a-bug). How each feature works stays on the pages linked
from here.

## First checks

Four questions that settle most reports before any digging.

1. **Is mooBuilder the active theme?** The editor works with any theme, but the site shows your
   designs only while mooBuilder is selected in **Site administration > Appearance > Themes**.
   The editor warns you when it is not. Meanwhile every static page answers page not found. A
   course, category or user with a theme of its own (when Moodle allows them) shows that theme
   instead.
2. **Is the design published?** Every change is saved as a draft, and visitors only ever see what
   is published. The status in the top bar of the editor says **Published** when there is nothing
   left to publish, and **Not published** when nothing was ever published there, so visitors see
   nothing of it. Each zone, each static page and the global styles are published on their own.
3. **Can this visitor see the block?** The [visibility](/visibility) of a block can limit it to
   logged in users, guests, some roles or some cohorts. Check the **Visibility** tab of the block,
   and test with an account of the kind of visitor who reports it.
4. **Does the page print the zone?** Each zone prints on some pages only. See [Zones](/zones) for
   where each one shows.

## The front page or the dashboard

| Symptom | Cause and fix |
|---|---|
| The front page design never shows | Moodle 5.3 turns the site Home page off on new sites. Turn on **Enable Home** in **Site administration > Appearance > Navigation**. The editor warns you while it is off. |
| Visitors who are not logged in never see the front page | **Force login** is on, so they are sent to the login page. Design the [login zone](/zones) for them, or turn **Force login** off. The editor warns you about this too. |
| The dashboard design never shows | The Dashboard is off. Turn on **Enable Dashboard** in **Site administration > Appearance > Navigation**. The zone is not shown on the **My courses** page. |
| The course list of the front page, or the blocks of the dashboard, are gone | A page with a published design shows only the design. Turn on [Show the content of Moodle too](/zones#the-content-of-moodle-under-a-design) in the panel of the zone, with nothing selected. |

## The look of the site

| Symptom | Cause and fix |
|---|---|
| Right after purging the caches or updating, the site has the default look of Boost | Moodle serves its precompiled CSS while it rebuilds the theme CSS. Wait a moment and reload: the look of your global styles comes back once the build is done. See [Global styles](/global-styles). |
| The settings of the Boost settings form (preset, brand colour, background images, raw SCSS) have no effect | Expected: mooBuilder keeps its own configuration. Set colours, fonts and corners in the [global styles](/global-styles). |
| A new colour or font does not show on the site | The global styles have their own draft. Select **Publish** in the global styles view: it compiles the theme CSS, which takes a few seconds, then reloads the page. |
| The site went back to the font of the theme | The uploaded font the styles used was deleted. Choose another font and publish the styles. See [Fonts](/global-styles#fonts). |
| The quizzes or the calendar still look as in Boost | On a site updated from an earlier release their design is off. Turn it on and publish it in [Moodle pages](/moodle-pages). |
| The navigation bar shows a menu button on a wide screen | Its pieces do not fit. See [When the pieces do not fit](/navbar#when-the-pieces-do-not-fit). |
| There is no dark mode | mooBuilder follows the colour modes of Boost: turn on **Enable colour modes** in the Experimental settings of Boost. See [Dark mode](/global-styles#dark-mode). |

## The editor

| Symptom | Cause and fix |
|---|---|
| The editor says **Loading the editor...** for some seconds | Expected right after installing, updating or purging the caches, while Moodle prepares its styles. It opens at once the next time. |
| **The editor could not be loaded.** | It was not drawn within a minute. Select **Try again**. If it comes back, reload the page without the cache of the browser and look for errors in the console of the browser before [reporting it](#before-you-report-a-bug). |
| **The preview could not be loaded.** | The server did not answer, or it could not prepare the styles. Select **Try again**. |
| HTML fields are plain text areas, without a toolbar | TinyMCE is not an enabled text editor on the site. Enable it in **Site administration > Plugins > Text editors > Manage editors**, or type HTML in the field. |
| A video shows as a link, or does not play | The [video block](/blocks/video) uses the media players of the site, so which addresses play depends on **Site administration > Plugins > Media players**. On a new Moodle 5.3 site YouTube and video files play; Vimeo plays once its player is enabled. An address no player can play is shown as a link. |
| A video does not start in the preview | Players do not start at **Tablet width** or **Phone width**. Switch to **Desktop width**. |
| An image cannot be uploaded | Designs take JPEG, PNG, GIF and WebP images, up to the upload limit of the site. SVG files are not accepted. Uploads also go through the antivirus scanners the site has enabled. |
| A block type is missing from **Add a block** | Not every block goes in every zone. The error and maintenance pages take no block that reads data of the site, and the course header goes only in the course zone. See [Blocks](/blocks/). |
| **Save this block** is refused | Up to 30 blocks and sections can be saved together. Delete one from the **Saved blocks** tab first. See [Saved blocks](/saved-blocks). |
| The status says **Not saved** | Your latest changes could not reach the server. The editor sends them again on its own, or with **Try now**. Do not leave the page until the status says **Draft saved**. See [When a change cannot be saved](/publishing#when-a-change-cannot-be-saved). |
| The page I published does not have the colours of the preview | The preview shows your unpublished global styles. Publish them too, from [Unpublished](/publishing#unpublished-changes). |
| A background colour of my own does not show | The [custom colours](/global-styles#custom-colours) of the site are locked. Unlock them in the global styles. |
| A draft was discarded by mistake | Select **Undo** in the notice that appears after **Discard draft**, or press Ctrl+Z (Cmd+Z on a Mac) before making any other change. A new change, or leaving the page, makes the discard final. See [Discard and undo](/publishing#discard-and-undo). |

## Zones and pages

| Symptom | Cause and fix |
|---|---|
| The maintenance page does not show a block | The maintenance page is rendered once, when its design is published, as a visitor without a session sees it. Blocks hidden from guests or limited to roles or cohorts are left out. See [Maintenance page](/zones#maintenance-page). |
| The maintenance page does not show the design at all | The maintenance mode turned on from the command line (`admin/cli/maintenance.php`) is served before any theme, and the installation and upgrade screens never show the zone. |
| The error zone does not show on an error | It shows on the error page Moodle prints before a page has started and on the page not found of Moodle's router. An error that comes once a page has started printing shows no zone. |
| A static page shows page not found | The page was never published, its address changed, the visitor may not see it (outside its cohorts, or the guest user), or mooBuilder is not the active theme. Visitors see page not found until the first **Publish**; the admins who build the pages see the draft there. While another theme is active, every static page answers page not found and the **Pages** view of the editor says so. See [Static pages](/static-pages#what-visitors-see). |
| The address of a static page changed | When Moodle's router is configured later, addresses move from `/r.php/theme_moobuilder/page/<address>` to the shorter `/theme_moobuilder/page/<address>`. See [The address of a page](/static-pages#the-address-of-a-page). |

## Import and export

| Symptom | Cause and fix |
|---|---|
| **This file is bigger than the upload limit of the site** | The size limit of an import is the **Maximum uploaded file size** of the site. Raise it, or export less (one zone instead of everything). |
| **This is not a mooBuilder file, or it is damaged.** | The file is not an export of mooBuilder, or it was changed after the export. Export it again. |
| **This file was made with a newer version of mooBuilder. Update mooBuilder on this site to import it.** | Update mooBuilder on the site that imports. See [Updating](/updating). |
| **This mooBuilder file holds no design and no styles.** | Nothing was published on the site that exported it. Publish first, then export again: an export holds what is published, never the drafts. |
| A design is refused because of a block | The design holds a block its zone does not take. |
| Some roles or cohorts are listed as left out | The importing site does not have them. Roles travel by short name and cohorts by id number: give the cohorts an id number on both sites. See [Roles, cohorts and languages](/import-export#roles-cohorts-and-languages). |
| The import changed nothing on the site | Everything is imported as **drafts**. Publish each zone, page and the global styles. |
| **Download file** gives nothing | Nothing is published in this zone yet. An export holds only what is published. |

## Before you report a bug

Collect:

- The mooBuilder version (**Site administration > Plugins > Plugins overview**, `theme_moobuilder`),
  the Moodle version and the PHP version.
- The zone or static page, the block type, and whether it happens in the editor, on the site, or
  both.
- What the browser console shows, if anything, and whether it happens in another browser.
- With debugging on (**Site administration > Development > Debugging**), any message on the page.
  A stored design that cannot be rendered never breaks the site: the zone prints nothing and
  Moodle shows a debugging message.

Then [open a bug report](https://github.com/digital-mood/moobuilder-support/issues/new?template=bug_report.yml).
See [Support](/support) for what not to include.
