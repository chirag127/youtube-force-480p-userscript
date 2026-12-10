// ==UserScript==
// @name         YouTube Force 480p
// @namespace    https://github.com/chirag127
// @version      1.1.0
// @description  Caps YouTube video quality at 480p so the VM/software decoder never has to handle 1080p VP9/AV1 frames it cannot render. Works without a GPU.
// @author       chirag127
// @license      MIT
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @icon         data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ctext y='20' font-size='20'%3E%F0%9F%93%9A%3C/text%3E%3C/svg%3E
// @homepageURL  https://github.com/chirag127/youtube-force-480p-userscript
// @supportURL  https://github.com/chirag127/youtube-force-480p-userscript/issues
// @downloadURL  https://raw.githubusercontent.com/chirag127/youtube-force-480p-userscript/main/youtube-force-480p.user.js
// @updateURL  https://raw.githubusercontent.com/chirag127/youtube-force-480p-userscript/main/youtube-force-480p.user.js
// @grant        none
// @noframes
// @run-at       document-start
// ==/UserScript==

(function () {
  "use strict";

  /* ------------------------------------------------------------------ *
   * YouTube's adaptive player picks the highest quality the network
   * and screen allow. In a VM without a GPU, 1080p VP9/AV1 decode
   * succeeds but the compositor cannot render the frames: you see
   * static. Capping at 480p keeps decode trivial.
   *
   * Before it lists formats, the player asks the browser which sizes
   * it can decode, for example
   *   MediaSource.isTypeSupported('video/webm; codecs="vp9"; width=3840; height=2160')
   *   navigator.mediaCapabilities.decodingInfo({ video: { width: 3840, height: 2160, ... } })
   * Answering "unsupported" for every size above the cap removes those
   * formats from the player's list, so it never fetches or decodes them.
   * ------------------------------------------------------------------ */

  const MAX_HEIGHT = 480; // change to 720 for a 720p cap
  // Long side of a 16:9 frame at the cap (854 for 480p, 1280 for 720p).
  const MAX_WIDTH = Math.ceil((MAX_HEIGHT * 16) / 9);
  const FLAG = "__ytForce480pPatched";

  /** True when a frame of this size is above the cap. */
  function exceedsCap(width, height) {
    const w = Number(width) || 0;
    const h = Number(height) || 0;
    // Both known: compare the short side, so vertical 480p (480x854) stays allowed.
    if (w && h) return Math.min(w, h) > MAX_HEIGHT;
    if (h) return h > MAX_HEIGHT;
    if (w) return w > MAX_WIDTH;
    return false;
  }

  /** Reads `width=` and `height=` parameters from an MSE type string. */
  function sizeFromType(type) {
    const t = String(type);
    const w = /(?:^|;)\s*width\s*=\s*(\d+)/i.exec(t);
    const h = /(?:^|;)\s*height\s*=\s*(\d+)/i.exec(t);
    return { width: w ? w[1] : 0, height: h ? h[1] : 0 };
  }

  let patched = 0;

  // 1. MediaSource.isTypeSupported: the MSE size probe.
  const MS = window.MediaSource;
  if (MS && typeof MS.isTypeSupported === "function" && !MS[FLAG]) {
    const orig = MS.isTypeSupported;
    MS.isTypeSupported = function (type) {
      if (/^\s*video\//i.test(String(type))) {
        const size = sizeFromType(type);
        if (exceedsCap(size.width, size.height)) return false;
      }
      return orig.apply(this, arguments);
    };
    MS[FLAG] = true;
    patched++;
  }

  // 2. MediaCapabilities.decodingInfo: the modern capability query.
  const MC = window.MediaCapabilities && window.MediaCapabilities.prototype;
  if (MC && typeof MC.decodingInfo === "function" && !MC[FLAG]) {
    const orig = MC.decodingInfo;
    MC.decodingInfo = function (config) {
      const video = config && config.video;
      if (video && exceedsCap(video.width, video.height)) {
        return Promise.resolve({ supported: false, smooth: false, powerEfficient: false });
      }
      return orig.apply(this, arguments);
    };
    MC[FLAG] = true;
    patched++;
  }

  console.debug("[yt-force-480p] patched " + patched + " size probe(s), cap " + MAX_HEIGHT + "p");
})();
