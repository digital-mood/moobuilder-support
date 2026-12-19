---
title: Privacy
description: What personal data mooBuilder stores, and how it works with Moodle's privacy tools.
---

# Privacy

mooBuilder implements Moodle's Privacy API. It stores two pieces of personal data, both about the admins who use the editor.

## What is stored about users

| Data | What it is | Who has it |
|---|---|---|
| User preference `theme_moobuilder_sidenav` | Whether the navigation of the mooBuilder editor stays expanded or collapsed. | Admins who expanded or collapsed it in the editor. |
| The [version history](/history) | The published versions of the designs and of the global styles, with who published each one and when. | Admins who published a zone, a static page or the global styles. |

When Moodle exports the data of a user, the versions they published are included under **Published versions**: what each version is of (a zone, a static page or the global styles), which zone or page, and when it was published. When the data of a user is deleted, their versions stay in the history without a user.

The preference is included when Moodle exports the data of a user (**Site administration > Users > Privacy and policies > Data requests**), described as "The navigation of the editor stays expanded." or "The navigation of the editor stays collapsed."

## What is not stored

- **Designs, drafts, global styles and saved blocks** are site configuration. They do not record who made or changed them; only the [history](/history) records who published each version.
- **Static pages** are stored in their own table, which records no user: not who created a page, nor who changed it.
- **Visibility by role and cohort** is worked out each time a page is displayed, from the roles and cohorts Moodle already holds. mooBuilder keeps no copy of them.
- **Visitors** of the zones and static pages are not tracked by mooBuilder.

## Network

mooBuilder makes no outbound connection. It has no licence check and sends nothing to digitalMood. Uploaded fonts and images are served from your own site. The only outside content a design loads is what you add to it yourself, such as a video from an external service, or links and embeds in HTML content.

## Images are public

Images uploaded to designs are served without login, because the pages that show them, such as the front page or the login page, can be seen by visitors who are not logged in. Do not upload images to a design that should not be public, even to a block whose visibility is limited.
