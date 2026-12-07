---
type: Playbook
description: Commands to check the userscript locally.
tags: [commands, testing]
generated: {by: claude-code, at: 2026-12-07}
---

# Commands

## Syntax check

```sh
node --check youtube-force-480p.user.js
```

Healthy output: nothing printed, exit code 0 (verified 2026-12-07).

## Copy check

```sh
cmp youtube-force-480p.user.js youtube-force-480p-userscript.user.js && echo SAME
```

Healthy output: `SAME` (verified 2026-12-07).

## Manual test

Install the script, play a YouTube video, open Stats for nerds. Resolution should stay at 480p or lower with no static.
