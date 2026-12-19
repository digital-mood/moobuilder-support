---
title: Known limitations
description: Behaviour of mooBuilder that is known and accepted for now, what happens and what to do meanwhile.
---

# Known limitations

Behaviour that is known and accepted for now. Each entry says what happens and what to do meanwhile.

## The preview of a zone uses the published global styles

The preview of a zone, a static page or a system page in the editor is drawn with the CSS of the theme as it is
published. Draft [global styles](/global-styles) (brand colour, secondary colour, fonts, corners) do not reach it: they
show only in the preview of the global styles view, and in every zone once they are published.

To see a design with new global styles, publish the styles first, or check them in the preview of the global styles
view.

## The brand colour as text depends on the colour chosen

The label above the title of a [shared heading](/blocks/variants#the-shared-heading) and the mark of an open question
of the FAQ block take the brand colour. On a dark page they take a lighter shade of it, made to read on dark. On a
light page they keep the colour as it is: a light brand colour (a yellow, a light green) can fall below the 4.5:1
contrast of WCAG AA there. The global styles editor warns about it under the brand colour.

Meanwhile, choose a brand colour that the global styles editor does not warn about, or give the block a background
colour of its own, over which these texts take the colour of the text.

## Accessibility: choices in a list are one tab stop each

The block types of **Add block**, the design packs and the starter templates are offered as a list, but each choice is
a stop of the Tab key and the arrow keys do not move between them.

Meanwhile, Tab and Shift+Tab reach every choice, and Enter or Space chooses it.

## Accessibility: the search of roles and cohorts is not a combo box

In the [Visibility](/visibility) tab, the matches of the search of roles and cohorts are a list of buttons under the
field, not a combo box. A role or a cohort that is added or removed is announced.

Meanwhile, type to filter and use Tab to reach the match to add.

## Accessibility: the headings of the zones come before the h1 of Moodle

The headings of the header zone, and of a content zone (front page, dashboard, the zones of the pages of a course, categories, error), come before the main
heading that Moodle prints for the page. A static page has its own main heading, its title, and the course header block
takes the place of the heading of the course.

Meanwhile, keep the headings of the header zone short, and start a content zone with the heading that names the page.

## Accessibility: the search of languages is not a combo box

In the **Languages** group of the [Visibility](/visibility) tab, the search of languages works like the search of roles
and cohorts: the matches are a list of buttons under the field, and each language chosen is a chip with a remove button.

Meanwhile, type to filter and use Tab to reach the language to add.

## Hiding by device hides with CSS only

The **Desktop**, **Tablet** and **Phone** switches of the [Visibility](/visibility#devices) tab hide a part with the
styles of the page at those widths. The part is still in the HTML of the page, so search engines, screen readers in some
modes and anyone who reads the page source still get it.

Never use it to hide information. To keep a part away from some people, use the audience, the schedule or the
languages, which leave it out of the page.

## The language selector of the top bar does not fold

When the top bar of the editor runs short of room, **Discard draft** and **Back to Moodle** fold to icons, but the
**Language of the texts** selector keeps its width. In a narrow window, the bar breaks into two lines sooner on a site
with several languages.

Meanwhile, a window of 1280 pixels or more keeps the bar on one line.

## Accessibility: not tested with real screen readers yet

The editor and the zones are checked by automated tests and a review of names, roles, focus order and announcements,
not yet with VoiceOver, NVDA or JAWS. What each reader announces, especially for the lists above, the texts edited on the
preview, the **Structure** tree and the preview of a version of the history, needs a manual pass.

## The map block is loaded from openstreetmap.org by the browser of the visitor

The [map block](/blocks/map) shows the map of OpenStreetMap in an embedded frame. The server of your site never
contacts OpenStreetMap and needs no key: it only checks the latitude, longitude and zoom and builds the address of the
map from those numbers. The browser of each visitor then loads the map and its tiles from openstreetmap.org, which
receives the IP address of the visitor and the address of your site without its path. Nothing else of the page or of
the user is sent. The map loads only when it comes near the screen. The tiles are served under the usage policy of
the OpenStreetMap Foundation, which is meant for moderate traffic.

There is no search of addresses: you copy the latitude and longitude of the place by hand, for example from the
**Share** panel of openstreetmap.org.

Meanwhile, a site whose privacy policy does not allow a third party to see its visitors should not use the map block,
or should name OpenStreetMap in its privacy policy (see [Privacy](/privacy)).

## The table block has no badges inside its cells

The content of the [table block](/blocks/table) is written with the text editor of Moodle: the block draws the table
(its stripes or its borders, its header row and its sideways scroll on a phone), but what goes inside a cell is text,
links and the formatting of the editor. Coloured status badges (Open, Full, Starts 3 Mar) are not a choice of the
block.

Meanwhile, an admin who wants them can write them in the HTML of the cell with the classes of Bootstrap, such as
`badge text-bg-success`.

## The footer of the login page starts below the first screen

The pages of the login flow print the [footer zone](/zones#login-page) under Moodle's split screen login. The split screen of Moodle fills the height of the window, so on a computer the footer starts just below the first screen, and visitors scroll to reach it. The design of mooBuilder showed it under a shorter login, on the same screen: the product keeps the layout of Moodle's login as it is, and never changes its forms.

Meanwhile, keep what a visitor needs before logging in (a help text, a link to the sign up page) in the login zone, beside the form, and use the footer for the links that every page has.

## The activity zone leaves out the pages that mooBuilder does not list

The [activity zone](/zones#activity-pages) prints only on the pages of an activity that mooBuilder knows a student sees: the main page of each activity, a discussion of a forum, an entry of a glossary and the form of a feedback. Any other page a module or plugin adds shows no zone, so that the zone never appears where a student works against the clock or a teacher manages the activity.

Meanwhile, put what an activity needs on every page in the activity itself, for example in its description.

## The course catalogue shows no counts next to its filters and no price

The filters of the [course catalogue](/blocks/catalogue) list the categories, tags and values of the custom fields without the number of courses of each one, and the courses show no price.

Meanwhile, the [course details](/blocks/coursedetails) block of the enrol page shows the price of each course.

## The upcoming deadlines of a teacher with many courses take longer to read

The [upcoming deadlines block](/blocks/deadlines) asks Moodle for its deadlines the same way as the Timeline block of
Moodle, so it keeps the permissions and the rules of Moodle. Moodle reads the events of every course of the user and
drops the ones that ask nothing of them, so the cost grows with the courses and activities of the user, not with the
number of deadlines shown.

Measured with warm caches, for a user with 50 courses and 100 assignments due in the next days (reads of the
database):

| Case | Student | Teacher |
|---|---|---|
| The block, 5 deadlines (the default) | 99 | 781 |
| The block, 20 deadlines (the maximum) | 329 | 722 |
| The Timeline block of Moodle, 20 events | 282 | 718 |

A teacher costs the most, since the assignments they grade are events Moodle reads and then drops for them. This goes
down only if Moodle makes that reading cheaper.

## The information tone of the notice follows Bootstrap

The tones Information, Success, Warning and Danger of the [notice block](/blocks/notice) take the colours of
Bootstrap, which follow the colour mode of Moodle, so that a notice looks like the alerts of Moodle around it. The
information blue is not the blue of the mooBuilder design. The tone Brand, the default of the callout, takes the brand
colour of the global styles.
