> Maintained in [chirag127/youtube-force-480p-userscript](https://github.com/chirag127/youtube-force-480p-userscript). [Install](https://raw.githubusercontent.com/chirag127/youtube-force-480p-userscript/main/youtube-force-480p.user.js) · [Catalog](https://chirag127.github.io/userscripts/)

# YouTube Force 480p

The script's `@name` is "YouTube Force Max Resolution", but it caps resolution rather than maximizing it.

Tries to cap YouTube video quality at **480p** so a VM or software decoder does not have to handle
1080p VP9/AV1 frames it cannot render. No GPU required; it needs a userscript manager extension (ScriptCat or Tampermonkey).

[GUESS] Whether the cap actually takes effect has not been verified. See the limitations below.

## Why this exists

YouTube's HTML5 player picks the highest quality the network and screen allow. In a VM
without a GPU (or with a limited virtual GPU), 1080p VP9/AV1 decode can succeed but the
compositor cannot render the decoded frames — you see a gray/green static pattern while
the audio plays. Capping at 480p keeps decode trivial and playable.

## Install

First read the shared **[userscript install guide](https://github.com/chirag127/userscript-install-guide)** (how to set up ScriptCat / Tampermonkey). Then click:

**[Install youtube-force-480p.user.js](https://raw.githubusercontent.com/chirag127/youtube-force-480p-userscript/main/youtube-force-480p.user.js)**

## Use

Open YouTube. The script automatically:

1. Patches `MediaSource.isTypeSupported` to return false for type strings that match `vp09.00.51.08`, `vp09.00.51.09` or any `av01.` string **and** contain an `NNNp` height token above `MAX_HEIGHT`. Other VP9 profiles and levels are never filtered.
2. Applies `transform: scale(0.5)` to any `video` element whose `videoHeight` is above `MAX_HEIGHT` or whose `videoWidth` is above 854. This shrinks the displayed size only; the decoded resolution does not change.

### Limitations

- Real MSE type strings (for example `video/webm; codecs="vp09.00.51.08"`) usually carry no `NNNp` token, so the `isTypeSupported` filter may rarely or never match. [GUESS]
- The patch is installed only once a `.html5-video-player` element exists, which may be after the player has already probed codecs.
- A MutationObserver on the whole document re-runs the check on every DOM mutation and is never disconnected, which adds runtime cost on YouTube's busy DOM.

To raise the cap, change `MAX_HEIGHT` in the source (for example to `720`). The width threshold `854` is hardcoded, so with `MAX_HEIGHT = 720` a 1280x720 video would still be scaled to 0.5 unless you also edit that number.

## Verify it's working

The script logs nothing to the Console. Right-click the player and open **Stats for nerds**, then check the current resolution. The intent is 480p or lower, but this is not confirmed to work (see Limitations).

## License

[MIT](LICENSE) © 2026 chirag127

<!-- okf-bundle -->
## Project layout

| Path | Contents |
|------|----------|
| `youtube-force-480p.user.js` | The userscript (the product) |
| `youtube-force-480p-userscript.user.js` | Byte-identical copy of the script |
| `AGENTS.md` | Agent instructions |
| `okf/index.md` | Knowledge bundle (OKF v0.3) index |
| `okf/architecture.md`, `okf/commands.md`, `okf/decisions.md` | Topic notes |

## Test

No build and no dependencies. Check syntax with `node --check youtube-force-480p.user.js` (no output, exit 0). Live behavior needs a manual check in the browser (see above).

## Configuration

Edit `MAX_HEIGHT` (default `480`) near the top of the script. The `854` width threshold in `setQualityCap()` is separate and hardcoded.
