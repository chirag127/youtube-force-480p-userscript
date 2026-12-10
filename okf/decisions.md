---
type: Reference
description: Design decisions for the 480p cap userscript.
tags: [decisions]
generated: {by: claude-code, at: 2026-12-10}
---

# Decisions

- Single file, no build, no dependencies, `@grant none`.
- Patch at top level at `document-start`, so the wrappers exist before the player probes codecs. Never gate the patch on a DOM element.
- Cap the player's size probes (`isTypeSupported` width/height parameters and `decodingInfo`), not codec names and not CSS. The player drops formats it is told it cannot decode (2026-12-10).
- The cap applies to all video codecs, including H.264. Use the separate youtube-force-h264 script to change codec.
- Cap is a source constant (`MAX_HEIGHT = 480`), not a UI setting. No hotkeys or panel.
- `@name` is "YouTube Force 480p" since 1.1.0; it was "YouTube Force Max Resolution", which said the opposite of what the script does (2026-12-10).
- The byte-identical copy `youtube-force-480p-userscript.user.js` was removed in 1.1.0 (2026-12-10). Installs of 1.0.0 that still update from that path stop updating; 1.0.0 never capped anything, so they lose no working behavior.
- Install steps live in the shared userscript install guide; link it, do not duplicate.
