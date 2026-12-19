---
title: Import, export and design packs
description: Move mooBuilder designs, static pages and global styles between Moodle sites as one file, and start from a design pack.
---

# Import, export and design packs

Designs move between sites as one JSON file: from a test site to production, from one client site to the next, or as a backup before a big change. Open the dialogue with **Import and export**, the download icon of the top bar, in any zone or in the global styles.

![The Import or export this zone dialogue with its Export and Import sections](/images/import-export.png)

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
| Translations | The [translated texts](/translations) of every block, in every language. |

[Saved blocks](/saved-blocks) and the [version history](/history) are not exported.

## Import

1. Open **Import and export** and drop a mooBuilder file on **Import**, or select **Choose file**.
2. The editor checks the file (**Checking the file...**) without changing anything, and lists what it would save as drafts: each zone, page and the global styles, marked **Replaces the current one** when there is one already.
3. It also lists, under **Left out, because this site does not have them:**, any role, cohort or language of the [visibility](/visibility) that your site lacks.
4. Select **Import as drafts**.

**Everything is imported as drafts.** Nothing changes on the site until you publish each zone, page and the global styles. An import from the dialogue of a zone takes any mooBuilder file, including one made with **Download everything**.

If you have changes that have not been saved yet, the editor asks you to wait until they are saved before importing.

### What happens to each part

- **Zones**: the design becomes the draft of the zone. A file made before 0.10.0 holds designs as a list of blocks: each block becomes a section of its own, with one row of one column, and looks the same. An empty zone that an older file carries is shown as **Empty, skipped** and changes nothing.
- **Static pages**: matched by address. The design becomes the draft of the page with that address, or a new page is created with the settings of the file. An empty page in the file leaves a page your site already has as it is (**Empty, design kept**), and creates a missing one empty.
- **Global styles**: become the draft of the global styles.
- **Images and fonts**: stored on your site. An image already stored with the same content is reused. A file whose name is taken gets a new name, and the designs are updated to match.

### Roles, cohorts and languages

Ids of roles and cohorts change from one site to another, so files carry roles by their **short name** and cohorts by their **id number**. Languages go by their code. On import, the ones your site does not have are taken out of the visibility of the sections, rows, columns and blocks, and listed. Translations are kept, also into languages your site has not installed. A cohort without an id number is left out of an export. If you limit parts or pages to cohorts and plan to move designs, give those cohorts an id number.

### When a file is refused

- **This file is bigger than the upload limit of the site**: the size limit of an import is the upload limit of the site (**Maximum uploaded file size**).
- **This is not a mooBuilder file, or it is damaged.**
- **This file was made with a newer version of mooBuilder. Update mooBuilder on this site to import it.**
- **This mooBuilder file holds no design and no styles.**

A design that holds a block its zone does not take is refused too.

## From the command line

Site administrators with access to the server can import a file, or delete the design of a zone, with the script `cli/import_design.php` that comes with mooBuilder. It runs only from the command line: Moodle refuses it as a web request. Run it from the `public` folder of Moodle, as the user that runs Moodle:

```
php theme/moobuilder/cli/import_design.php --file=/path/to/moobuilder-export.json
php theme/moobuilder/cli/import_design.php --file=/path/to/moobuilder-export.json --publish
php theme/moobuilder/cli/import_design.php --delete --zone=footer
```

- `--file=<path>` imports an export file, or the design document of one zone. It goes through the same checks as an import in the editor. Everything the file holds (the designs of the zones and of the static pages, and the global styles) is saved as **drafts**, as with an import in the editor: what visitors see does not change until you publish it in the editor. Its images and fonts are stored either way. Use an absolute path: Moodle changes the working folder of its command line scripts.
- `--publish`, with `--file`, publishes what the file holds instead of saving drafts, and removes the drafts it replaces. Published global styles reset the theme caches. Only the command line can publish an import directly.
- `--zone=<zone>`, with `--file`, names the zone of a design document that does not say which zone it belongs to.
- `--delete --zone=<zone>` deletes the published design of a zone and its draft, so the zone goes back to the default Boost output. `--delete` always needs `--zone`: without it the script deletes nothing, shows its usage and stops with an error. Static pages cannot be deleted from the command line: delete them in the **Pages** view.
- `--help` prints the options.

The script prints one line for each zone, page and the styles it imported, and any warning, such as roles or cohorts the site does not have.

## Design packs

A design pack gives every zone a design and sets the global styles at once. mooBuilder comes with three: **University**, **Company academy** and **Community school**. See [First steps](/getting-started) for what each one brings.

- While no zone of the site has a design, the editor offers **Start the whole site from a design pack**.
- At any time, select **Design packs** in the import and export dialogue.

Choosing a pack lists what it replaces, like an import. **Use as drafts** saves everything as drafts: visitors see it only when you publish each zone and the styles. Packs hold no images and do not create static pages.

![The Design packs dialogue with the University pack chosen and the zones it saves as drafts](/images/pack-summary.png)
