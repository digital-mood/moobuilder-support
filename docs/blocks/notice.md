---
title: Notice banner block
description: The notice banner block of mooBuilder, a short message in the colours of a tone, as a bar or a callout, that visitors can dismiss.
---

# Notice banner

A notice banner shows a short message in the colours of its tone, with the icon of the tone, as a band or as a box.

## Variants

### Bar (the default)

A band as wide as the block, with one line and a link.

![A notice banner block in the variant Bar](/images/block-notice-bar.webp)

### Callout

A box with a title, a text, a button and a link.

![A notice banner block in the variant Callout](/images/block-notice-callout.webp)

## Settings

| Setting | What it does |
|---|---|
| **Variant** | **Bar** or **Callout**. See [Variants](#variants). |
| **Tone** | **Default of the variant** (**Brand** in **Callout**, **Information** in **Bar**), **Brand**, **Information**, **Success**, **Warning** or **Danger**. See [Tones](#tones). |
| **Title** | The title of the box. Only in **Callout**. |
| **Text** | The message. |
| **Button text** | The text of the button. Only in **Callout**. |
| **Button link** | Where the button goes. The button shows only with a text and an address. Only in **Callout**. |
| **Link text** | The text of a link after the message. |
| **Link** | Where the link goes. The link shows only with a text and an address. |
| **Can be dismissed** | On (the default), the notice has a close button. See [Dismissing a notice](#dismissing-a-notice). |

The title, the text, the button and the link can be edited right in the preview.

## Tones

| Tone | Colours |
|---|---|
| **Brand** | A soft version of the brand colour of the [global styles](/global-styles), mixed with the background of the page, in light and dark mode. The text takes the colour that keeps a contrast of at least 4.5:1 over it. |
| **Information**, **Warning** | A soft blue and a soft amber with a dark text, a coloured icon and a blue link, with their own values in dark mode. |
| **Success**, **Danger** | The colours Bootstrap gives each tone in Moodle, in light and dark mode. |

Each tone shows its icon, and screen readers hear the tone in words (for example *Warning*) before the message. The default tone follows the variant: **Brand** in **Callout**, **Information** in **Bar**.

## Dismissing a notice

With **Can be dismissed** on, the notice has a close button. It hides the notice for that person, on every page, until you edit the notice: an edited notice shows again to everyone.

- A user with an account keeps it in a preference of their account, so it stays hidden on any device.
- A visitor without a session, or the guest user, keeps it in a cookie of the site for 180 days. If they log in later, it is added to their account.

Only which notices were dismissed is kept, the last 30 at most. See [Privacy](/privacy).

 The close button needs JavaScript: without it, the notice has none and stays. In the preview of the editor, the close button only hides the notice until the preview is drawn again.

## Zones

Every zone and every static page. In the **Quiz page**, a notice has no button, no link and no close button: see [Quiz page](/zones#quiz-page).
