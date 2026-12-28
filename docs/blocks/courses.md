---
title: Courses block
description: The courses block of mooBuilder, cards of the courses of the site, of a category, of the visitor, or chosen by hand.
---

# Courses

A courses block shows cards of courses: the image, the name and the category of each one, linking to the course.

![A courses block with a title and six course cards on two rows](/images/block-courses.webp)

## Settings

| Setting | What it does |
|---|---|
| **Title** | A heading above the cards. Left empty, it is not shown. |
| **Category** | **All categories**, **Courses of the person looking at the page**, or one category. A category includes its subcategories. |
| **Order** | **Newest first**, or **Same order as the course list** of the site. |
| **Number of courses** | 3, 4, 6, 8 or 12. |
| **Specific courses** | Courses you choose by hand. Type in **Search for a course to add** to find them by name or id. |

With **Specific courses** empty, the block shows the courses of the category, in the order and number you set. With courses there, it shows exactly those, up to twelve, in the order you list them, and the editor hides **Category**, **Order** and **Number of courses**. They keep their values for when you remove the chosen courses.

## Zones

Every zone except the error, maintenance and quiz pages, and every static page.

## Notes

- While the site forces the login, visitors without a session do not see the block, since Moodle would send them to the login page for the same courses. This matters in the login zone.
- The courses are read each time the page is displayed, with Moodle's own rules: each visitor only sees the courses they are allowed to see. A course you chose by hand that a visitor cannot see is left out for that visitor.
- **Courses of the person looking at the page** shows the courses the visitor is enrolled in. Guests and visitors who are not logged in see none.
- The image of a card is the course image. A course without one gets the pattern Moodle generates for it.
- When there are no courses to show, the block takes no room on the page.
