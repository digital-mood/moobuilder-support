---
title: Quiz attempts block
description: The quiz attempts block of mooBuilder, the last attempts of the person looking, with the grade, date and state, in a table or as score cards.
---

# Quiz attempts

A quiz attempts block lists the last quiz attempts of the person looking, with the grade, the date and the state (open, passed, not passed, finished), and a link to continue or to review each one. It is a block of the personal area: it goes only in the dashboard and course zones. In the course zone it reads the course of the page, and in the dashboard all the courses of the person looking. It reads Moodle on every page and caches nothing, unless this page says otherwise, and it prints nothing to visitors without a session or to the guest user.

## Variants

### Table (the default)

A table with a row for each attempt.

![A quiz attempts block in the variant Table](/images/block-quizattempts-table.png)

### Score cards

A card for each attempt with its score.

![A quiz attempts block in the variant Score cards](/images/block-quizattempts-cards.png)

## Settings

The help at the top of the **Content** tab says: *Shows nothing to visitors without a session. Each person sees only their own attempts.*

| Setting | What it does |
|---|---|
| **Variant** | **Table** or **Score cards**. See [Variants](#variants). |
| **Label above the title** | A short label above the title. |
| **Title** | The heading of the block. Left empty, it is not shown. |
| **Introduction** | A short text under the title. |
| **Level of the title** | **Heading 2**, or **Heading 3** for a block that sits under another heading of the page. See [the shared heading](/blocks/variants#the-shared-heading). |
| **Text of the link next to the title** | The text of a link next to the title, to the quizzes of the course. The link shows only in the course zone. |
| **Number of items** | How many attempts to show: **3** to **10**. |

## Zones

The **Dashboard** and **Course** zones. **Add block** does not offer it in the **Front page**, **Login page**, **Header**, **Footer**, **Error page** or the **Maintenance page**.

## Notes

- A grade shows only where the review options of the quiz and the gradebook show it to the person, as the page of the quiz does.
- Attempts at quizzes they can no longer see are left out.
- In the preview of the editor it shows example values, never the data of the admin who is editing.
