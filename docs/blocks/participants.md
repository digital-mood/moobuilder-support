---
title: Participants block
description: The participants block of mooBuilder, how many people a course has, its teachers and newest participants, as a summary or a list.
---

# Participants

A participants block shows who takes part in a course. It is a block of the personal area: it goes only in the dashboard and course zones. In the course zone it reads the course of the page, and in the dashboard all the courses of the person looking. It reads Moodle on every page and caches nothing, unless this page says otherwise, and it prints nothing to visitors without a session or to the guest user.

## Variants

### Summary (the default)

How many people the course has, the pictures of the last ones who came in, its teachers and a count per role.

![A participants block in the variant Summary](/images/block-participants-summary.png)

### List

The last people who came in, with their role and last access.

![A participants block in the variant List](/images/block-participants-list.png)

## Settings

The help at the top of the **Content** tab says: *Shows only to the people who can see the participants of the course in Moodle, and to anyone else nothing. In the dashboard it counts the courses where they can.*

| Setting | What it does |
|---|---|
| **Variant** | **Summary** or **List**. See [Variants](#variants). |
| **Label above the title** | A short label above the title. |
| **Title** | The heading of the block. Left empty, it is not shown. |
| **Introduction** | A short text under the title. |
| **Level of the title** | **Heading 2**, or **Heading 3** for a block that sits under another heading of the page. See [the shared heading](/blocks/variants#the-shared-heading). |
| **Text of the link next to the title** | The text of a link next to the title, to the participants page of the course. The link shows only in the course zone. |
| **Number of items** | How many participants to show: **3** to **10**. Only in **List**. |

## Zones

The **Dashboard** and **Course** zones. **Add block** does not offer it in the **Front page**, **Login page**, **Header**, **Footer**, **Error page** or the **Maintenance page**.

## Notes

- It shows only to people who can see the participants page of the course (`moodle/course:viewparticipants`, which students have on a new site), with the groups and the hidden user fields of the site as that page has them.
- Pictures are drawn as Moodle draws them: the photo of the person when they have one, following the settings of the site, otherwise their initials.
- In the dashboard it counts the courses where the person can see the participants.
- In the preview of the editor it shows example values, never the data of the admin who is editing.
