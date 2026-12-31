---
title: The editor
description: The mooBuilder editor screen by screen, the navigation, the top bar, the Structure tree, the preview, the settings panel and the keyboard shortcuts.
---

# The editor

The editor is where you build every design of the site. It is a full screen page of Moodle, without Moodle's navigation, breadcrumbs and footer.

## Who can use it

Only people with the `moodle/site:config` capability, which in a standard Moodle site means the site administrators. They see a **mooBuilder** link in the primary navigation of Moodle, whichever theme is active, and the editor is also at **Site administration > Appearance > Themes > mooBuilder**. Nobody else can open the editor or call its web services.

![The editor with its five areas labelled: navigation, top bar, Structure tree, preview and settings panel](/images/editor-layout.webp)

## Navigation

The navigation at the left chooses what you edit. It has three groups:

- **Site**: **Front page**, **Login and sign up** (the login page and the sign up page), **Dashboard**, **Header**, **Footer**, **Course pages** (the course page, the enrol page, the activity pages and the reports) and **Categories**.
- **Pages**: **System pages** (the error page, the maintenance page and the quiz page) and **Pages**, the list of your [static pages](/static-pages).
- **Design**: **Design packs**, the [eight packs](/design-packs); **Global styles**; **Navigation bar**, the [navigation bar](/navbar) at the top of the pages of Moodle; **Menus**, the [menus](/menus) of the site; and **Moodle pages**, the look of the [quizzes and the calendar](/moodle-pages).

