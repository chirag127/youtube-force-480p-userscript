> Maintained in [chirag127/youtube-force-480p-userscript](https://github.com/chirag127/youtube-force-480p-userscript). [Install](https://raw.githubusercontent.com/chirag127/youtube-force-480p-userscript/main/youtube-force-480p.user.js) · [Catalog](https://chirag127.github.io/userscripts/)

# YouTube Force 480p

Caps YouTube video quality at **480p** so a VM or software decoder does not have to handle
1080p VP9/AV1 frames it cannot render. No GPU required; it needs a userscript manager extension (ScriptCat or Tampermonkey).

## Why this exists

YouTube's HTML5 player picks the highest quality the network and screen allow. In a VM
without a GPU (or with a limited virtual GPU), 1080p VP9/AV1 decode can succeed but the
compositor cannot render the decoded frames. You see a gray or green static pattern while
the audio plays. Capping at 480p keeps decode trivial and playable.

## Install

First read the shared **[userscript install guide](https://github.com/chirag127/userscript-install-guide)** (how to set up ScriptCat / Tampermonkey). Then click:

**[Install youtube-force-480p.user.js](https://raw.githubusercontent.com/chirag127/youtube-force-480p-userscript/main/youtube-force-480p.user.js)**

## How it works

Before the player lists formats, it asks the browser which frame sizes it can decode, for example
`MediaSource.isTypeSupported('video/webm; codecs="vp9"; width=3840; height=2160')` and
`navigator.mediaCapabilities.decodingInfo({ video: { width, height, ... } })`.

At `document-start` the script wraps both calls. For any video query whose size is above the cap it answers
"not supported". The player then drops those formats, so it never fetches or decodes them.

- With width and height both given, the short side is compared with `MAX_HEIGHT`, so a vertical 480x854 video is still allowed.
- With only a height, the height is compared with `MAX_HEIGHT`.
- With only a width, the width is compared with the 16:9 width of the cap (854 for 480p).
- Queries with no size, and all audio queries, pass through unchanged.
- The cap applies to every video codec (VP9, AV1 and H.264).

## Verify it's working

1. Open DevTools Console with the Verbose level on. You should see `[yt-force-480p] patched 2 size probe(s), cap 480p`.
2. Play a video, right-click the player and open **Stats for nerds**. The current resolution should be 480p or lower.

Checked 2026-12-10 in headless Edge on the live YouTube watch page: the player's own probe
`video/webm; codecs="vp9"; width=3840; height=2160; bitrate=2000000` returned `false`, 1920x1080 and
1280x720 queries returned `false`, and 854x480 returned `true`. Headless playback did not start, so the
Stats for nerds step was not run there.

## Configuration

Edit `MAX_HEIGHT` (default `480`) near the top of the script, for example to `720`. The width limit follows it.

## License

[MIT](LICENSE) © 2026 chirag127

<!-- okf-bundle -->
## Project layout

| Path | Contents |
|------|----------|
| `youtube-force-480p.user.js` | The userscript (the product) |
| `AGENTS.md` | Agent instructions |
| `okf/index.md` | Knowledge bundle (OKF v0.3) index |
| `okf/architecture.md`, `okf/commands.md`, `okf/decisions.md` | Topic notes |

## Test

No build and no dependencies. Check syntax with `node --check youtube-force-480p.user.js` (no output, exit 0). Live behavior needs a check in the browser (see above).
