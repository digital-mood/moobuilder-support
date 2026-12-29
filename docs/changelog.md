---
title: Changelog
description: Public release notes for mooBuilder, the changes that matter to site administrators, with upgrade notes where an upgrade needs action.
---

# Changelog

Public release notes for mooBuilder.

These notes cover the changes that are visible to site administrators and visitors. See
[Updating](/updating) for how to install a new version.

::: info Where this changelog starts
The public changelog starts at **0.2.0**. Earlier releases are not listed here.
:::

<!-- Add new releases directly below this line, newest first, with the same headings. -->

## 1.0.1 (2026-12-29)

Four small fixes, design packs that open much faster, and the licence file of the package. Your designs, drafts and settings do not change.

### Fixed

- **[Gallery](/blocks/gallery), Grid**: the captions are whole under their images. With two rows or more, the images of the next row covered them. The images of a grid now keep the same shape in every row. **Featured** looks the same.
- **[Layer over the image](/design-options)**, in the **Design** tab: the six choices are read whole, two by two, instead of one over the other.
- **[To do](/blocks/todo), Summary**: the next activity due says today, tomorrow or its date, in the time zone of each person. It said Today for any day to come.
- **Add a block**: the description of **Cards** says up to six cards, the real limit, and the one of **Image** no longer mentions a link, which the block does not have.
- **A preview that cannot be loaded** says so and offers **Try again**. The box stayed empty. See [Preview](/editor#preview).
- **[Design packs](/design-packs) opened from an empty zone**: the note, **Cancel** and **Use this pack** are always whole at the foot of the dialogue. They were cut in most windows.

### Changed

- **[Design packs](/design-packs) opens much faster** the first time and after the caches are purged: only the styles of the pack you choose are prepared, not the ones of all eight.
- **The previews say that they are loading** until they are drawn with their styles, in the design packs, in the editors and in **Add a block** and **Add a section**. They were blank until then.
- **The editor says that it is loading** as soon as its page arrives, in every view. After an update, or after the caches are purged, the screen stayed blank for some seconds. If the editor cannot be loaded in a minute, it says so and offers **Try again**.
- The package includes the text of its licence, the GNU GPL version 3, in the file `LICENSE`. The theme is still GPL version 3 or later.

### Upgrade notes

- Nothing to do after the update, and nothing changes in what you have published, but for the captions of a gallery in **Grid** and the day in the **Summary** of a to do block.

## 1.0.0 (2026-12-27)

The first stable release: eight whole design packs, quizzes and a calendar with the look of your site, mega menus built on their panel, and a check of what is not ready before you publish.

### Added

- **Eight design packs**, with their own images, fonts and colours: Primary school, Vocational training, Healthcare, Public sector and NGO, Online academy, University, Company academy and Community school. A large preview shows eight pages of each one before you use it. See [Design packs](/design-packs).
- **Moodle pages.** The quizzes and the calendar of Moodle take the look of your site, with a few options each. See [Moodle pages](/moodle-pages).
- **Unpublished changes.** One list of every draft of the site, to review, publish together or discard. See [Drafts and publishing](/publishing#unpublished-changes).
- **A check before publishing** points out sample texts, facts to confirm, buttons without a link and images without alternative text. See [The check before publishing](/publishing#the-check-before-publishing).
- **Two blocks for the course page**, [Course progress](/blocks/courseprogress) and [Course cards](/blocks/coursecards), and the variants **Full image** and **Split** of the [course header](/blocks/courseheader), with a button to continue the course.
- **New variants**: [hero](/blocks/hero) Split, Band and Card; [cards](/blocks/cards) Mosaic, Open and Colour tiles; [course details](/blocks/coursedetails) Bar; [upcoming deadlines](/blocks/deadlines) Date boxes and Table; [events](/blocks/events) Date boxes; [icon list](/blocks/iconlist) Boxes; [steps](/blocks/steps) Bars; [quote](/blocks/quote) Photo and colour; [badges](/blocks/badges) Compact.
- **More options in the blocks**: a second button and a greeting by name in the hero, shapes for the [image](/blocks/image), [statuses as badges](/blocks/table#statuses) in a table, and others on the page of each block.
- **Custom colours.** Backgrounds offer the colours of the theme, and an administrator can unlock a palette of up to eight colours, each with its dark version. See [Custom colours](/global-styles#custom-colours).
- **Global styles**: suggestions for the secondary colour, the weight and case of the headings, the weight of the subtitles, the secondary buttons of the blocks and the corners **Square, boxes too**.
- **Colours for the footer**, also for the footer Moodle prints. See [Colours of the footer](/zones#colours-of-the-footer).
- **Edit this page**, a button on the site that opens the editor on the design of the page you see. See [The editor](/editor#edit-this-page).
- **In the editor**: names for sections and rows, [keyboard shortcuts](/editor#keyboard-shortcuts), the **+** between blocks, categories and real examples in **Add a block**, miniatures of the templates, and **Show in its page**.
- **New design options**: gradient layers over an image, sections that go over the one above, the width **Wide**, and rows whose empty columns give their room.
- Starter templates for the login and sign up pages: Benefits, Testimonial and Help.

### Changed

- **A page with a published design shows only the design**, on the front page, the dashboard and the categories. **Show the content of Moodle too** brings the rest back. See [Zones](/zones#the-content-of-moodle-under-a-design).
- **A mega menu is built on its panel**, in the preview. See [Menus](/menus#build-a-mega-menu-on-its-panel).
- **The navigation bar folds into its menu button when its pieces do not fit**, at any width. Its height **Default** is 72 pixels. It also has the width **Wide**, the colour of its text and a colour for the active link. See [Navigation bar](/navbar).
- **The previews show your unpublished global styles**, and always draw the desktop page at 1280 pixels.
- **The secondary colour is a teal** worked out from the brand colour, until you choose one.
- **Rounded corners are rounder.**
- **A dismissed notice stays dismissed** for a user on any device, and for a visitor for 180 days. See [Notice banner](/blocks/notice#dismissing-a-notice).
- Bold text uses the real bold of an uploaded font when the other weights of its family are uploaded too.
- Titles of the same level have the same size in every block.

### Fixed

- A change that could not be saved is kept and sent again, and survives a session that ended.
- Every text and button of every block keeps its contrast over the colours of the theme, custom colours and images with a layer, in light and dark mode.
- A question of a quiz wider than the page scrolls inside its own box, and is no longer covered by the course index.
- Wide content no longer ends up under the open block drawer.
- The site shows the icon of Boost in the browser tab when it has no favicon of its own.
- The preview of a category design no longer fails with a category that has a description.
- No element id is repeated on a page with several zones.

### Upgrade notes

- Read [Updating to 1.0.0](/updating#updating-to-1-0-0) first: it lists what looks different on a site you already have.
- The quizzes and the calendar stay as they are until you turn their design on in [Moodle pages](/moodle-pages).
- CSS of your own that uses `#moobuilder-<id>` needs `#moobuilder-<zone>-<id>` instead.
- Images and fonts uploaded before 0.13.0 are renamed. Links to them from outside mooBuilder stop working.

## 0.13.0 (2026-12-20)

### Added

- **The navigation bar.** Build the bar at the top of the pages of Moodle from pieces, in **Design > Navigation bar**: a main row and an optional top row, each with a left, a centre and a right area. See [Navigation bar](/navbar).
  - The pieces of Moodle (the logo, the primary navigation, the search, the language menu, the notifications, the user menu, the edit mode, the output of other plugins and the colour mode) keep working as they do in Moodle. The user menu, the edit mode and the output of other plugins always print.
  - Pieces of your own: a link, a button, a text, a divider and up to two of your [menus](/menus), with their mega menus, translations and the [visibility](/visibility#pieces-of-the-navigation-bar) of each piece.
  - Three heights, full or contained width, sticky or static, a shadow or a lower bar on scroll, five backgrounds, the active link marked by colour, underline or pill, and a bar that is transparent over the first block of the page where its text stays readable.
  - On phones, the pieces you choose stay in the bar and the rest go into the navigation drawer of Boost, in the order of the design, with the menus as an accordion.
  - The text of the bar, and every colour laid over it, always reaches a contrast of 4.5:1, whatever background you choose.
  - Drafts, **Publish**, the [version history](/history), and [import and export](/import-export#navigation-bar) with the menus it shows. **Delete navigation bar** gives the site the bar of Boost again and keeps the deleted version in the history.

### Changed

- **The lists of choices of the editor** (the block types of **Add a block**, the design packs, the starter templates and the templates of the library) are one stop of the Tab key, and the arrow keys move among the choices. See [Keyboard](/editor#keyboard).
- **The searches of roles, cohorts and languages** of the Visibility tab keep the focus in the field: the arrow keys move among the matches and Enter adds one.
- **New images and fonts get an address nobody can guess**: a prefix worked out from the content of the file and a secret of the site. Files uploaded before keep their names. See [Privacy](/privacy#images-are-public).
- **The navigation of the editor** has **Navigation bar** in the **Design** group, between **Global styles** and **Menus**.
- The fields of the dialogues of the editor, such as **New page**, have the look of the editor.

### Fixed

- **The List view of the course catalogue** shows its courses as rows beside the filters on a computer, as it should, instead of falling back to the layout of a narrow block.
- **The preview of the category zone** no longer fails when the chosen category has a description.
- The help of the **Link** of a menu item now names `mailto:` and `tel:` links and their rules.
- Counts of one are said in the singular, such as **1 page**, **1 menu** or **1 mega menu**.
- The switch of the menu editor has the margins of its column.

### Upgrade notes

- Nothing changes on the site until you publish a navigation bar: until then every page shows the bar of Boost, as before.
- The known limitations about the keyboard in lists of choices and in the searches of roles, cohorts and languages are gone. See [Known limitations](/known-limitations).

## 0.12.0 (2026-12-19)

### Added

- **Six new zones.** See [Zones](/zones).
  - [Enrol page](/zones#enrol-page): above the enrolment options of a course.
  - [Activity pages](/zones#activity-pages): above the content of the pages of an activity that a student sees, never during a quiz or lesson attempt, on the submission page of an assignment or on the pages where a teacher manages an activity.
  - [Reports](/zones#reports): above every page with the report layout, such as the gradebook and the logs.
  - [Categories](/zones#categories): above the list of courses of a category, with a general design and a design of its own for any category, inherited by its subcategories.
  - [Quiz page](/zones#quiz-page): above the question of a quiz with a browser security rule, with text, images, notices and dividers only, and no links or buttons.
  - [Sign up page](/zones#sign-up-page): beside the sign up form, which shows the login design while it has none.
- **The footer zone on the login pages.** The footer zone now prints under the split screen of every page of the login flow. See [Login page](/zones#login-page).
- **Menus.** Build the menus of the site once in **Design > Menus**, with up to three levels, mega menus with a featured item, icons, translations and the visibility of each item, with drafts and history, and show them with the new [menu block](/blocks/menu) of the header or the footer. Links are checked: only web addresses, addresses of the site, and plain `mailto:` and `tel:` links are kept. See [Menus](/menus).
- **Four block types**: the [course catalogue](/blocks/catalogue), a full list of courses with a search, filters by category, tags and custom fields, pages and the grid and list views; [course details](/blocks/coursedetails), for the course and enrol pages, with the duration, the teachers and the price of a course; [category header](/blocks/categoryheader), for the category zone; and the [menu](/blocks/menu).
- **The template library.** **Add section** offers a blank section, section templates by category with a live preview, and your saved sections. See [Template library](/editor#template-library).
- **New page from a template.** **New page** starts a static page blank or from one of seven page templates. See [Static pages](/static-pages#the-list-of-pages).
- **Designs of the categories and menus in exports.** Categories travel by id number or by the path of their names, and menus by name. See [Import and export](/import-export#categories).
- **A design pack can create static pages.** **Company academy** creates a **Courses** page with the course catalogue.
- **Starter templates** for the six new zones.

### Changed

- **The navigation of the editor** has **Login and sign up**, **Course pages** and **Categories** under **Site**, the quiz page under **System pages**, and **Menus** under **Design**. Zones that share a link have a selector that says where each one prints. See [The editor](/editor#navigation).
- **Add block** shows every block type with its own icon.
- **The course header block** also goes in the enrol page zone.
- **A contact form of the footer zone** can be sent by visitors without a session only from the login page itself while the site forces the login, and does not show on the other pages of the login flow.
- **A user halfway through the login** (with a second factor to pass, a password to change or a profile to complete) sees the login pages as Boost prints them, without zones.

### Fixed

- **The course search block keeps its order** on every visit: once Moodle had cached the list of courses, a second visit could show them in another order.
- The label above the title of the **Cards with author** variant of the blog block is aligned like the title.

### Upgrade notes

- The upgrade creates the tables of the menus and of the designs of the categories. Existing designs are kept as they are.
- The new zones print nothing until you give them a design, so the pages they cover stay as they were.

## 0.11.0 (2026-12-19)

### Added

- **Thirty eight block types**, in six families. See [Blocks](/blocks/).
  - Header and footer: [Links](/blocks/links), [Contact details](/blocks/contact),
    [Legal links](/blocks/legal), [Copyright](/blocks/copyright), [Logo](/blocks/logo) and
    [Language selector](/blocks/langselector).
  - Marketing: [Pricing table](/blocks/pricing), [Steps](/blocks/steps), [Logos and partners](/blocks/logos),
    [Team](/blocks/team), [Gallery](/blocks/gallery), [Slider](/blocks/slider),
    [Tabs](/blocks/tabs), [Countdown](/blocks/countdown) and [Notice banner](/blocks/notice).
  - Content: [News](/blocks/news), [Events](/blocks/events), [Blog](/blocks/blog),
    [Map](/blocks/map), [Social links](/blocks/social), [Table](/blocks/table),
    [Quote](/blocks/quote) and [Icon list](/blocks/iconlist).
  - Moodle data: [Course categories](/blocks/coursecategories), [My courses](/blocks/mycourses),
    [Progress](/blocks/progress), [Upcoming deadlines](/blocks/deadlines),
    [Recently accessed](/blocks/recentcourses), [Badges](/blocks/badges),
    [Calendar](/blocks/calendar) and [Course search](/blocks/coursesearch).
  - Personal area, for the dashboard and course zones: [Course analytics](/blocks/courseanalytics),
    [Quiz attempts](/blocks/quizattempts), [Participants](/blocks/participants),
    [Recent forum posts](/blocks/forumposts), [To do](/blocks/todo) and [Grades](/blocks/grades).
  - The [contact form](/blocks/contactform), which sends messages by email, with protection
    against spam.
- **Variants.** Each new block type has two designs, chosen with **Variant** in its **Content**
  tab. Fields that only one variant uses show only with it, and keep their value in the other.
  See [Variants and headings](/blocks/variants).
- **The shared heading.** The new block types have the same optional label, title, introduction
  and level of the title. See [Variants and headings](/blocks/variants#the-shared-heading).
- **Icons.** A set of 189 icons and logos of social networks, chosen from a picker by group, ships
  with the theme. See [Icons](/blocks/icons).
- **Starter templates** for the header (**Logo, links and language**) and the footer
  (**Columns and closing line**), built with the new blocks.
- **Course search in place.** The course search block filters by the custom course fields of
  type menu, sorts, and loads its results without reloading the page. See
  [Course search](/blocks/coursesearch).

### Changed

- **The frequently asked questions block has two variants**, **Boxed** and **With intro**, and the
  shared heading. Existing blocks take **Boxed**, which draws each question in a box. See
  [Frequently asked questions](/blocks/faq).
- **A block with nothing to show takes no room on the site.** A block whose content is empty for
  the person looking (a courses block for a user without courses, a personal block without its
  permission) prints nothing. In a row of several columns, its column keeps its place. See
  [Blocks with nothing to show](/blocks/#blocks-with-nothing-to-show).
- **Blocks that show courses, categories, the calendar or the course search print nothing for
  visitors without a session when the site forces the login**, as Moodle sends them to the login
  page for the same content.
- **The privacy registry declares the contact form and reCAPTCHA.** See [Privacy](/privacy).

## 0.10.0 (2026-12-18)

### Added

- **Sections, rows and columns.** A design is now laid out in sections, which hold rows, which
  hold columns of blocks. A row has one of eight layouts, from one column to four, with its gap,
  its vertical alignment, and whether its columns keep side by side or stack on a tablet and on a
  phone. Sections and rows have design options and visibility of their own, and columns have
  their visibility and the alignment of their blocks. See [Sections, rows and columns](/layout).
- **The Structure tree.** The editor shows the design as a tree of sections, rows, columns and
  blocks, which fold, in place of the block list. Blocks are dragged to another column, row or
  section, also with the arrows from the keyboard, and clicking around blocks in the preview
  selects the column, row or section there. See [The editor](/editor#structure-tree).
- **Save a whole section** with its rows, columns and blocks, to insert a copy in any zone. See
  [Saved blocks](/saved-blocks).
- **Tablet preview.** **Tablet width** draws the preview in a frame 768 pixels wide, with the
  styles of a tablet, next to **Desktop width** and **Phone width**. See [Preview](/editor#preview).
- **Visibility by date, device and language.** Any section, row, column or block can show from a
  date and until another, in the time zone of the site, be hidden on desktop, tablet or phone, and
  show only in some languages. The **Visibility** tab groups its settings in **Audience**,
  **Schedule**, **Devices** and **Languages**. See [Visibility](/visibility).
- **Translations.** On a site with several languages, the texts of every block are translated
  field by field from the editor, with no multi-language syntax to write. Visitors see the
  translation of their language, then of its parent language, then the default text. See
  [Translations](/translations).
- **Version history.** The last 20 published versions of each zone, static page and the global
  styles are kept, with who published them and when, to preview read only and to restore as a
  draft. See [Version history](/history).

### Changed

- **Designs of earlier releases are upgraded and look the same.** On the update, each block of a
  design is put in a section of its own with one row of one column, keeping its design options and
  its visibility. Import files and saved blocks of earlier releases are upgraded the same way.
- **The columns block is no longer offered** for new blocks: use a row of several columns. Designs
  that have it render and edit as before. See [Columns](/blocks/columns).
- **The maintenance page is rendered in the default language of the site**, whoever publishes it.
- **The privacy export includes the versions a user published.** See [Privacy](/privacy).

## 0.9.0 (2026-12-18)

### Added

- **Import and delete designs from the command line.** The theme now comes with
  `cli/import_design.php`: import an export file as drafts, or publish it straight away with
  `--publish`, and delete the design of a zone with `--delete --zone=<zone>`. `--delete`
  always needs `--zone`: without it the script deletes nothing and stops with an error. See
  [From the command line](/import-export#from-the-command-line).

### Changed

- **Uninstalling leaves nothing behind.** Besides what Moodle removes, uninstalling now deletes
  the stored maintenance page and the editor navigation preference of each admin. See
  [Uninstalling](/uninstalling).
- **Static pages a visitor may not see answer page not found.** A logged in visitor outside the
  cohorts of a page, and the guest user, get Moodle's page not found instead of an error page. A
  page never published answers page not found before any login. See
  [What visitors see](/static-pages#what-visitors-see).
- **Static pages answer page not found while mooBuilder is not the active theme**, instead of a
  blank page, and the **Pages** view of the editor shows a notice about it.
- **The status says Not published** for a zone or a static page that was never published, instead
  of **Published**. See [Top bar](/editor#top-bar).
- **The login template is now called Greeting** and no longer repeats the heading that Moodle's
  login form prints below it.
- **Design packs no longer include the stats block**, so they show no placeholder figures. The
  **Training portal** template offered on its own keeps them.
- **Accessibility review (WCAG 2.1 AA).** The content zones are inside the main region of the
  page, links in the text of blocks are underlined, the dark layer over a background image is
  darker (black at 60 %), the text over a background colour turns black on middle tones, and a
  static page has its title as its main heading. In the editor, the focus stays on the nearest
  control after a block is moved, duplicated or removed, changes are announced to screen readers,
  the editor is usable in a narrow window, and the contrast of the colours you pick is shown with
  a warning when it is low. See [Design options](/design-options) and
  [Global styles](/global-styles). What is left is in [Known limitations](/known-limitations).
- **Discarding a draft can be undone until your next change.** The notice stays for 20 seconds,
  takes the focus to **Undo** when you discarded from the keyboard, and Ctrl+Z (Cmd+Z on a Mac)
  still brings the draft back after it is gone. See [Discard and undo](/publishing#discard-and-undo).

### Fixed

- **Importing a file with fonts or images no longer fails.**
- **An emptied one line text stays editable in the preview**: it keeps a dashed box you can click.
- **Bold text shows as bold with an uploaded font of a single weight.** The font was offered for
  every weight, so bold text kept the weight of the file. It is now the normal weight and the
  browser makes bold from it. See [Fonts](/global-styles#fonts).

## 0.3.0 (2026-12-17)

### Added

- **Course zone and the course header block.** One design printed at the top of the main page of
  every course. The [course header](/blocks/courseheader) block shows the category, the name,
  the teachers, the number of activities and the progress of the course being viewed.
- **Error and maintenance pages.** Two new zones, under **System pages**: one above Moodle's error
  message and page not found, one on the maintenance page. See [Zones](/zones).
- **Static pages.** Standalone pages built with blocks, with their own address, access rules and
  search engine setting. See [Static pages](/static-pages).
- **Import and export.** Move the published designs, static pages and global styles, with their
  images and fonts, between sites as one file. An import is always saved as drafts. See
  [Import and export](/import-export).
- **Design packs.** Three packs (University, Company academy, Community school) give every zone a
  design and set the global styles at once, as drafts.
- **Edit texts on the preview.** Click a one line text, such as a title or a button label, and
  type it right there.

### Changed

- **Grids keep rows of the same length only when it costs at most one row.** Otherwise every
  column that fits is used and the last row stays short.
- **An uploaded image with the same content as a stored one is reused** instead of being stored
  twice.

## 0.2.0 (2026-12-17)

### Added

- **A new look for the editor**, full screen, with **Back to Moodle** in its top bar and a
  **mooBuilder** link in the primary navigation of Moodle for the admins who can use it.
- **Starter templates** for every zone that has no blocks yet. See [First steps](/getting-started).
- **Visibility by role and cohort**, besides logged in users and guests. See
  [Block visibility](/visibility).
- **Saved blocks**: keep a block and insert a copy of it in any zone. See
  [Saved blocks](/saved-blocks).
- **Dark mode**: zones and blocks follow the colour mode of Boost. See
  [Dark mode](/global-styles#dark-mode).
- **Three block types**: [Testimonials](/blocks/testimonials), [Stats](/blocks/stats) and
  [Divider](/blocks/divider).
- **Undo a discard**: **Discard draft** acts at once and shows a notice with **Undo**. See
  [Discard and undo](/publishing#discard-and-undo).

### Changed

- **Grids follow the width of the block**, not of the window. See
  [Grids that follow the block](/blocks/#grids-that-follow-the-block).
