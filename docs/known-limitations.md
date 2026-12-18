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

## Accessibility: choices in a list are one tab stop each

The block types of **Add block**, the design packs and the starter templates are offered as a list, but each choice is
a stop of the Tab key and the arrow keys do not move between them.

Meanwhile, Tab and Shift+Tab reach every choice, and Enter or Space chooses it.

## Accessibility: the search of roles and cohorts is not a combo box

In the [Visibility](/visibility) tab, the matches of the search of roles and cohorts are a list of buttons under the
field, not a combo box. A role or a cohort that is added or removed is announced.

Meanwhile, type to filter and use Tab to reach the match to add.

## Accessibility: the headings of the zones come before the h1 of Moodle

The headings of the header zone, and of a content zone (front page, dashboard, course, error), come before the main
heading that Moodle prints for the page. A static page has its own main heading, its title, and the course header block
takes the place of the heading of the course.

Meanwhile, keep the headings of the header zone short, and start a content zone with the heading that names the page.

## Accessibility: not tested with real screen readers yet

The editor and the zones are checked by automated tests and a review of names, roles, focus order and announcements,
not yet with VoiceOver, NVDA or JAWS.
