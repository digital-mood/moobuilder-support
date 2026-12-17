---
title: Uninstalling
description: Remove mooBuilder from a Moodle site, and what is deleted with it.
---

# Uninstalling

Uninstalling mooBuilder deletes every design, static page, global style and image it stored. To keep them, export everything first (**Import and export** > **Download everything**): the file can be imported again on any site with mooBuilder.

## Steps

1. Select another theme, such as Boost, at **Site administration > Appearance > Themes**. Moodle does not let you uninstall the active theme.
2. Go to **Site administration > Plugins > Plugins overview**, find **mooBuilder** and select **Uninstall**.
3. Confirm. Moodle removes the data of the plugin.
4. Remove the folder `public/theme/moobuilder` from the server, if Moodle could not remove it for you.

## What is removed

| Data | Removed |
|---|---|
| Designs of the zones and their drafts, global styles and their drafts, saved blocks | Yes, with the configuration of the theme |
| Static pages | Yes, with their table |
| Images of the designs and uploaded fonts | Yes, with the files of the theme |
| The scheduled task and the web services of the editor | Yes |
| The **mooBuilder** link in the primary navigation | Yes |
| Courses, categories, users and cohorts that had mooBuilder as their theme | They go back to the theme of the site |

## What stays

- The file the [maintenance page](/docs/zones#maintenance-page) reads, `theme_moobuilder/maintenance.html` in the data folder of the site (`moodledata`), if its design was ever published. Nothing reads it once mooBuilder is gone; delete the `theme_moobuilder` folder of the data folder to remove it.
- The editor preference of each admin who expanded or collapsed its navigation (`theme_moobuilder_sidenav`, see [Privacy](/docs/privacy)). Moodle does not remove the preferences of an uninstalled plugin; it has no effect once mooBuilder is gone.

Links you placed elsewhere in Moodle pointing to static pages stop working, since the pages no longer exist.
