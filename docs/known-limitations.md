---
title: Known limitations
description: Behaviour of mooBuilder that is known and accepted for now, what happens and what to do meanwhile.
---

# Known limitations

Behaviour that is known and accepted for now. Each entry says what happens and what to do meanwhile.

## The brand colour as text depends on the colour chosen

The label above the title of a [shared heading](/blocks/variants#the-shared-heading) and the mark of an open question
of the FAQ block take the brand colour. On a dark page they take a lighter shade of it, made to read on dark. On a
light page they keep the colour as it is: a light brand colour (a yellow, a light green) can fall below the 4.5:1
contrast of WCAG AA there. The global styles editor warns about it under the brand colour.

Meanwhile, choose a brand colour that the global styles editor does not warn about, or give the block a background
colour of its own, over which these texts take the colour of the text.

## Accessibility: the headings of the zones come before the h1 of Moodle

The headings of the header zone, and of a content zone (front page, dashboard, the zones of the pages of a course, categories, error), come before the main
heading that Moodle prints for the page. A static page has its own main heading, its title, and the course header block
takes the place of the heading of the course.

Meanwhile, keep the headings of the header zone short, and start a content zone with the heading that names the page.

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
not yet with VoiceOver, NVDA or JAWS. What each reader announces, especially for the lists of choices and the searches of the editor, the texts edited on the
preview, the **Structure** tree, the preview of a version of the history, the navigation bar, its mega menus and the phone drawer, needs a manual pass.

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

## The navigation bar folds whole when its pieces do not fit

When the pieces of a row need more room than the screen gives them, the whole [navigation bar](/navbar#when-the-pieces-do-not-fit)
folds into its menu button, as on a phone. It does not move only the pieces that do not fit. Without JavaScript the
site estimates the width of the pieces, on the wide side, so the bar can fold where they would just fit.

Meanwhile, keep the main row short and check the site at 1280 pixels wide.

## The navigation drawer does not close with Escape

The drawer that the menu button of the navigation bar opens is the one of Boost. It closes with its Close button, but
not with Escape, and the Tab key can leave it for the page behind it while it is open. It is the same with the bar of
Boost.

## The Tab key skips the primary navigation on some pages

The primary navigation of Moodle 5.3 lets the Tab key in through its current link. On a page where none of its links is
current, such as the page of a course, the Tab key skips it, also with the bar of Boost. Its links stay in the
navigation drawer of a phone, on the dashboard and on the home page.

## Some content of Moodle is hidden in the page, not left out of it

On a page that [shows only its design](/zones#the-content-of-moodle-under-a-design), the dashboard does not build its
blocks at all. The site home page and the page of a category write their content themselves, so mooBuilder hides it: it
does not show, and the keyboard and screen readers do not reach it, but it is still in the HTML of the page. It is never
anything the person may not see.

## A change kept in the browser stays a day, in that browser only

When a change [cannot be saved](/publishing#when-a-change-cannot-be-saved) because the session ended or a permission
went away, it is kept in the storage of the browser until that person opens the same editor there, for a day at most.
Another browser does not have it, and anyone who uses the same browser profile could read it meanwhile.

## Copying and pasting blocks works inside one tab

A block copied with Ctrl+C can be pasted in any zone opened in the same browser tab, not in another tab or browser. To
reuse a block elsewhere, [save it](/saved-blocks).

## Without a layer, the text over a background image is not checked

With the layer **None**, the text keeps the colours of the page over an image that can be anything, so its contrast
cannot be checked. The editor says so under the field.

Meanwhile, choose a [layer](/design-options#background-image), or an image that is calm where the text is.

## Languages written from right to left

In Arabic or Hebrew, the [tabs block](/blocks/tabs) in its vertical variant keeps its list of tabs on the left, and the
blocks that lay out a grid, the timeline of the [steps](/blocks/steps) and the
[frequently asked questions](/blocks/faq) can show one column where more would fit.

## The progress of a quiz changes when a page is saved

With the design of the [quizzes](/moodle-pages#quizzes) on, the number of questions answered comes from what Moodle has
saved. It changes when the page of the quiz changes or is saved, not while someone writes.

## A file named by a design that cannot be read keeps its old name

The update to 1.0.0 renames the images and fonts uploaded before 0.13.0. A file named by a stored design that mooBuilder
cannot read keeps its old name too, next to the new copy, so that nothing that shows it breaks.

## Captions in the grid of the gallery

In the variant **Grid** of the [gallery](/blocks/gallery), the images of the next row can cover part of the captions of
the row above.

Meanwhile, use the variant **Featured**, which shows the captions over the images, or leave the captions of the grid
empty.
