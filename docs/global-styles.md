---
title: Global styles and dark mode
description: Set the colours, the palette, the fonts, the headings and the corners of the whole Moodle site with mooBuilder, and how mooBuilder follows the dark mode of Boost.
---

# Global styles and dark mode

The global styles change the look of the whole site, not only the zones: Moodle's own buttons, links, forms and cards follow them too. Open **Global styles** in the **Design** group of the navigation.

They work like a design: changes are saved as a draft on their own, the site keeps the published styles until you select **Publish**, and **Discard draft** goes back to what is published.

![The Global styles view with the Fonts settings and the sample components in the preview](/images/global-styles.webp)

## Colours

**Brand colour**: buttons, links and every other place Moodle uses its brand colour. Pick it, or write it as six hexadecimal digits. Until you choose one, the site keeps the default colour of the theme. Text over it turns black or white, whichever reads better. Short checks under the field show the contrast of white text on it and of the colour as text on the page, light and dark, and warn you when links would be below 4.5:1.

**Secondary colour**: a second colour for your designs. A block can take it, or the brand colour, as its background, and a [button](/blocks/button) as its look. Until you choose one it is a teal worked out from the brand colour, so that both always look different.

Under it, **Suggested to match your brand** offers up to four colours: **Teal**, **Petrol**, **Deep brand** and **Ink**. Each one takes white text at 4.5:1 or more, stays apart from the brand colour, and is never a colour Moodle uses for warnings or errors. If you choose a colour of your own that is **Too close to the brand colour**, the editor warns you.

The secondary colour belongs to the designs of mooBuilder. Moodle's own grey buttons, such as **Cancel**, keep their look.

### Custom colours

The backgrounds of your designs offer the colours of the theme only: brand, secondary, light and dark. They keep the text readable in both colour modes without any care from you.

To use other colours, turn on **Custom colours**, here or with **Unlock** under any background field. The editor asks first, since a colour of your own needs you to mind its contrast and its version for dark mode. It applies to the whole site.

![The colours of the global styles with the custom colours unlocked and the palette](/images/custom-colours.webp){width=340}

Unlocked, every background field also offers:

- the **Palette**: up to eight colours, each with a name and its dark version. Change a colour of the palette and every part that uses it changes; remove it and those parts have no background.
- **A colour of your own**, for one part only. **Add to the palette** keeps it.

::: info Saved at once
The switch and the palette do not wait for **Publish**: they are saved at once, for the whole site.
:::

Locking them again keeps every colour you chose, but the site draws those parts with their default background until you unlock them again. A site that already used colours of its own before 1.0.0 was unlocked by the update, so it looks the same.

## Fonts

**Font** sets the font of the text:

- **Moodle default**: the font of Boost.
- **System font**: the font of the visitor's device.
- **Serif**: a serif font installed on the visitor's device.
- A font of your own: **Add a font (WOFF2 file)** uploads it, up to 2 MB. A variable font brings every weight in one file. A font with a single weight (a static font) is used as the normal weight. The browser makes bold text from it, unless you also upload the other weights of the family: with `Barlow-Regular`, `Barlow-Medium` and `Barlow-Bold` uploaded and the regular one chosen, bold text uses the real bold. Other font formats have to be converted to WOFF2 first.

**Font of the headings**: **Same as the text**, or any of the fonts above.

Uploaded fonts are stored on your site and served from it, so no font is downloaded from other servers. A font is loaded only while the published styles use it.

**Delete** removes an uploaded font from the site. If the published styles use it, the site goes back to the font of the theme the next time the styles are published or the caches are purged.

**Weight of the headings** and **Case of the headings** draw every heading lighter or bolder, from **Regular** to **Extra bold**, and **As written** or in **Capitals**. Capitals change only how the text is drawn: it stays as you write it for search engines and screen readers.

**Weight of the subtitles** sets the line under the large titles: **Light** or **Regular**, which reads better with some fonts, above all over a photo.

## Corners

**Corners** sets the corners of buttons, cards and fields:

| Choice | What it does |
|---|---|
| **Soft (default)** | The corners of Boost. |
| **Rounded** | Buttons, badges and one line fields are fully round. Cards, text areas, menus and dialogues get corners of 24 pixels. |
| **Square** | Square buttons, fields and cards. The boxes that the blocks draw stay slightly rounded. |
| **Square, boxes too** | Everything square. |

## Secondary buttons of the blocks

**Secondary buttons of the blocks** draws the buttons of the tabs, questions, events, plans, map and catalogue blocks **Neutral**, the grey of Moodle (the default), or in the **Brand colour**. **Previous page** in a quiz follows it too. The other buttons of Moodle, such as **Cancel**, stay neutral.

## Preview and publishing

The preview shows your choices on sample components: headings, links, buttons, badges, backgrounds, a card and form fields. **Check in dark mode**, under the colours, shows them in the dark mode of Boost, whatever the mode of the page. It changes only the preview.

**Publish** compiles the styles into the theme CSS, which takes a few seconds, then reloads the page with the new look. While the styles have a draft, the previews of the zones show it too, and publishing a page warns you that the styles are not published. See [Drafts and publishing](/publishing).

::: tip After purging caches
After **Purge all caches**, Moodle serves its precompiled CSS, with the default look of Boost, to the first pages while it rebuilds the theme CSS. The look of your global styles comes back once that is done.
:::

The global styles can be exported and imported on their own, from the **Import and export** button of their top bar, or with everything else. See [Import and export](/import-export).

## Dark mode

mooBuilder has no dark mode of its own: zones, blocks and the editor follow the colour modes of Boost.

To offer a dark mode on your site, turn on **Enable colour modes** in the settings of Boost, tab **Experimental settings** (**Site administration > Appearance > Themes > Boost**). The setting is read from Boost even while mooBuilder is the active theme. People can then switch between light and dark, and the zones and blocks turn dark with the rest of the page.

- Blocks with no background colour, and the borders and neutral backgrounds of the blocks, follow the mode.
- The **Brand colour** and **Secondary colour** backgrounds keep the colours of the global styles in both modes.
- The **Light** and **Dark** backgrounds change with the mode.
- A colour of your own takes its **Dark version**, automatic unless you choose it.

![The same front page in light mode and in dark mode, side by side](/images/dark-mode.webp)
