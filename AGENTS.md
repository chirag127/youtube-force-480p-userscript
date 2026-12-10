# youtube-force-480p

Single-file userscript. `youtube-force-480p.user.js` at repo root IS the product. No build, no deps, `@grant none`.

## Method

YouTube's adaptive player picks the highest quality the network and screen allow. In a VM
without a GPU, 1080p VP9/AV1 decode can succeed but the compositor cannot render the frames
— you see static. This script caps quality at 480p by:

1. Patching `MediaSource.isTypeSupported` so VP9/AV1 formats above 480p are reported as unsupported
2. Applying a CSS transform scale to any video element above 480p

## Rules

- One file, zero deps, `@grant none`. Runs at `document-start`.
- Change `MAX_HEIGHT` in the source to adjust the cap (default 480).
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
