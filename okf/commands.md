---
type: Playbook
description: Commands to check the userscript locally and in a browser.
tags: [commands, testing]
generated: {by: claude-code, at: 2026-12-10}
verified: 2026-12-10
---

# Commands

## Syntax check

```sh
node --check youtube-force-480p.user.js
```

Healthy output: nothing printed, exit code 0 (verified 2026-12-10).

## Probe check in a real page

Load the script as a Playwright init script (headless Edge works), open a YouTube watch page and evaluate:

```js
MediaSource.isTypeSupported('video/webm; codecs="vp9"; width=3840; height=2160') // false
MediaSource.isTypeSupported('video/webm; codecs="vp9"; width=854; height=480')   // true
MediaSource.isTypeSupported('video/webm; codecs="vp9"')                          // true
```

Result on 2026-12-10: as shown above, plus `decodingInfo` false at 3840x2160 and 1280x720, true at 854x480 and 480x854.

## Manual test

Install the script, play a YouTube video, open Stats for nerds. The current resolution should be 480p or lower with no static. Headless playback did not start on 2026-12-10, so this step still needs a real browser.
