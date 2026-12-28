---
title: Image block
description: The image block of mooBuilder, one image with its alternative text, its shape and an optional caption.
---

# Image

An image block shows one image with an optional caption below it: as it is, with rounded corners, or filling the column it is in.

![An image block with rounded corners and a caption](/images/block-image.webp)

## Settings

| Setting | What it does |
|---|---|
| **Image** | The image. **Upload** a JPEG, PNG, GIF or WebP file; the field shows a thumbnail. **Remove image** takes it away. |
| **Alternative text (leave empty if the image is decorative)** | What screen readers say instead of the image. |
| **Decorative image** | On, the image adds nothing to the text around it: screen readers skip it and its alternative text is not used. |
| **Caption** | A short line below the image. Left empty, it is not shown. |
| **Shape** | How the image takes its place. See [Shapes](#shapes). |

## Shapes

| Shape | What it does |
|---|---|
| **As it is** | The whole image, centred. The default. |
| **Rounded** | The whole image with rounded corners. |
| **Fill** | Covers the room its column has, or the panel of the login page, and cuts what does not fit. |
| **Fill, fading into the background** | As **Fill**, and its side beside the text melts into the background. |
| **Small** | A square of 96 pixels, half of it on a phone, for an image beside a line of text, such as the strip of a [quiz page](/zones#quiz-page). |

## Zones

Every zone and every static page.

## Notes

- Until it has an image, the block shows nothing on the site.
- The size limit is the upload limit of the site, and uploads go through the antivirus scanners the site has enabled. SVG files are not accepted.
- Uploading an image with the same content as one already stored reuses the stored file.
- Images are served without login, because the pages that show them can be public.
- To put an image behind other content, use the background image of the [design options](/design-options) instead.
