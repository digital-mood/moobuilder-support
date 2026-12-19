---
title: Language selector block
description: The language selector block of mooBuilder, the installed languages in a menu or as codes, to change the language like the language menu of Moodle.
---

# Language selector

A language selector lists the languages installed on the site, each by its own name, and changes the language of the page like the language menu of Moodle. Made to be combined in the columns of a row of the header and footer zones, it goes in any other zone too.

## Variants

### Menu (the default)

A button with the current language that opens the list of languages. Escape or a click outside closes it.

![A language selector block in the variant Menu](/images/block-langselector-menu.png)

### Inline codes

The codes of the languages side by side (EN, ES, FR...), the current one marked.

![A language selector block in the variant Inline codes](/images/block-langselector-inline.png)

## Settings

The help at the top of the **Content** tab says: *Shows nothing on the site while the language menu of Moodle is off (Site administration > Language > Language settings > Display language menu), while the site has only one language installed, and in a course that forces its language.*

| Setting | What it does |
|---|---|
| **Variant** | **Menu** or **Inline codes**. See [Variants](#variants). |
| **Show the globe** | Shows a globe before the language. |

## Zones

The **Front page**, **Login page**, **Dashboard**, **Header**, **Footer**, **Course** and **Error page** zones, and static pages. **Add block** does not offer it in the **Maintenance page**. The maintenance page is stored already rendered, so a selector would not work there.

## Notes

- It follows **Display language menu** (**Site administration > Language > Language settings**). With that setting off, with one language installed, or in a course that forces its language, it shows nothing on the site. In the preview of the editor it shows a note with the reason instead, so you can still select it.
- Choosing a language changes it as the language menu of Moodle does (the `lang` parameter of the address).
- In the editor, the language selector of the top bar keeps its width when the bar runs short of room. See [Known limitations](/known-limitations).
