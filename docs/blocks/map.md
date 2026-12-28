---
title: Map block
description: The map block of mooBuilder, a place on a map of OpenStreetMap from its coordinates, with its name, address and opening hours.
---

# Map

A map block shows a place on a map of OpenStreetMap, from its latitude, longitude and zoom, with its name, address and opening hours.

## Variants

### Full width with address card (the default)

The map as wide as the block, with a card over it that holds the name, the address, the hours and a **Get directions** button to the directions to the place on OpenStreetMap.

![A map block in the variant Full width with address card](/images/block-map-fullwidth.webp)

### Split with details

The heading, the address, the hours and the phone beside the map.

![A map block in the variant Split with details](/images/block-map-split.webp)

In these two screenshots the map area is a plain stand-in. On your site, the map of OpenStreetMap shows there.

## Settings

| Setting | What it does |
|---|---|
| **Variant** | **Full width with address card** or **Split with details**. See [Variants](#variants). |
| **Label above the title** | A short label above the title. Only in **Split with details**. |
| **Title** | The heading of the block. Left empty, it is not shown. Only in **Split with details**. |
| **Introduction** | A short text under the title. Only in **Split with details**. |
| **Level of the title** | **Heading 2**, or **Heading 3** for a block that sits under another heading of the page. See [the shared heading](/blocks/variants#the-shared-heading). |
| **Latitude, such as 40.4168** | The latitude of the place, a number between -90 and 90, with a dot for decimals. |
| **Longitude, such as -3.7038** | The longitude of the place, a number between -180 and 180. |
| **Zoom** | From **1 (the whole world)** to **19**, a single building. **16** by default, a few streets. |
| **Name of the place** | The name of the place. |
| **Address** | The address, as you want it shown. |
| **Opening hours** | The opening hours. |
| **Phone** | A phone number to show. Only in **Split with details**. |

The texts of the heading, and the name, address, hours and phone, can be edited right in the preview.

## Zones

Every zone but the **Quiz page**, which takes only text, images, notices and dividers, and every static page.

## Notes

- The block asks for no key and looks up no address: write the coordinates by hand. To find them, open the place on [openstreetmap.org](https://www.openstreetmap.org), right-click it and choose **Show address**; the coordinates are at the top of the panel.
- The server checks that the coordinates are numbers in range and builds the address of the map from them, never from a text you type. With a coordinate missing or out of range, the block shows no map.
- The map is an embed that the browser of the visitor loads from openstreetmap.org, with a small link under it to view it larger there. See [Known limitations](/known-limitations) and [Privacy](/privacy).
