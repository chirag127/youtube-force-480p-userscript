> Maintained in [chirag127/youtube-force-480p-userscript](https://github.com/chirag127/youtube-force-480p-userscript). [Install](https://raw.githubusercontent.com/chirag127/youtube-force-480p-userscript/main/youtube-force-480p.user.js) · [Catalog](https://chirag127.github.io/userscripts/)

# ↓ YouTube Force Max Resolution

Caps YouTube video quality at **480p** so a VM or software decoder never has to handle
1080p VP9/AV1 frames it cannot render. No extension, no GPU required.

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

1. Patches `MediaSource.isTypeSupported` so VP9/AV1 formats above 480p are reported as unsupported
2. Downscaling transform on any video element above 480p

Change `MAX_HEIGHT` in the source to `720` if you want a higher cap.

## Verify it's working

Open DevTools → Console — you should see no codec errors. Right-click the player → **Stats for nerds** — the resolution should stay at 480p or lower.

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

Edit `MAX_HEIGHT` (default `480`) near the top of the script.
