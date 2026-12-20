---
title: Video block
description: The video block of mooBuilder, a video played by the media players of the Moodle site, with an optional caption.
---

# Video

A video block plays a video from its address, with an optional caption below it.

![A video block with a YouTube video in the player of the site and a caption](/images/block-video.png)

## Settings

| Setting | What it does |
|---|---|
| **Address of the video (YouTube, a video file, or anything else the media players of this site can play)** | The address of the video. |
| **Caption** | A short line below the video. Left empty, it is not shown. |

## Zones

Every zone but the **Quiz page**, which takes only text, images, notices and dividers, and every static page.

## Notes

- The video is embedded by Moodle's media players, so which addresses work depends on the players your site has enabled (**Site administration > Plugins > Media players**). On a new Moodle 5.3 site, YouTube and video files play; Vimeo plays once its player is enabled.
- An address no player of the site can play is shown as a link, with the caption as its text when there is one.
- Players start in the editor preview too, except at **Tablet width** and **Phone width**.
