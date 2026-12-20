---
title: Zones
description: Where each mooBuilder zone prints on a Moodle site, from the front page, login and sign up pages to the pages of a course, the categories, the quiz page, the error page and the maintenance page.
---

# Zones

A zone is a place on the site where mooBuilder prints a design. Each zone has one design, with its own draft, and is published on its own.

**A zone without a design prints nothing, so that part of the site stays exactly as Boost draws it.** You can design one zone and leave the others alone.

| Zone | Where it prints |
|---|---|
| [Front page](#front-page) | The site Home page |
| [Login page](#login-page) | The left panel of the login page and the other pages of the login flow |
| [Sign up page](#sign-up-page) | The left panel of the sign up page |
| [Dashboard](#dashboard) | The top of the Dashboard of every user |
| [Header](#header-and-footer) | A band under the navigation bar, on almost every page |
| [Footer](#header-and-footer) | The bottom of almost every page, the pages of the login flow included |
| [Course page](#course-page) | The top of the main page of every course |
| [Enrol page](#enrol-page) | Above the enrolment options of a course |
| [Activity pages](#activity-pages) | Above the content of the pages of an activity that a student sees |
| [Reports](#reports) | Above every page with the report layout |
| [Categories](#categories) | Above the list of courses of a category |
| [Quiz page](#quiz-page) | Above the question, on the quiz pages of the secure layout |
| [Error page](#error-page) | Error pages, above Moodle's message |
| [Maintenance page](#maintenance-page) | The page shown while the site is in maintenance mode |

Static pages also have a design each: see [Static pages](/static-pages).

In the editor, some zones share one link of the navigation, with a selector above the Structure tree that says where each one prints: **Login and sign up** (login page and sign up page), **Course pages** (course page, enrol page, activity pages and reports) and **System pages** (error page, maintenance page and quiz page). See [The editor](/editor#navigation).

## Front page

Prints on the site Home page. Moodle 5.3 turns that page off on new sites: turn on **Enable Home** in **Site administration > Appearance > Navigation**. The editor warns you while it is off.

If **Force login** is on, visitors who are not logged in are sent to the login page and never see the front page.

## Login page

Prints in the left panel of Moodle's split screen login, in place of Boost's welcome panel, on the login page and the other pages of the login flow (forgotten password, the second factor of the login and so on). Moodle's forms are never changed. A [hero](/blocks/hero) stretches to fill the panel, so a design with a single hero and a background image covers it. Like Boost's panel, it is hidden on small screens.

The [footer zone](#header-and-footer) prints under the split screen of every page of the login flow, with or without a login design. Without a login design, those pages keep Boost's welcome panel above the footer.

![The login page with the login zone in the left panel and the footer zone under the split screen](/images/zone-login-footer.png)

A user halfway through the login (with a second factor to pass, a password to change or a profile to complete) sees those pages as Boost prints them, without zones.

## Sign up page

Prints in the left panel of the sign up page (`login/signup.php`), in place of the login zone. That page exists only while self registration is on (**Site administration > Plugins > Authentication > Manage authentication > Self registration**, such as **Email-based self-registration**).

While the sign up zone has no design, the sign up page shows the design of the login zone. A sign up design that prints nothing still replaces the login design there.

![The sign up page with the sign up zone in the left panel beside the New account form](/images/zone-signup.png)

A [contact form](/blocks/contactform) of the login zone does not show on the sign up page.

## Dashboard

Prints at the top of the Dashboard of every user, above their own blocks. It is not shown on the **My courses** page. The Dashboard has to be on (**Enable Dashboard**, in **Site administration > Appearance > Navigation**); the editor warns you when it is off.

A [courses](/blocks/courses) block set to **Courses of the person looking at the page** shows each user their own courses here.

## Header and footer

Print on every page that uses Boost's main page layout, which is almost all of them: the header as a band right under the navigation bar, the footer at the bottom of the page. The navigation bar itself is not a zone: it is Moodle's, or the one you build in [Navigation bar](/navbar). Pop-up windows and embedded pages do not show them.

The pages of the login flow show the footer zone, under the split screen, and never the header zone: Boost's login has no navigation bar.

Both span the whole width of the window. While the header is on screen, open drawers (the course index, the blocks drawer) and their buttons sit below it, and go back up as it scrolls away. While the footer is on screen, the drawers end above it. Without JavaScript the drawers stay where Boost puts them.

The [menu block](/blocks/menu) goes only in these two zones: in the header it shows a navigation that can open mega menus, in the footer groups of links. For the main navigation in the bar at the very top, use the **Menu** piece of the [navigation bar](/navbar). See [Menus](/menus).

## Course page

One design for every course, printed at the top of the main page of each course, above the course content, which stays as Moodle draws it. It is not shown on the pages of activities or of a single section.

The [course header](/blocks/courseheader) and [course details](/blocks/coursedetails) blocks go only in the course page and enrol page zones: they read the course the visitor is in.

## Enrol page

Prints on the enrolment page of a course (`enrol/index.php`, **Enrolment options**), above the enrolment methods, which Moodle prints as always: the form of the self enrolment, the button of a payment and so on. It is what someone who is not enrolled yet sees of a course, so it is the place for the [course details](/blocks/coursedetails) block: the summary, the duration, the teachers and the price.

![The enrol page with a course details block With image beside a Compact one with the price, above the enrolment options of Moodle](/images/zone-enrol.png)

A [course header](/blocks/courseheader) block here takes the place of the heading of the page, as on the main page of the course.

## Activity pages

One design for every activity, printed above the content of the pages of an activity that a student sees, with Moodle's `incourse` layout:

- the main page of each activity (the page of a resource, a forum, the front page of a quiz...),
- a discussion of a forum, an entry of a glossary and the form of a feedback.

![The page of a page resource with a notice of the activity zone above its content](/images/zone-activity.png)

::: info Never during work against the clock, never on teacher pages
The activity zone never prints where a student works against the clock or must not be distracted: the attempt of a quiz, its summary and its review, the review of one question, the page that starts a timed attempt or asks for its password, every page of a lesson (a lesson goes straight into its pages, which can have a time limit, so its front page cannot be told apart from an attempt) and the submission page of an assignment.

It never prints on the pages where a teacher edits or manages an activity either: its settings, the editing of a quiz, its grades, results and overrides, the grading of an assignment, the subscribers of a forum. A page that a module or plugin adds is left out too, until mooBuilder lists it.
:::

## Reports

Prints above every page with Moodle's `report` layout: the gradebook, the logs, the completion reports and the reports of plugins, of a course or of the site.

![The grader report of a course with a notice of the report zone above it](/images/zone-report.png)

## Categories

Prints above the list of courses of a category (`course/index.php`), and nowhere else. It has a **general design**, and each category can have a **design of its own**:

- The page of a category shows its own design, or else the design of its nearest parent that has one, or else the general design.
- The top of the list of categories (`course/index.php` without a category) always shows the general design.
- A category the visitor may not see shows nothing.

![The page of the Business category with the general design: a category header Banner and a course catalogue](/images/zone-category.png)

The [category header](/blocks/categoryheader) block goes only in this zone. It shows the category of the page (its name, description, image and figures), so one general design takes the texts of every category it is shown on. A [course catalogue](/blocks/catalogue) set to **The category of the page** lists the courses of that category.

![The page of the Science category with a design of its own: a category header Split](/images/zone-category-own.png)

In the editor, the **Category** selector above the Structure tree chooses which design you edit: the general design first, then every category, each marked **Own design**, **Uses** and the name of the parent whose design it shows, or **Uses the general design**. See [The editor](/editor#categories).

Deleting a category deletes its design and its history. The designs of the categories travel with an [export](/import-export#categories).

## Quiz page

Prints above the question on the pages of a quiz that use the secure layout of Moodle, that is a quiz with a browser security rule, such as **Full screen pop-up with some JavaScript security** or Safe Exam Browser.

![A quiz attempt in the secure layout with a notice of the quiz page zone above the question](/images/zone-quiz-page.png)

::: warning A zone made so that nobody leaves the attempt
- It takes only the **Text**, **Image**, **Notice banner** and **Divider** blocks, and never a block that reads data of the site.
- A notice here has no button, no link and no close button.
- No block here has a link: the links in a text keep their words without the link. They are removed when the design is saved, imported and displayed, and the links that the filters of Moodle add while the page is displayed (an address or the name of an activity turned into a link) are taken out too.
:::

It prints only for a user who has completed the login: never on the other pages of that layout (the acceptance of the site policies and the second factor of the login, which stay exactly as in Boost), never to a visitor without a session or the guest user, and never while the user still has site policies to accept, a second factor to pass, a password to change or a profile to complete. Wherever it prints nothing, the page is Boost's own secure layout.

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

## A zone never breaks the page

A design that cannot be read, or anything that fails while a zone is rendered, prints nothing in that zone, and the page under it is Moodle's.

## Drawers and the width of zones

On pages with a limited width (a course, the dashboard, the site Home page), Moodle 5.3 shows an open drawer as a card beside the content column, on wide screens. The zones then behave in two ways:

- The **header** and **footer** frame the page: they keep spanning the whole width with a drawer open.
- The **front page**, **dashboard**, **course page**, **enrol page**, **activity pages**, **reports**, **categories** and **error page** zones are content: with a drawer open, they take the width of the content column, and the drawer sits beside them. With the drawers closed, and on smaller screens, they span the whole width. They are part of the main region of the page, so **Skip to main content** lands on them.

A page with a zone gives the zone the whole width and gives the side room back to the content column, so the content keeps its place. With a drawer open, it may sit a few pixels away from where Boost puts it.
