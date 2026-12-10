# youtube-force-480p

Single-file userscript. `youtube-force-480p.user.js` at repo root IS the product. No build, no deps, `@grant none`.

## Method

YouTube's adaptive player picks the highest quality the network and screen allow. In a VM
without a GPU, 1080p VP9/AV1 decode can succeed but the compositor cannot render the frames
— you see static. This script caps quality at 480p by answering the player's size probes:

1. `MediaSource.isTypeSupported(type)`: returns false for video types whose `width=`/`height=` parameters exceed the cap.
2. `MediaCapabilities.prototype.decodingInfo(config)`: resolves `supported: false` when `config.video` exceeds the cap.

The player drops formats it is told it cannot decode. Do not go back to matching `NNNp`
tokens in codec strings or CSS-scaling the video: real probes carry no such token, and CSS
changes only the displayed size.

## Rules

- One file, zero deps, `@grant none`. Runs at `document-start`; patch at top level, never behind a DOM check.
- Change `MAX_HEIGHT` in the source to adjust the cap (default 480). The width limit is derived from it.
- Keep `@namespace` and the `youtube-force-480p.user.js` path stable; bump `@version` on every change.
- No hotkeys, no UI panel — silent background patch.

## Install docs

Shared guide: https://github.com/chirag127/userscript-install-guide — link it, never duplicate install steps.

## Test

Install the reviewed artifact through the normal approval flow, open YouTube, play a video, check
**Stats for nerds** — resolution should stay at 480p or lower. Confirm no static.

## Why this file remains

These rules preserve this script's platform-specific behavior and compatibility boundaries; the collection guide does not define them.

## Local syntax check

Run `node --check youtube-force-480p.user.js` from this repository. This checks syntax, not installed or live-site behavior.
