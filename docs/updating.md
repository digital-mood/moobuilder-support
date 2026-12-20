---
title: Updating
description: Update mooBuilder to a new version without losing designs, static pages, global styles or images.
---

# Updating

Updating mooBuilder keeps everything you built: designs and their drafts, static pages, global styles, saved blocks, images and uploaded fonts.

## Before you update

- Check that the new version supports your version of Moodle.
- Back up your site, as for any plugin update.
- Optionally, export everything from the editor (**Import and export** > **Download everything**). The file holds the published designs, static pages and global styles, with their images and fonts. See [Import, export and design packs](/import-export).

## Update from the zip

1. Go to **Site administration > Plugins > Install plugins** and upload the zip of the new version.
2. Moodle warns that the theme folder already exists and will be replaced by the package: this is expected. Continue.
3. Confirm the upgrade screen.

If your site does not allow installing plugins from the web interface, replace the folder `public/theme/moobuilder` on the server with the `moobuilder` folder of the new zip. Remove the old folder first rather than copying over it, so no file of the old version is left behind. Then go to **Site administration > Notifications** and confirm the upgrade.

Moodle does not allow going back to an older version of a plugin. To return to an earlier version, restore the backup you made before the update.

## What the upgrade does

- Designs saved in an older format are stored again in the current one. Older designs are also upgraded whenever they are read, so nothing changes in how they look.
- Database changes, such as the tables of the static pages, the menus and the designs of the categories, are applied.
- Moodle rebuilds the theme CSS. Until that is done, the first pages may show the default look of Boost.

The [maintenance page](/zones#maintenance-page) is not rendered again by an update, only when its design is published. To bring it in line with a new version, publish its design again.

## After the update

Open the editor and check your zones. If a page looks unstyled, wait a moment for the theme CSS to finish building, or reload it.
