---
title: Global styles and dark mode
description: Set the brand colour, secondary colour, fonts and corners of the whole Moodle site with mooBuilder, and how mooBuilder follows the dark mode of Boost.
---

# Global styles and dark mode

The global styles change the look of the whole site, not only the zones: Moodle's own buttons, links, forms and cards follow them too. Open **Global styles** in the **Design** group of the navigation.

They work like a design: changes are saved as a draft on their own, the site keeps the published styles until you select **Publish**, and **Discard draft** goes back to what is published.

<!-- screenshot: /images/global-styles.png | the Global styles view with a custom brand colour, an uploaded font and the sample components in the preview -->

## Colours

**Brand colour**: buttons, links and every other place Moodle uses its brand colour. Until you choose one, the site keeps the default colour of the theme (**Use the default colour** goes back to it). Text over the brand colour turns black or white, whichever reads better. Under the colour the editor shows its contrast with white and with dark text, and as text on the page, on white and on the dark background of [dark mode](#dark-mode). It warns you when links in the brand colour would be below 4.5:1 on either background.

**Secondary colour**: a second colour for your designs. A block can take it, or the brand colour, as its background, and a [button](/blocks/button) as its look. Until you choose one it is the same as the brand colour (**Use the brand colour** goes back to that). Blocks that use either colour follow it when it changes. Under it the editor shows its contrast, and warns you when it is below 3:1 against the page, on white or on the dark background, since accent buttons and blocks with this background may then not stand out.

The secondary colour is a colour of mooBuilder's designs. Moodle's own grey buttons, such as **Cancel**, keep their look.

## Fonts

**Font** sets the font of the text:

- **Moodle default**: the font of Boost.
- **System font**: the font of the visitor's device.
- **Serif**: a serif font installed on the visitor's device.
- A font of your own: **Add a font (WOFF2 file)** uploads it, up to 2 MB. A variable font brings every weight in one file. A font with a single weight (a static font) is used as the normal weight (400), and the browser makes bold text from it, so upload the regular file of the family, not its semibold or bold one. Other font formats have to be converted to WOFF2 first.

**Font of the headings**: **Same as the text**, or any of the fonts above.

Uploaded fonts are stored on your site and served from it, so no font is downloaded from other servers. A font is loaded only while the published styles use it.

**Delete** removes an uploaded font from the site. If the published styles use it, the site goes back to the font of the theme the next time the styles are published or the caches are purged.

## Corners

**Corners** sets the corners of buttons, cards and fields: **Soft (default)**, the corners of Boost, **Rounded** or **Square**.

## Preview and publishing

The preview shows your choices on a few sample components: a heading, a text with a link, buttons, a card and a form field. **Check in dark mode**, under the colours, shows them in the dark mode of Boost, whatever the mode of the page. It changes only the preview.

**Publish** compiles the styles into the theme CSS, which takes a few seconds, then reloads the page with the new look.

::: tip After purging caches
After **Purge all caches**, Moodle serves its precompiled CSS, with the default look of Boost, to the first pages while it rebuilds the theme CSS. The look of your global styles comes back once that is done.
:::

The global styles can be exported and imported on their own, from the **Import and export** button of their top bar, or with everything else. See [Import, export and design packs](/import-export).

## Dark mode

mooBuilder has no dark mode of its own: zones, blocks and the editor follow the colour modes of Boost.

To offer a dark mode on your site, turn on **Enable colour modes** in the settings of Boost, tab **Experimental settings** (**Site administration > Appearance > Themes > Boost**). The setting is read from Boost even while mooBuilder is the active theme. People can then switch between light and dark, and the zones and blocks turn dark with the rest of the page.

- Blocks with no background colour, and the borders and neutral backgrounds of the blocks, follow the mode.
- The **Brand colour** and **Secondary colour** backgrounds keep the colours of the global styles in both modes.
- A block with a custom background colour keeps that colour.

<!-- screenshot: /images/dark-mode.png | the same front page design in light mode and dark mode side by side -->
