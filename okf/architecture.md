---
type: Architecture
description: Structure and runtime flow of youtube-force-480p.user.js.
tags: [userscript, youtube, mediasource]
generated: {by: claude-code, at: 2026-12-10}
verified: 2026-12-10
---

# Architecture

One IIFE in `youtube-force-480p.user.js`. It runs at `document-start` on www and m.youtube.com, with `@grant none` and `@noframes`.

At top level, before any page script runs, it wraps two browser capability calls (guard flag `__ytForce480pPatched`):

1. `MediaSource.isTypeSupported(type)`. For `video/...` types it reads the `width=` and `height=` parameters. If the size exceeds the cap it returns `false`; otherwise it calls the original.
2. `MediaCapabilities.prototype.decodingInfo(config)`. If `config.video.width/height` exceed the cap it resolves `{ supported: false, smooth: false, powerEfficient: false }`; otherwise it calls the original.

`exceedsCap(width, height)`:

- Both known: short side greater than `MAX_HEIGHT` (vertical 480x854 stays allowed).
- Height only: height greater than `MAX_HEIGHT`.
- Width only: width greater than `MAX_WIDTH = ceil(MAX_HEIGHT * 16 / 9)` (854 for 480p).
- No size: not capped.

It logs `[yt-force-480p] patched N size probe(s), cap 480p` at debug level.

## Observed player probes

On 2026-12-10 the live watch page called `isTypeSupported` with, among others:
`video/webm; codecs="vp9"; width=640`, `...; height=360`, `...; width=99999`, `...; height=99999` and
`video/webm; codecs="vp9"; width=3840; height=2160; bitrate=2000000`, and `decodingInfo` with
`av01.0.12M.08` at 3840x2160. With the script, the 3840x2160 probe returned `false`; 640 and 360 stayed `true`.

## History

Version 1.0.0 matched `NNNp` tokens in codec strings and CSS-scaled large video elements. Real probes carry
no such token, so it never capped anything. Version 1.1.0 replaced it with the size-probe method above.
