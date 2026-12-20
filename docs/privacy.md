---
title: Privacy
description: What personal data mooBuilder stores, and how it works with Moodle's privacy tools.
---

# Privacy

mooBuilder implements Moodle's Privacy API. It stores two pieces of personal data, both about the admins who use the editor. Two blocks send data elsewhere when you use them: the contact form and the map.

## What is stored about users

| Data | What it is | Who has it |
|---|---|---|
| User preference `theme_moobuilder_sidenav` | Whether the navigation of the mooBuilder editor stays expanded or collapsed. | Admins who expanded or collapsed it in the editor. |
| The [version history](/history) | The published versions of the designs, the menus, the navigation bar and the global styles, with who published each one and when. | Admins who published a zone, the design of a category, a static page, a menu, the navigation bar or the global styles. |

When Moodle exports the data of a user, the versions they published are included under **Published versions**: what each version is of (a zone, a static page, a menu, the navigation bar or the global styles), which zone or page, and when it was published. When the data of a user is deleted, their versions stay in the history without a user.

The preference is included when Moodle exports the data of a user (**Site administration > Users > Privacy and policies > Data requests**), described as "The navigation of the editor stays expanded." or "The navigation of the editor stays collapsed."

## What is not stored

- **Designs, drafts, global styles and saved blocks** are site configuration. They do not record who made or changed them; only the [history](/history) records who published each version.
- **Static pages** are stored in their own table, which records no user: not who created a page, nor who changed it.
- **Menus** and the **designs of the categories** are stored in tables of their own, which record no user either.
- **Visibility by role and cohort** is worked out each time a page is displayed, from the roles and cohorts Moodle already holds. mooBuilder keeps no copy of them.
- **Visitors** of the zones and static pages are not tracked by mooBuilder.
- **Messages of the [contact form](/blocks/contactform)** are sent by email and never stored: no table and no log. To limit how many messages are sent, the form keeps for an hour the times of the last messages under a one-way code made from the session, the IP address and the form, which cannot be turned back into any of them.

## Contact form

What a visitor writes in a [contact form block](/blocks/contactform) is sent by email to the address set in the block, from the no-reply address of the site, with the address of the visitor as the address to reply to:

| Data | What it is |
|---|---|
| Name | The name the visitor gives. |
| Email | The email address of the visitor, as the address to reply to. |
| Subject | The subject of the message, when the form asks for one. |
| Message | The message of the visitor. |

The block can ask the visitor to accept a privacy policy before sending: the policies of the site, or the address you give in the block.

When the site has set up reCAPTCHA (its two keys, in **Site administration > Login > Login settings**), a visitor without an account or the guest user passes it before sending, as in the forms of Moodle. The check then sends the IP address of the visitor and their answer to the check to Google. Logged in users never see it.

These locations are declared to Moodle's privacy registry (**Site administration > Users > Privacy and policies > Plugin privacy registry**).

## Network

mooBuilder makes no outbound connection. It has no licence check and sends nothing to digitalMood. Uploaded fonts and images are served from your own site. The only outside content a design loads is what you add to it yourself:

- a video from an external service, or links and embeds in HTML content;
- the [map block](/blocks/map), which the browser of each visitor loads from openstreetmap.org, sending it the IP address of the visitor and the address of your site without its path (see [Known limitations](/known-limitations#the-map-block-is-loaded-from-openstreetmap-org-by-the-browser-of-the-visitor));
- the reCAPTCHA of a [contact form](#contact-form), when the site has set it up.

The fonts of the editor, the icons and the logos of social networks ship with the theme and are served from your site.

## Images are public

Images uploaded to designs are served without login, because the pages that show them, such as the front page or the login page, can be seen by visitors who are not logged in. Do not upload images to a design that should not be public, even to a block whose visibility is limited.

Since 0.13.0 the address of a new image or uploaded font cannot be guessed: each file is stored under its name with a prefix of 16 characters worked out from its content and a secret of your site, such as `3f9a1c2e4b7d6a10-photo.jpg`. Knowing the name of the file, or having the file itself, is not enough to find it on your site. The secret is created the first time a file is stored, stays in the configuration of the theme and is never exported, neither by the export of designs nor by the admin presets of Moodle. Files uploaded before 0.13.0 keep their names. Anyone who has the address of an image can still open it, so this does not make an image private.
