---
title: Import, export and design packs
description: Move mooBuilder designs, static pages and global styles between Moodle sites as one file, and start from a design pack.
---

# Import, export and design packs

Designs move between sites as one JSON file: from a test site to production, from one client site to the next, or as a backup before a big change. Open the dialogue with **Import and export**, the download icon of the top bar, in any zone or in the global styles.

<!-- screenshot: import-export.png, the Import or export this zone dialogue with the Export and Import sections -->
::: info Screenshot pending
The import and export dialogue of a zone.
:::

## Export

The dialogue offers two downloads:

- **Download file**: the published design of the zone you are in, with its images. In the global styles, the published styles, with their uploaded fonts.
- **Download everything**: every published zone and static page, and the global styles, in one file.

An export holds what is **published**, never the drafts. When nothing is published yet, there is nothing to export.

What a file contains:

| Content | Notes |
|---|---|
| Designs of the zones | Only zones that have blocks. A zone without blocks is left out, so importing the file never empties a zone of another site. |
| Static pages | With **Download everything**: each published page with its settings, by its address. A page is carried even without blocks, because of its settings. |
| Global styles | The published styles. |
| Images and uploaded fonts | The ones the designs and styles use, inside the file. |

[Saved blocks](/docs/saved-blocks) are not exported.

## Import

1. Open **Import and export** and drop a mooBuilder file on **Import**, or select **Choose file**.
2. The editor checks the file (**Checking the file...**) without changing anything, and lists what it would save as drafts: each zone, page and the global styles, marked **Replaces the current one** when there is one already.
3. It also lists, under **Left out, because this site does not have them:**, any role or cohort the file names that your site lacks.
4. Select **Import as drafts**.

**Everything is imported as drafts.** Nothing changes on the site until you publish each zone, page and the global styles. An import from the dialogue of a zone takes any mooBuilder file, including one made with **Download everything**.

If you have changes that have not been saved yet, the editor asks you to wait until they are saved before importing.

### What happens to each part

- **Zones**: the design becomes the draft of the zone. An empty zone that an older file carries is shown as **Empty, skipped** and changes nothing.
- **Static pages**: matched by address. The design becomes the draft of the page with that address, or a new page is created with the settings of the file. An empty page in the file leaves a page your site already has as it is (**Empty, design kept**), and creates a missing one empty.
- **Global styles**: become the draft of the global styles.
- **Images and fonts**: stored on your site. An image already stored with the same content is reused. A file whose name is taken gets a new name, and the designs are updated to match.

### Roles and cohorts

Ids of roles and cohorts change from one site to another, so files carry roles by their **short name** and cohorts by their **id number**. On import, the ones your site does not have are taken out of the blocks and listed. A cohort without an id number is left out of an export. If you limit blocks or pages to cohorts and plan to move designs, give those cohorts an id number.

### When a file is refused

- **This file is bigger than the upload limit of the site**: the size limit of an import is the upload limit of the site (**Maximum uploaded file size**).
- **This is not a mooBuilder file, or it is damaged.**
- **This file was made with a newer version of mooBuilder. Update mooBuilder on this site to import it.**
- **This mooBuilder file holds no design and no styles.**

A design that holds a block its zone does not take is refused too.

<!-- Note for the editors of these docs: the plugin repository has a command line import script (cli/import_design.php), but the installable zip leaves the cli/ folder out, so it is not documented here until it ships. -->

## Design packs

A design pack gives every zone a design and sets the global styles at once. mooBuilder comes with three: **University**, **Company academy** and **Community school**. See [First steps](/docs/getting-started) for what each one brings.

- While no zone of the site has a design, the editor offers **Start the whole site from a design pack**.
- At any time, select **Design packs** in the import and export dialogue.

Choosing a pack lists what it replaces, like an import. **Use as drafts** saves everything as drafts: visitors see it only when you publish each zone and the styles. Packs hold no images and do not create static pages.

<!-- screenshot: pack-summary.png, the Design packs dialogue with the University pack chosen and the list of zones it saves as drafts -->
::: info Screenshot pending
A design pack with the list of what it saves as drafts.
:::
