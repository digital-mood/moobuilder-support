---
title: The editor
description: The mooBuilder editor screen by screen, the navigation, the top bar, the block list, the preview and the settings panel, drafts, publishing and discarding.
---

# The editor

The editor is where you build every design of the site. It is a full screen page of Moodle, without Moodle's navigation, breadcrumbs and footer.

## Who can use it

Only people with the `moodle/site:config` capability, which in a standard Moodle site means the site administrators. They see a **mooBuilder** link in the primary navigation of Moodle, whichever theme is active, and the editor is also at **Site administration > Appearance > Themes > mooBuilder**. Nobody else can open the editor or call its web services.

<!-- screenshot: /images/editor-layout.png | the editor with the front page zone, labelled areas: navigation at the left, top bar, block list, preview, settings panel -->

## Navigation

The navigation at the left chooses what you edit. It has three groups:

- **Site**: the zones of the site, **Front page**, **Login page**, **Dashboard**, **Header**, **Footer** and **Course**.
- **Pages**: **System pages** (the **Error page** and the **Maintenance page**, with a selector above the block list to switch between the two) and **Pages**, the list of your [static pages](/static-pages).
- **Design**: **Global styles**.

Following a link loads that view. The **Menu** button at the start of the top bar expands or collapses the navigation. Collapsed, it shows only the icons, with the name of each link as a tooltip. Your choice is remembered for you, in every view, until you change it. Before you choose, the views with a block list open it collapsed and the list of pages opens it expanded. In a narrow window the navigation is hidden and the **Menu** button opens it over the content, with the keyboard focus on its first link and kept inside it while it is open. Escape closes it and takes the focus back to **Menu**; a click outside closes it too.

## Top bar

From left to right:

| Control | What it does |
|---|---|
| **Menu** | Expands or collapses the navigation. |
| Status | Tells you what you are looking at: **Published** (everything is published, this is what visitors see), **Draft saved** (visitors still see the published version until you publish, or see nothing of it when nothing is published yet), **Not published** (the zone or page was never published: visitors see nothing of it until you publish), **Saving...** or **Not saved** (your latest changes could not be saved). |
| **Undo** and **Redo** | Go back and forward through up to 50 changes. Keyboard: Ctrl+Z and Ctrl+Shift+Z (Cmd on a Mac). A burst of typing counts as one change. |
| **Import and export** | Opens the [import and export](/import-export) dialogue. Zones and global styles only: a static page has no such button, and travels with **Download everything**. |
| **Desktop width** and **Phone width** | The width of the preview. At phone width the preview is drawn in a 390 pixel frame, so the styles for small screens apply. Media players do not start inside it. |
| **Discard draft** | Throws the draft away. See [Discard and undo](#discard-and-undo). |
| **Publish** | Makes the draft live. |
| **Back to Moodle** | Goes back to the site Home page. |

In a narrow window the bar folds: **Discard draft** becomes a trash icon, then **Back to Moodle** keeps only its arrow. Both keep their names for screen readers and tooltips. Below 992 pixels the bar stays at the top of the screen while you scroll, and the columns stack: the block list, then the settings of the selected block, then the preview. Selecting a block in the list scrolls to its settings.

## Block list

The column at the left of the preview lists the blocks of the zone in the order they print. For each block:

- **Drag to reorder**: drag the handle to move the block. **Move up** and **Move down** do the same from the keyboard.
- **Low contrast** or **Check contrast**: shown next to a block whose text may be hard to read. **Check contrast** marks a block with a background image and no layer over it (see [Design options](/design-options#background-image)).

Selecting a block from the keyboard takes the focus to the title of its settings. After you move, duplicate or remove a block, the focus stays on the nearest control of the list.
- **Duplicate**: the copy appears right below the original, selected. It shares only its images with the original.
- **Remove**: removes the block. **Undo** brings it back.

**Add block** opens **Add a block**, with two tabs:

- **Block types**: the [block types](/blocks/) the zone takes. Not every block goes in every zone: the error and maintenance pages take no block that reads data of the site, and the course header goes only in the course zone.
- **Saved blocks**: the [blocks you saved](/saved-blocks) whose type the zone takes. **Insert block** adds a copy.

<!-- screenshot: /images/add-block.png | the Add a block dialogue with the Block types tab open -->

## Preview

The preview is rendered by the server with the same templates the site uses, a moment after each change. It always shows every block, whatever its [visibility](/visibility).

- Clicking a block selects it.
- Clicking a one line text (a title, a button label, the name in a testimonial, the question of a frequently asked question...) edits it right there. Enter or a click elsewhere keeps the text, Escape gives the previous text back, a paste is kept as one line of plain text, and **Undo** takes it back. The field in the panel follows as you type. After Enter or Escape the keyboard focus goes to the block in the list.
- A one line text you empty keeps a dashed box of one line in the preview, so you can still click it to type a new text. The box shows only in the editor: on the site an empty text takes no room.
- Clicking any other text or an image selects its block and takes the cursor to the field that edits it in the panel.

The top bar stays at the top while the page scrolls and, on wide screens, so does the preview.

The preview of a zone or a page is drawn with the published [global styles](/global-styles). Draft global styles show only in the preview of the global styles view, until you publish them. See [Known limitations](/known-limitations).

## Settings panel

The panel at the right shows the settings of the selected block in three tabs:

- **Content**: the settings of the block type, described on the page of each [block](/blocks/). At its end, **Save this block** keeps the block to reuse it.
- **Design**: the [design options](/design-options) every block has: background colour and image, space above and below, alignment and width.
- **Visibility**: [who can see this block](/visibility).

Lists inside a block (the columns of a columns block, the cards of a cards block, the questions of a frequently asked questions block...) have **Add another** and **Remove**, and are reordered by their handle or their arrows. Each type has its own maximum.

Texts in HTML are edited with Moodle's own text editor, TinyMCE, with the plugins your site has enabled. Images (JPEG, PNG, GIF, WebP) can be uploaded from it and are stored with the other images of the designs. Videos and audios can only be embedded by their address. If TinyMCE is turned off on your site, those fields are plain text areas.

Image fields upload straight from the panel (**Upload**) and show a thumbnail of the current image next to its name. The size limit is the upload limit of the site, and uploads go through the antivirus scanners the site has enabled. SVG files are not accepted.

## Drafts and publishing

Every change is saved as a draft a moment after you make it. There is no save button. Visitors only ever see what is published, until you select **Publish**. Each zone, each static page and the global styles have their own draft and are published on their own.

If you try to leave the page while a change has not reached the server, your browser asks you to confirm.

## Discard and undo

**Discard draft** deletes the draft at once, without asking, and takes the editor back to what is published. A notice, **Draft discarded.**, appears at the bottom of the preview with **Undo** for 20 seconds, longer while the pointer or the keyboard focus is on it. If you discarded from the keyboard, the focus goes to **Undo**. **Undo** brings the draft back as it was, with its undo history, and saves it as a draft again. Ctrl+Z (Cmd+Z on a Mac) does the same until your next change, also once the notice is closed or gone: closing the notice only hides it. Making any new change or leaving the page makes the discard final.

## Warnings at the top of the editor

The editor tells you when something on the site would hide your work:

- mooBuilder is not the active theme. Meanwhile the site shows none of your designs, and every [static page](/static-pages#what-visitors-see) answers page not found; the **Pages** view says so too.
- The site Home page is turned off (front page zone).
- The Dashboard is turned off (dashboard zone).
- Force login is on, so visitors who are not logged in never see the front page design.
