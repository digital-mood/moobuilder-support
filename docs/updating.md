---
title: Updating
description: Update mooBuilder to a new version without losing designs, static pages, global styles or images.
---

# Updating

Updating mooBuilder keeps everything you built: designs and their drafts, static pages, menus, the navigation bar, global styles, saved blocks, images and uploaded fonts.

## Before you update

- Check that the new version supports your version of Moodle.
- Back up your site, as for any plugin update.
- Optionally, export everything from the editor (**Import and export** > **Download everything**). The file holds the published designs, static pages and global styles, with their images and fonts. See [Import and export](/import-export).

## Update from the zip

1. Go to **Site administration > Plugins > Install plugins** and upload the zip of the new version.
2. Moodle warns that the theme folder already exists and will be replaced by the package: this is expected. Continue.
3. Confirm the upgrade screen.

If your site does not allow installing plugins from the web interface, replace the folder `public/theme/moobuilder` on the server with the `moobuilder` folder of the new zip. Remove the old folder first rather than copying over it, so no file of the old version is left behind. Then go to **Site administration > Notifications** and confirm the upgrade.

Moodle does not allow going back to an older version of a plugin. To return to an earlier version, restore the backup you made before the update.

## What the upgrade does

- Designs saved in an older format are stored again in the current one. Older designs are also upgraded whenever they are read.
- Database changes, such as the tables of the static pages, the menus and the designs of the categories, are applied.
- Moodle rebuilds the theme CSS. Until that is done, the first pages may show the default look of Boost.
- The [maintenance page](/zones#maintenance-page) is rendered again.

The first time you open the editor after an update it takes a few seconds, while its styles are prepared, and says **Loading the editor...**

## Updating to 1.0.0

Your designs, drafts and settings are kept. These parts of a published site look different afterwards, so check them, on a test site first if you can:

- **Front page, dashboard and categories**: a page with a published design shows only the design. To show the content of Moodle under it again, turn on [Show the content of Moodle too](/zones#the-content-of-moodle-under-a-design).
- **Secondary colour**: where you never chose one it is now teal, not the brand colour. Choose another in the [global styles](/global-styles#colours).
- **Navigation bar**: the height **Default** is 72 pixels, and the bar folds into its menu button when its pieces do not fit. See [When the pieces do not fit](/navbar#when-the-pieces-do-not-fit).
- **Corners**: with **Rounded**, buttons, fields and boxes are rounder.
- **Titles**: the titles of the courses, stats and testimonials blocks follow the size of the other headings.

The quizzes and the calendar stay as they are until you turn their design on in [Moodle pages](/moodle-pages).

Two things matter only to some sites:

- **CSS of your own**: the id of each part now carries its zone. A rule for `#moobuilder-<id>` has to be changed to `#moobuilder-<zone>-<id>`.
- **Images and fonts uploaded before 0.13.0** are renamed, so that nobody can guess their address. Your designs follow the change, but a link to such an image placed outside mooBuilder stops working.

## After the update

Open the editor and check your zones. If a page looks unstyled, wait a moment for the theme CSS to finish building, or reload it.
