---
title: Privacy
description: What personal data mooBuilder stores, and how it works with Moodle's privacy tools.
---

# Privacy

mooBuilder implements Moodle's Privacy API. It stores one piece of personal data.

## What is stored about users

| Data | What it is | Who has it |
|---|---|---|
| User preference `theme_moobuilder_sidenav` | Whether the navigation of the mooBuilder editor stays expanded or collapsed. | Admins who expanded or collapsed it in the editor. |

The preference is included when Moodle exports the data of a user (**Site administration > Users > Privacy and policies > Data requests**), described as "The navigation of the editor stays expanded." or "The navigation of the editor stays collapsed."

## What is not stored

- **Designs, global styles and saved blocks** are site configuration. They do not record who made or changed them.
- **Static pages** are stored in their own table, which records no user: not who created a page, nor who changed it.
- **Visibility by role and cohort** is worked out each time a page is displayed, from the roles and cohorts Moodle already holds. mooBuilder keeps no copy of them.
- **Visitors** of the zones and static pages are not tracked by mooBuilder.

## Network

mooBuilder makes no outbound connection. It has no licence check and sends nothing to digitalMood. Uploaded fonts and images are served from your own site. The only outside content a design loads is what you add to it yourself, such as a video from an external service, or links and embeds in HTML content.

## Images are public

Images uploaded to designs are served without login, because the pages that show them, such as the front page or the login page, can be seen by visitors who are not logged in. Do not upload images to a design that should not be public, even to a block whose visibility is limited.
