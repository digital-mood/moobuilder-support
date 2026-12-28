---
title: Blocks
description: The block types of mooBuilder by family, what each one shows, its variants, and which zones take it.
---

# Blocks

A design is laid out in [sections, rows and columns](/layout), and each column holds blocks. mooBuilder has 56 block types you can add, plus the legacy [columns](/blocks/columns) block. Each one has its own settings in the **Content** tab, and they all share the [design options](/design-options) and the [visibility](/visibility) settings. Most of them come in two or more [variants](/blocks/variants).

## Basic

| Block | What it shows |
|---|---|
| [Hero](/blocks/hero) | A large title, a subtitle and up to two buttons |
| [Text](/blocks/text) | Free HTML content |
| [Image](/blocks/image) | One image with its shape, its alternative text and a caption |
| [Button](/blocks/button) | A single call to action |
| [Cards](/blocks/cards) | Up to six cards with an image or an icon, a title, a short text and a link |
| [Video](/blocks/video) | A video played by the media players of the site |
| [Frequently asked questions](/blocks/faq) | Up to ten questions that open their answer |
| [Testimonials](/blocks/testimonials) | Up to six quotes, each with a name, a role and a photo |
| [Stats](/blocks/stats) | Up to six figures, each with a label |
| [Divider](/blocks/divider) | A line, a short bar or a blank space |
| [Columns](/blocks/columns) | Up to four columns of HTML content. Kept for designs made before 0.10.0, no longer offered |

## Header and footer

Small blocks made to be combined in the columns of a row of the header and footer zones. They go in any other zone too.

| Block | What it shows |
|---|---|
| [Links](/blocks/links) | Up to twelve links, in a column under a title or on one line |
| [Contact details](/blocks/contact) | Up to eight lines such as an address, an email address and a phone number, each with an icon |
| [Legal links](/blocks/legal) | Up to six links such as the privacy policy, optionally below a legal text |
| [Copyright](/blocks/copyright) | A line with the current year and the name of the site, optionally with Back to top |
| [Logo](/blocks/logo) | The logo of the site with its name, as a link to the home page |
| [Language selector](/blocks/langselector) | The installed languages, in a menu or as codes |
| [Menu](/blocks/menu) | A menu of **Design > Menus**: a navigation with mega menus in the header, groups of links in the footer. Header and footer only |

## Marketing

| Block | What it shows |
|---|---|
| [Pricing table](/blocks/pricing) | Up to four plans, as cards or as a comparison table |
| [Steps](/blocks/steps) | Up to eight numbered steps, in a row, down a timeline or under bars |
| [Logos and partners](/blocks/logos) | Up to twelve logos, each with an optional link |
| [Team](/blocks/team) | Up to twelve people with a photo, a name, a role and links |
| [Gallery](/blocks/gallery) | Up to twelve images that open in a viewer |
| [Slider](/blocks/slider) | Up to eight slides, one at a time or as a carousel of cards |
| [Tabs](/blocks/tabs) | Up to six tabs, each opening a panel |
| [Countdown](/blocks/countdown) | The time left until a date |
| [Notice banner](/blocks/notice) | A short message in the colours of a tone, that visitors can dismiss |

## Content

The items of these blocks are written in the block: they read nothing from Moodle.

| Block | What it shows |
|---|---|
| [News](/blocks/news) | Up to twelve news items |
| [Events](/blocks/events) | Up to twelve events with their dates and a button |
| [Blog](/blocks/blog) | Up to nine posts with their author |
| [Map](/blocks/map) | A place on a map of OpenStreetMap, with its address and hours |
| [Social links](/blocks/social) | Up to twelve links to social networks |
| [Table](/blocks/table) | A table written with TinyMCE, with statuses shown as badges |
| [Quote](/blocks/quote) | One quotation with who said it |
| [Icon list](/blocks/iconlist) | Up to twelve items, each an icon with a title and a text |

## Moodle data

These blocks read live data of Moodle each time the page is displayed, with the permissions of the person looking, so what one person sees never reaches another. mooBuilder caches nothing they show. In the preview of the editor, the blocks of personal data show example values, never the data of the admin who is editing.

| Block | What it shows |
|---|---|
| [Courses](/blocks/courses) | Cards of courses of the site, a category, the visitor's own courses, or courses you choose |
| [Course header](/blocks/courseheader) | The category, name, teachers, activities and progress of the current course |
| [Course details](/blocks/coursedetails) | The summary, duration, start date, custom fields, teachers and price of the current course |
| [Course progress](/blocks/courseprogress) | The progress of the person looking in the current course and the activity to continue with. Course page only |
| [Course cards](/blocks/coursecards) | Up to four cards about the current course: progress, next activity, deadline, group, forum or a text. Course page only |
| [Category header](/blocks/categoryheader) | The name, description, image and figures of the category of the page |
| [Course categories](/blocks/coursecategories) | The subcategories of a category with their number of courses |
| [My courses](/blocks/mycourses) | The courses the person looking is enrolled in, with their progress |
| [Progress](/blocks/progress) | The progress of the person looking in their courses |
| [Upcoming deadlines](/blocks/deadlines) | The activities the person looking has to do in the next days |
| [Recently accessed](/blocks/recentcourses) | The courses or activities the person looking opened last |
| [Badges](/blocks/badges) | The badges the person looking has earned |
| [Calendar](/blocks/calendar) | The events of the calendar of Moodle in the current month or week |
| [Course catalogue](/blocks/catalogue) | The full list of courses with a search, filters, an order, pages and the grid and list views |
| [Course search](/blocks/coursesearch) | A search box for the courses of the site, with filters and results |

