---
title: Translations
description: Translate the texts of mooBuilder blocks into each language of the site, field by field, without multi-language syntax.
---

# Translations

On a site with more than one language pack installed, the texts of every block can be translated into each of them, field by field, right in the editor. There is no multi-language syntax to write: each visitor sees the texts in their language.

![The editor with Spanish chosen as the language of the texts: the preview in Spanish, the blocks marked Not translated in the Structure tree, and the translated fields of a hero in the panel](/images/translations.webp)

## Choose the language of the texts

The top bar of the editor has a **Language of the texts** selector. It appears only when the site has more than one language pack installed, in the editor of the zones and of the static pages.

- **Default texts** (the starting choice) edits the texts as they are written in the design. They are what a visitor sees when there is no translation for their language.
- Choosing a language edits the translations into that language.

The language chosen applies to the whole editor until you change it:

- The **Content** tab of a block shows only its texts that can be translated: its text, HTML and link fields, also those of the elements of a list (the cards of a cards block, the questions of a frequently asked questions block...). Under each field, **Default:** shows the default text as a reference. A field without a translation says **Not translated. The default text is used.**
- At the top of the tab, **Editing in** names the language, with how many fields are translated (for example **3 of 5 fields translated**) and, when some are missing, how many.
- The **Structure** tree marks **Not translated** each block that has texts and no translation at all in that language.
- The preview is drawn in that language.
- A text edited right in the preview changes its translation, not the default text.

The **Design** and **Visibility** tabs, and the settings that are not texts, are the same in every language: they are edited with any language chosen. The elements of a list (cards, questions, links...) are added, moved and removed with **Default texts** chosen, and keep their translations when they move.

## Which text a visitor sees

When a page is displayed, each text takes, in this order:

1. its translation into the current language of the visitor;
2. its translation into the parent language of that one (Spanish for Mexican Spanish, for example), and so on up the chain of parents of the language pack;
3. the default text.

So a translation into `es` also serves visitors who use `es_mx`, unless the field has a translation into `es_mx` of its own.

The texts still go through the filters of Moodle after the translation is chosen, so the multi-language content filter and the multi-language syntax you already wrote keep working.

## Good to know

- Only languages installed on the site are offered. A translation into a language pack that is uninstalled later stays in the design and is used again if the pack comes back.
- Images inside a translated HTML text are stored like the other images of the designs.
- Translations travel with an [export](/import-export), all of them, also into languages the other site has not installed: they wait there until that language is installed.
- To show a whole section, row, column or block only in some languages, use the **Languages** group of its [visibility](/visibility) instead.
- The [maintenance page](/zones#maintenance-page) is rendered once, in the default language of the site.
