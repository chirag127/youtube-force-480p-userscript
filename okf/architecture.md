---
type: Architecture
description: Structure and runtime flow of youtube-force-480p.user.js.
tags: [userscript, youtube, mediasource]
generated: {by: claude-code, at: 2026-12-07}
---

# Architecture

One IIFE in `youtube-force-480p.user.js`. It runs at `document-start` on www and m.youtube.com, with `@grant none` and `@noframes`.

`setQualityCap()` does the work:

1. Returns early if no `.html5-video-player` exists.
2. Wraps `MediaSource.isTypeSupported` once (guard flag `__h264Patched`). For VP9 (`vp09.00.51.08/09`) or AV1 (`av01.`) type strings that contain a height like `1080p` above `MAX_HEIGHT`, it returns false.
3. Sets `transform: scale(0.5)` on any `video` with height above `MAX_HEIGHT` or width above 854.

It runs once at start, on every DOM mutation (MutationObserver on the document), and after 1.5 s, 3 s and 6 s.

Consequences:

- Because step 1 returns early, the `isTypeSupported` patch is installed only once the player element exists. That can be after the player has already probed codecs.
- The MutationObserver is never disconnected. It runs `querySelector` and `querySelectorAll` on every mutation in the whole document for the life of the page, which is a significant cost on YouTube's DOM. The 1.5/3/6 s timeouts are mostly redundant with it.
- The width threshold `854` is hardcoded. With `MAX_HEIGHT = 720`, 1280x720 videos would still be scaled to 0.5.

Notes:

- A `menu` variable is queried but never used.
- [GUESS] Real MSE codec strings rarely contain a "NNNp" height, so the isTypeSupported patch may seldom match. The CSS scale changes only display size, not decoded resolution.
- `youtube-force-480p-userscript.user.js` is a byte-identical copy.
