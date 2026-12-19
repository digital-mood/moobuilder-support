---
title: Zones
description: Where each mooBuilder zone prints on a Moodle site, the front page, login page, dashboard, header, footer, course, error page and maintenance page.
---

# Zones

A zone is a place on the site where mooBuilder prints a design. Each zone has one design, with its own draft, and is published on its own.

**A zone without a design prints nothing, so that part of the site stays exactly as Boost draws it.** You can design one zone and leave the others alone.

| Zone | Where it prints |
|---|---|
| [Front page](#front-page) | The site Home page |
| [Login page](#login-page) | The left panel of the login page |
| [Dashboard](#dashboard) | The top of the Dashboard of every user |
| [Header](#header-and-footer) | A band under the navigation bar, on almost every page |
| [Footer](#header-and-footer) | The bottom of almost every page |
| [Course](#course) | The top of the main page of every course |
| [Error page](#error-page) | Error pages, above Moodle's message |
| [Maintenance page](#maintenance-page) | The page shown while the site is in maintenance mode |

Static pages also have a design each: see [Static pages](/static-pages).

## Front page

Prints on the site Home page. Moodle 5.3 turns that page off on new sites: turn on **Enable Home** in **Site administration > Appearance > Navigation**. The editor warns you while it is off.

If **Force login** is on, visitors who are not logged in are sent to the login page and never see the front page.

## Login page

Prints in the left panel of Moodle's split screen login, in place of Boost's welcome panel, on the login page and the other pages of the login flow. A [hero](/blocks/hero) stretches to fill the panel, so a design with a single hero and a background image covers it. Like Boost's panel, it is hidden on small screens.

![The login page with a hero on a background image in the left panel](/images/zone-login.png)

## Dashboard

Prints at the top of the Dashboard of every user, above their own blocks. It is not shown on the **My courses** page. The Dashboard has to be on (**Enable Dashboard**, in **Site administration > Appearance > Navigation**); the editor warns you when it is off.

A [courses](/blocks/courses) block set to **Courses of the person looking at the page** shows each user their own courses here.

## Header and footer

Print on every page that uses Boost's main page layout, which is almost all of them: the header as a band right under the navigation bar, the footer at the bottom of the page. Moodle's own navigation bar and its help button stay as they are. The login page, pop-up windows and embedded pages do not show them.

Both span the whole width of the window. While the header is on screen, open drawers (the course index, the blocks drawer) and their buttons sit below it, and go back up as it scrolls away. While the footer is on screen, the drawers end above it. Without JavaScript the drawers stay where Boost puts them.

## Course

One design for every course, printed at the top of the main page of each course, above the course content, which stays as Moodle draws it. It is not shown on the pages of activities or of a single section.

The course zone is the only one that takes the [course header](/blocks/courseheader) block, which shows the category, the name, the teachers and the progress of the course the visitor is in.

## Error page

Prints above Moodle's own error message, which stays as it is (the error, the more information link, the debugging information, the **Continue** button or the form to contact support). It shows on:

- the page Moodle prints for an error that comes before the page has started, and
- the page not found of Moodle's router (`/error`), also reached when the web server sends its 404 errors to Moodle.

An error that comes once a page has started printing shows no zone. On an error page, the front page and dashboard zones are left out. If anything fails while the zone itself is rendered, which may be the very cause of the error, it prints nothing.

The error page takes no block that reads data of the site: no courses, no course header, and none of the blocks of Moodle data or of the personal area. See [Which zones take which blocks](/blocks/#which-zones-take-which-blocks).

## Maintenance page

Prints on the page **This site is undergoing maintenance**, shown while maintenance mode is on (**Site administration > Server > Maintenance mode**), above the message you write there. The default name of the site and heading of that page are hidden, since the design replaces them.

That page must not touch the database, so the zone works differently:

- It is rendered once, when you publish its design, as a visitor without a session sees it. Blocks hidden from guests, or limited to roles or cohorts, are left out.
- Its texts are formatted, and their [translations](/translations) chosen, in the default language of the site, whoever publishes.
- It is stored as a file in the data folder of the site, and the maintenance page only reads that file. Without it, the page is Boost's.
- Like the error page, it takes no block that reads data of the site.

The maintenance mode turned on from the command line (`admin/cli/maintenance.php`) is not covered: Moodle serves that page before it loads any theme. The installation and upgrade screens do not show the zone either.

In the editor, the error and maintenance pages share the **System pages** link of the navigation, with a selector (**Error** and **Maintenance**) above the Structure tree.

## Drawers and the width of zones

On pages with a limited width (a course, the dashboard, the site Home page), Moodle 5.3 shows an open drawer as a card beside the content column, on wide screens. The zones then behave in two ways:

- The **header** and **footer** frame the page: they keep spanning the whole width with a drawer open.
- The **front page**, **dashboard**, **course** and **error** zones are content: with a drawer open, they take the width of the content column, and the drawer sits beside them. With the drawers closed, and on smaller screens, they span the whole width.

A page with a zone gives the zone the whole width and gives the side room back to the content column, so the content keeps its place. With a drawer open, it may sit a few pixels away from where Boost puts it.
