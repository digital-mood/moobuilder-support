---
title: Uninstalling
description: Remove mooBuilder from a Moodle site, and what is deleted with it.
---

# Uninstalling

Uninstalling mooBuilder deletes every design, static page, menu, navigation bar, global style and image it stored. The pages show the navigation bar of the theme you choose instead. To keep them, export everything first (**Import and export** > **Download everything**): the file can be imported again on any site with mooBuilder.

## Steps

1. Select another theme, such as Boost, at **Site administration > Appearance > Themes**. Moodle does not let you uninstall the active theme.
2. Go to **Site administration > Plugins > Plugins overview**, find **mooBuilder** and select **Uninstall**.
3. Confirm. Moodle removes the data of the plugin.
4. Remove the folder `public/theme/moobuilder` from the server, if Moodle could not remove it for you.

## What is removed

| Data | Removed |
|---|---|
| Designs of the zones and their drafts, global styles and their drafts, the navigation bar and its draft, the Moodle pages, the palette, saved blocks | Yes, with the configuration of the theme |
| Static pages | Yes, with their table |
| Menus and the designs of the categories | Yes, with their tables |
| The [version history](/history) | Yes, with its table |
| Images of the designs and uploaded fonts | Yes, with the files of the theme |
| The scheduled task and the web services of the editor | Yes |
| The **mooBuilder** link in the primary navigation | Yes |
| Courses, categories, users and cohorts that had mooBuilder as their theme | They go back to the theme of the site |

mooBuilder also removes what Moodle would leave behind:

- The file the [maintenance page](/zones#maintenance-page) reads, `theme_moobuilder/maintenance.html` in the data folder of the site (`moodledata`), and that folder when nothing else is in it.
- The preferences of the users: how each admin left the navigation and the preview of the editor, and the notices each user dismissed. See [Privacy](/privacy).

## What stays

Links you placed elsewhere in Moodle pointing to static pages stop working, since the pages no longer exist.
