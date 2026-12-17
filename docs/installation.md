---
title: Requirements and installation
description: What a Moodle site needs to run mooBuilder, how to install the theme from its zip, and how to activate it.
---

# Requirements and installation

## Requirements

| Requirement | Minimum | Notes |
|---|---|---|
| Moodle | **5.3 LTS** | The version mooBuilder is built for. Moodle 4.x is not supported: mooBuilder uses the Bootstrap 5 interface and the `public` folder layout of Moodle 5.3. |
| Parent theme | Boost | Boost is part of Moodle core. mooBuilder is a child theme of Boost and needs it installed. |
| PHP | 8.3 or later | As Moodle 5.3 requires, with `max_input_vars` at 5000 or more. |
| Database | PostgreSQL 17 or MariaDB 11.4 | The minimums Moodle 5.3 requires. mooBuilder adds one table, for the [static pages](/docs/static-pages). |

These are Moodle's own requirements: mooBuilder asks for nothing beyond them. It needs no extra PHP extension, no Composer step and no outbound connection. Fonts and images you upload are stored on your site and served from it.

## Install from the zip

mooBuilder comes as a zip named `theme_moobuilder-<release>-<version>.zip`. It holds one folder, `moobuilder`, with everything the theme needs.

1. Log in as an administrator.
2. Go to **Site administration > Plugins > Install plugins**.
3. Upload the zip and select **Install plugin from the ZIP file**.
4. Follow the screens: Moodle validates the package, then shows the upgrade screen. Confirm it.

If your site does not allow installing plugins from the web interface (the web server cannot write to the theme folder), extract the zip on the server instead, so that the theme ends up in `public/theme/moobuilder` of your Moodle installation. Then go to **Site administration > Notifications** to complete the installation.

::: warning Copy the folder, do not link it
Place the `moobuilder` folder itself in `public/theme/`. A symbolic link to a folder elsewhere breaks some of its scripts.
:::

## Activate the theme

1. Go to **Site administration > Appearance > Themes**.
2. Select **mooBuilder**.

Right after activation the site looks the same as with Boost. mooBuilder keeps its own configuration: settings saved in the Boost settings form (preset, brand colour, background images, raw SCSS) do not apply while mooBuilder is the active theme. Set the colours, fonts and corners in the [global styles](/docs/global-styles) instead.

The editor works even when mooBuilder is not the active theme, so you can prepare designs before switching. It warns you that nothing is displayed on the site until you select the theme.

## Turn on the Home page

Moodle 5.3 turns off the site Home page on new installations, and the front page zone prints on that page. To show your front page design, turn on **Enable Home** in **Site administration > Appearance > Navigation**.

The editor warns you when the Home page is off, and also when the Dashboard is off (**Enable Dashboard**, same page) while you edit the dashboard zone. When **Force login** is on, visitors who are not logged in are sent to the login page and never see the front page design: the editor tells you this too.

## What the installation adds

- The editor, at **Site administration > Appearance > Themes > mooBuilder**, and a **mooBuilder** link in the primary navigation for the people who can use it.
- One database table, for the static pages.
- Two file areas of the theme: the images of the designs and the uploaded fonts.
- A scheduled task, **Delete the images that no mooBuilder design uses**, that runs daily and removes images no design or draft uses any more, once they are more than a day old.
- A set of web services that only the editor calls, all restricted to people with the `moodle/site:config` capability.

Next: [First steps](/docs/getting-started).