At its end, **Unpublished** lists every [unpublished change](/publishing#unpublished-changes) of the site. A dot marks each part of the navigation with a draft.

![The navigation of the editor with Navigation bar selected in the Design group](/images/editor-navigation.webp){width=232}

Following a link loads that view. The **Menu** button at the start of the top bar expands or collapses the navigation. Collapsed, it shows only the icons, with the name of each link as a tooltip. Your choice is remembered for you, in every view, until you change it. Before you choose, the views with a Structure tree open it collapsed and the list of pages opens it expanded. In a narrow window the navigation is hidden and the **Menu** button opens it over the content, with the keyboard focus on its first link and kept inside it while it is open. Escape closes it and takes the focus back to **Menu**; a click outside closes it too.

### Zones that share a link

**Login and sign up**, **Course pages** and **System pages** each hold several [zones](/zones). Above the Structure tree, the **Zone** selector lists them, each with a line that says where it prints, and loads the one you choose. The quiz page has a note under the selector that sums up its rules: see [Quiz page](/zones#quiz-page).

![The Zone selector of Course pages open, with Course page, Enrol page, Activity pages and Reports and where each one prints](/images/editor-zone-group.webp)

### Categories

**Categories** edits the [category zone](/zones#categories). The **Category** selector above the Structure tree chooses which design you edit: **General design** (*Every category without a design of its own*), then every category under its parent, with a search. Each category says **Own design**, **Uses** and the name of the parent whose design its page shows, or **Uses the general design**.

![The Category selector open, with the general design and categories marked Own design or Uses the general design](/images/editor-category-select.webp)

Choosing a category and changing anything gives it a design of its own, as a draft: publish it to show it on its page. While a category is chosen, a line above the preview says which category the preview shows and which design its page uses. With the general design, the [category header](/blocks/categoryheader) block shows an example category.

## Top bar

From left to right:

| Control | What it does |
|---|---|
| **Menu** | Expands or collapses the navigation. |
| Status | Tells you what you are looking at: **Published** (everything is published, this is what visitors see), **Draft saved** (visitors still see the published version until you publish, or see nothing of it when nothing is published yet), **Not published** (the zone or page was never published: visitors see nothing of it until you publish), **Saving...** or **Not saved** (your latest changes could not be saved). |
| **Undo** and **Redo** | Go back and forward through up to 50 changes. Keyboard: Ctrl+Z and Ctrl+Shift+Z (Cmd on a Mac). A burst of typing counts as one change. |
| **Import and export** | Opens the [import and export](/import-export) dialogue. Zones and global styles only: a static page has no such button, and travels with **Download everything**. |
| **Version history** | The clock icon. Lists the last published versions, to preview or restore one. See [Version history](/history). |
| **Desktop width**, **Tablet width** and **Phone width** | The width of the preview. See [Preview](#preview). |
| **Show in its page** | Draws a picture of the page around the zone. See [Preview](#preview). |
| **Keyboard shortcuts** | Lists the [shortcuts](#keyboard-shortcuts). |
| **Language of the texts** | Only on a site with more than one language installed. Chooses whether you edit the default texts or their translation into a language. See [Translations](/translations). |
| **Discard draft** | Throws the draft away. See [Discard and undo](/publishing#discard-and-undo). |
| **Publish** | Makes the draft live, after a [check](/publishing#the-check-before-publishing). |
| **Back to Moodle** | Goes back to the site Home page. |

In a narrow window the bar folds: **Discard draft** becomes a trash icon, then **Back to Moodle** keeps only its arrow. Both keep their names for screen readers and tooltips. Below 992 pixels the bar stays at the top of the screen while you scroll, and the columns stack: the Structure tree, then the settings of the selected part, then the preview. Selecting a part in the tree scrolls to its settings.

## Structure tree

The column at the left of the preview shows the design as a tree of sections, rows, columns and blocks, in the order they print. Each level folds. [Sections, rows and columns](/layout) explains each level and their settings.

- **Add section**, at the end of the tree, opens the [template library](#template-library). **Add row**, inside each section, adds a row with the columns you choose. **Add block**, at the end of each column, opens [Add a block](#add-a-block).
- A section with a single plain column shows its blocks straight under it. **Split into columns** opens the layout of its row.
- **Rename**: double click the name of a section or a row, press F2, or use the pencil. Enter saves, Escape cancels, and an empty name brings back the automatic one. Names hold up to 60 characters and show only in the editor, never on the site.
- **Drag to reorder**: drag the handle to move a section, a row or a block, also a block to another column. **Move up** and **Move down** do the same from the keyboard; at the edge of its column a block moves into the next or previous column, and at the edge of its section a row moves into the next or previous section.
- **Duplicate**: the copy appears right below the original, selected. It shares only its images with the original.
- **Remove**: removes the part, with everything inside. **Undo** brings it back.
- **Scheduled** or **Limited**: shown next to a part with dates, or with other [visibility](/visibility) rules.
- **Low contrast** or **Check contrast**: shown next to a block whose text may be hard to read. **Check contrast** marks a block with a background image and no layer over it (see [Design options](/design-options#background-image)).

Selecting a part from the keyboard takes the focus to the title of its settings. After you move, duplicate or remove a part, the focus stays on the nearest control of the tree.

## Add a block

**Add block** at the end of a column, in its panel, or the **+** between two blocks of the preview, opens **Add a block**. It says where the block goes, such as after the selected one, and has two tabs:

- **Block types**: the [block types](/blocks/) the zone takes, by category, with a search by name and description. The chosen one shows a real example at the right, at its real size and with the styles of your site. The example is only for the preview: the block you insert starts with its own sample texts. Not every block goes in every zone: see [Which zones take which blocks](/blocks/#which-zones-take-which-blocks).
- **Saved blocks**: the [blocks you saved](/saved-blocks) that the zone takes. **Insert block** adds a copy.

![The Add a block dialogue with the categories, the block types and an example of the chosen block](/images/add-block.webp)

## Template library

**Add section** opens **Add a section**, with two tabs:

- **Templates**: **Blank section** (one row of one column) and the section templates that come with mooBuilder, by category (Heroes, Features, Courses, Testimonials, Pricing, Calls to action, FAQ, Figures, Team, Steps, News and events, Contact, Notices and Footers), with a search. Each template shows a miniature drawn with your global styles, and the one you choose shows in a large preview.
- **Saved sections**: the [sections you saved](/saved-blocks).

![The Add a section dialogue with the Hero with highlights template chosen and its live preview](/images/editor-section-library.webp)

**Insert section** adds a copy after the section of the selected part, or at the end of the design. It is an ordinary change, saved as a draft: **Undo** takes it back. Only the templates whose blocks the zone takes are offered: the quiz page gets only the templates of text, images, notices and dividers, and the error and maintenance pages none that reads data of the site.

## Preview

The preview is rendered by the server with the same templates the site uses, a moment after each change. It always shows every part, whatever its [visibility](/visibility), and dims the parts that are outside their dates.

- Clicking a block selects it. Clicking around blocks selects the column, row or section there, outlined with its name.
- Empty sections and columns show as dashed boxes you can click. The site never shows them.
- Clicking a one line text (a title, a button label, the name in a testimonial, the question of a frequently asked question...) edits it right there. Enter or a click elsewhere keeps the text, Escape gives the previous text back, a paste is kept as one line of plain text, and **Undo** takes it back. The field in the panel follows as you type. After Enter or Escape the keyboard focus goes to the block in the tree.
- A one line text you empty keeps a dashed box of one line in the preview, so you can still click it to type a new text. The box shows only in the editor: on the site an empty text takes no room.
- Clicking any other text or an image selects its block and takes the cursor to the field that edits it in the panel.

The width buttons of the top bar draw the preview at three widths, each with the styles of that screen, so you can check how each row [stacks](/layout#tablets-and-phones):

- **Desktop width**: a page 1280 pixels wide, drawn smaller to fit. The caption says how much, such as **Desktop, 1280 px, shown at 62 %**.
- **Tablet width**: a frame holding a page exactly 768 pixels wide, under the caption **Tablet, 768 px**. Where the canvas is narrower, the frame keeps that width and is drawn smaller.
- **Phone width**: a frame 390 pixels wide.

Media players of Moodle do not start inside the tablet and phone frames.

The top bar stays at the top while the page scrolls and, on wide screens, so does the preview.

**Show in its page** draws the page around the zone: the login form beside the login zone, the navigation bar above, the course under a course zone. It is only a picture, with no real data, and cannot be edited there. Your choice is remembered.

![The login zone shown in its page, beside a picture of the login form of Moodle](/images/editor-in-page.webp)

While a preview is prepared it says that it is loading, and the first time that can take a few seconds. If it cannot be loaded, it says **The preview could not be loaded.** and offers **Try again**.

While the [global styles](/global-styles) have a draft, every preview is drawn with it and says **Shown with your unpublished global styles.** Visitors never get them before you publish.

## Settings panel

The panel at the right shows the settings of the selected part. For a section, a row or a column, see [Settings of each level](/layout#settings-of-each-level). For a block, it has three tabs:

- **Content**: the settings of the block type, described on the page of each [block](/blocks/). At its end, **Save this block** opens a form to keep the block and reuse it.
- **Design**: the [design options](/design-options) every block has: background colour and image, space above and below, alignment and width (no width in a row of several columns, where the column sets it).
- **Visibility**: [who can see this block, when and where](/visibility).

Lists inside a block (the columns of the legacy columns block, the cards of a cards block, the questions of a frequently asked questions block...) open one element at a time, with a miniature and its title. **Add another** and **Remove** change the list, and the handle or the arrows reorder it without opening anything. Each type has its own maximum.

Texts in HTML are edited with Moodle's own text editor, TinyMCE, with the plugins your site has enabled. Images (JPEG, PNG, GIF, WebP) can be uploaded from it and are stored with the other images of the designs. Videos and audios can only be embedded by their address. If TinyMCE is turned off on your site, those fields are plain text areas.

Image fields upload straight from the panel (**Upload**) and show a thumbnail of the current image next to its name. The size limit is the upload limit of the site, and uploads go through the antivirus scanners the site has enabled. SVG files are not accepted.

An option left at **Default** says the value it gives, such as **Default (left)**.

With nothing selected, the panel of the front page, the dashboard and the categories shows [Show the content of Moodle too](/zones#the-content-of-moodle-under-a-design), and the panel of the footer its [colours](/zones#colours-of-the-footer).

## Keyboard shortcuts

They work in the **Structure** tree and the preview of a zone or a page, never while you type in a field. On a Mac, use Cmd instead of Ctrl.

| Keys | What they do |
|---|---|
| Delete | Remove the selected part. |
| Ctrl+D | Duplicate the selected part. |
| Ctrl+C | Copy the selected block. Only blocks are copied. |
| Ctrl+V | Paste the copied block after the selected part, also in another zone of the same browser tab. A zone that does not take that block says so. |
| F2 | Rename the selected section or row. |
| Ctrl+Z and Ctrl+Shift+Z | Undo and redo. |

## Keyboard

- **Lists of choices**: the block types of **Add a block**, the design packs, the starter templates and the templates of the [template library](#template-library) are one stop of the Tab key. The arrow keys move among the choices, in rows and columns, Home and End go to the first and the last, Page Up and Page Down move eight choices at a time, and Enter or Space chooses. Where the dialogue has a button to confirm, a double click chooses and confirms.
- **Searches of roles, cohorts and languages**, in the [Visibility](/visibility) tab: the focus stays in the field while you type. The down and up arrows move among the matches, Enter adds the one reached (or the first match), and Escape closes the matches, then empties the search. When nothing matches, screen readers say so.
- The preview is left out of the order of the keyboard: you edit the design from the Structure tree and the settings panel.

## Drafts and publishing

Every change is saved as a draft, and visitors only see what you **Publish**. How drafts work, the check before publishing, the list of unpublished changes and what happens when a change cannot be saved are in [Drafts and publishing](/publishing).

## Edit this page

On the site, people who can use the editor see a round pencil at the bottom right, beside the help button of Moodle, on every page with a design: **Edit this page**. It opens a short menu with the design of the page, the navigation bar, the header and the footer. Each one opens in the editor, and says **Draft** when it has unpublished changes. Nobody else sees the button.

![The Edit this page button open on the front page, with links to the design of the page, the navigation bar and the footer](/images/edit-this-page.webp)

## Warnings at the top of the editor

The editor tells you when something on the site would hide your work:

- mooBuilder is not the active theme. Meanwhile the site shows none of your designs, and every [static page](/static-pages#what-visitors-see) answers page not found; the **Pages** view says so too.
- The site Home page is turned off (front page zone).
- The Dashboard is turned off (dashboard zone).
- Force login is on, so visitors who are not logged in never see the front page design.
