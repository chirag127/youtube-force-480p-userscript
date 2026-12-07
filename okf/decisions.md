---
type: Reference
description: Design decisions evident in the code and AGENTS.md.
tags: [decisions]
generated: {by: claude-code, at: 2026-12-07}
---

# Decisions

- Single file, no build, no dependencies, `@grant none`.
- Run at `document-start`. This does not guarantee the MediaSource patch lands before the player loads: `setQualityCap()` returns early until `.html5-video-player` exists, so the patch is installed only after that element appears.
- Cap is a source constant (`MAX_HEIGHT = 480`), not a UI setting. No hotkeys or panel.
- Install steps live in the shared userscript install guide; link it, do not duplicate.
- Repeated runs (observer plus timeouts) handle YouTube's late, SPA-style player init.