## Personal area

These blocks show data of the person looking, or of the course being shown, and go only in the dashboard and course page zones. They print nothing to visitors without a session or to the guest user, and follow the permissions of Moodle:

| Block | What it shows | Who sees it |
|---|---|---|
| [Course analytics](/blocks/courseanalytics) | Active learners, activities completed, average grade and completion | People who can see the reports of the course: logs, grades of everyone, or completion |
| [Quiz attempts](/blocks/quizattempts) | The last quiz attempts of the person looking | Each person, their own attempts |
| [Participants](/blocks/participants) | How many people a course has, its teachers and newest participants | People who can see the participants of the course |
| [Recent forum posts](/blocks/forumposts) | The discussions with the latest posts | Each person, what the forums let them read |
| [To do](/blocks/todo) | The activities with completion the person looking has not finished | Each person, their own activities |
| [Grades](/blocks/grades) | The course totals of the person looking | Each person, their own totals, as the gradebook shows them |

## Forms

| Block | What it shows |
|---|---|
| [Contact form](/blocks/contactform) | A form that sends a message by email to an address set in the block |

## Which zones take which blocks

Most blocks go anywhere. These rules limit them:

- The **Quiz page** takes only the **Text**, **Image**, **Notice banner** and **Divider** blocks, without links or buttons, so that nobody leaves a quiz attempt from the zone. See [Quiz page](/zones#quiz-page).
- The **Error page** and the **Maintenance page** print while the site may be in a limited state, so they take no block that reads data of the site when it is displayed: none of the Moodle data and personal area blocks, and no contact form.
- The **Course header** and the **Course details** go only in the **Course page** and **Enrol page** zones.
- The **Course progress** and the **Course cards** go only in the **Course page** zone.
- The **Category header** goes only in the **Categories** zone.
- The **Menu** goes only in the **Header** and **Footer** zones.
- The personal area blocks go only in the **Dashboard** and **Course page** zones.
- The **Contact form** goes in the **Front page**, **Login page**, **Dashboard**, **Footer** and **Course page** zones and in static pages.
- The **Language selector** and the **Countdown** go everywhere but the **Maintenance page**, which is stored already rendered, and the **Quiz page**.

| Blocks | Front page, login, sign up, dashboard, header, footer | Course page, enrol page, activity pages, reports, categories | Error page | Maintenance page | Quiz page | Static pages |
|---|---|---|---|---|---|---|
| Text, image, notice banner and divider | Yes | Yes | Yes | Yes | Yes | Yes |
| Other basic, header and footer, marketing and content blocks | Yes | Yes | Yes | Yes, but no language selector or countdown | No | Yes |
| Moodle data blocks, catalogue and course search included | Yes | Yes | No | No | No | Yes |
| Course header and course details | No | Course page and enrol page only | No | No | No | No |
| Course progress and course cards | No | Course page only | No | No | No | No |
| Category header | No | Categories only | No | No | No | No |
| Menu | Header and footer only | No | No | No | No | No |
| Personal area blocks | Dashboard only | Course page only | No | No | No | No |
| Contact form | Front page, login, dashboard and footer | Course page only | No | No | No | Yes |

**Add a block** only offers the types the zone takes, and the **Saved blocks** tab only the saved blocks it takes. A design with a block its zone does not take is refused, also on [import](/import-export).

## Blocks with nothing to show

On the site, a block with nothing to show to the person looking takes no room on the page, like a block hidden by its [visibility](/visibility): a courses block for a user with no courses, a personal area block for someone without the capability, a language selector on a site with one language. In a row of several columns its column keeps its place, empty, so that the other columns keep their width, unless the row says that empty columns [give their room](/layout#row). A row or a section with nothing left to show is left out. The preview of the editor always shows every block, with a note or example values where the site would show nothing.

While the site forces the login, the blocks that show content of the site (**Courses**, **Course details**, **Course categories**, **Calendar**, **Course search**, **Course catalogue** and **Category header**) are left out for visitors without a session, as Moodle would send them to the login page for the same content. This matters on the pages of the login flow (the login or sign up zone and the footer zone), the only ones such a visitor sees.

## Grids that follow the block

The columns, courses, cards, testimonials, stats, news, events, blog, social links, icon list, quiz attempts (cards), recent forum posts (cards) and grades (cards) blocks lay their items on a grid that follows the width of the block, not of the window. Each column is at least 220 pixels wide (160 for stats), and the grid takes as many columns as fit, up to what the block asks for. When the items do not fit one row, the last row keeps what is left. When that last row would be half empty or more, the items are shared out in rows of the same length instead, if that adds at most one row: four items where three fit go in two rows of two, six where four fit in two rows of three. A grid never drops to one column while two fit.

## Texts and languages

Texts are formatted by Moodle when a page is displayed, never when the design is saved. HTML content goes through the text filters enabled on your site, such as the multi-language content filter. Short texts (titles, labels, names) are formatted like other names in Moodle, so filters apply to them only when **Filter all strings** is on in the filter settings of the site. The texts of every block can also be [translated](/translations) field by field.
