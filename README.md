<div align="center">

<img src="icons/icon128.png" alt="Yupi's X Helper logo" width="88">

# Yupi's X Helper · 鱼皮的 X 助手

**Restore X (Twitter) timeline view counts while keeping the new Grok button — 100% native UI, exact official numbers, zero extra API requests.**

X removed view counts from the home timeline and replaced the slot with Grok, even though X's servers still send every post's view count in the timeline payload. This open-source browser extension puts view counts right back next to Like and Grok across Chrome, Edge, Brave, Arc, Firefox, Safari and Userscript managers.

English · [简体中文](README.zh-CN.md)

[![Release](https://img.shields.io/github/v/release/liyupi/yupi-x-helper?style=flat-square&color=1d9bf0&label=release)](https://github.com/liyupi/yupi-x-helper/releases)
[![Chrome / Edge / Brave / Arc](https://img.shields.io/badge/Chrome_%7C_Edge_%7C_Brave_%7C_Arc-MV3-16181c?style=flat-square)](#chrome-edge-brave-arc-opera-vivaldi)
[![Firefox](https://img.shields.io/badge/Firefox-128%2B_MV3-16181c?style=flat-square)](#firefox-desktop--android)
[![Safari](https://img.shields.io/badge/Safari-macOS_%26_iOS-16181c?style=flat-square)](#safari-macos--ios)
[![Userscript](https://img.shields.io/badge/Userscript-1--Click_Install-16181c?style=flat-square)](#userscript-tampermonkey--violentmonkey--stay)
[![Zero Network Requests](https://img.shields.io/badge/network_requests-0-00ba7c?style=flat-square)](#security--privacy-audit)
[![License: MIT](https://img.shields.io/badge/license-MIT-16181c?style=flat-square)](LICENSE)

</div>

<p align="center">
  <a href="https://github.com/liyupi/yupi-x-helper/releases/latest"><b>Download Pre-Built Packages</b></a> &nbsp;·&nbsp;
  <a href="https://raw.githubusercontent.com/liyupi/yupi-x-helper/main/userscript/yupi-x-helper.user.js"><b>1-Click Userscript Install</b></a> &nbsp;·&nbsp;
  <a href="#quick-start">Quick Start</a> &nbsp;·&nbsp;
  <a href="#security--privacy-audit">Security Audit</a> &nbsp;·&nbsp;
  <a href="#faq">FAQ</a>
</p>

![Yupi's X Helper restoring X timeline view counts right next to Like while preserving the new bottom Grok button](assets/demo-timeline.png)

<p align="center"><sub>Real screenshot on X: timeline posts display 100% native-style view counts (<code>39万</code>, <code>288</code>) right after Like while keeping the new Grok button intact next to Bookmark and Share.</sub></p>

**Yupi's X Helper** (`鱼皮的 X 助手`) is a lightweight, privacy-first, open-source **browser extension and userscript** that restores post **view counts (impressions)** on X (formerly Twitter) across Home Timeline, Profile, Search, Lists and Reply threads. Because X still delivers `views.count` inside every timeline response and live engagement stream, the extension reads only data already loaded in your browser memory — making **zero additional API requests** and carrying **zero rate-limit or account-ban risk**.

## Why Yupi's X Helper

- **Keeps the new Grok button by default.** Shows view counts right after Like (`Reply · Repost · Like · Views · Grok · Bookmark · Share`) without losing X's new bottom Grok action. Prefer the old layout with Grok back in the top-right header? Switch to **Classic Native Mode** in one click from the popup.
- **100% accurate official numbers.** Reads X's own `tweet.views.count` and real-time `liveCounts.viewCount` directly from the page's local React state — identical to opening each post's detail page. Even retweets resolve to the original tweet's view count, and focal tweets on detail pages are never duplicated.
- **100% pixel-identical X UI.** Matches X's exact `TwitterChirp` typography, official 4-bar analytics SVG (`18.75px`), `34.75px` blue hover halo (`rgb(29, 155, 240)`), Light / Dim / Lights Out themes, locale compact formatting (`9.6万`, `13万`, `1,577万`, `12.3K`), and native SPA click-to-analytics modal navigation.
- **Optional exact view count toggle.** Flip **Exact Numbers** in the popup to switch live between compact counts (`1,577万`) and full comma-separated numbers (`15,777,599`) with no page reload.
- **Zero network requests, zero ban risk.** Does not call `fetch`, `XMLHttpRequest`, `sendBeacon`, or `document.cookie`. Runs strictly locally with minimal permissions (`storage` and `activeTab`), verified automatically by `npm run audit:security`.
- **Works on every major browser.** Ships native Manifest V3 builds for **Chrome, Edge, Brave, Arc, Opera, Vivaldi, Firefox 128+ (Desktop & Android), Safari (macOS & iOS)**, plus a standalone **Userscript** (`@grant none`) for Tampermonkey, Violentmonkey, ScriptCat and Stay.

## Browser Compatibility

| Browser | Package | Manifest / Format | Notes |
|---|---|---|---|
| **Chrome, Edge, Brave, Arc, Opera, Vivaldi** | `yupi-x-helper-chrome-edge-*.zip` (or repo root) | Manifest V3 (`world: "MAIN"`) | Load unpacked directly, zero build needed |
| **Firefox 128+ (Desktop & Android)** | `yupi-x-helper-firefox-*.zip` | Manifest V3 (`gecko` + `data_collection_permissions: none`) | Declares zero data collection per Mozilla policy |
| **Safari (macOS & iOS)** | `yupi-x-helper-safari-*.zip` | Safari Web Extension MV3 | Convert via `xcrun safari-web-extension-converter` or use Userscript |
| **Any browser (incl. iOS Safari, Orion, Zen, Kiwi)** | [`userscript/yupi-x-helper.user.js`](userscript/yupi-x-helper.user.js) | Userscript (`@grant none`) | 1-click install via Tampermonkey / Violentmonkey / Stay |

## Quick Start

Download the pre-built release archive for your browser from [GitHub Releases](https://github.com/liyupi/yupi-x-helper/releases/latest), or clone this repository directly.

### Chrome, Edge, Brave, Arc, Opera, Vivaldi

1. Download and unzip `yupi-x-helper-chrome-edge-v1.1.0.zip` (or clone this repo — the repository root itself is a valid Chrome/Edge MV3 extension).
2. Open your browser's extensions page:
   - Chrome / Brave / Arc / Vivaldi: `chrome://extensions/`
   - Microsoft Edge: `edge://extensions/`
   - Opera: `opera://extensions/`
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the extracted folder (or `dist/chrome`).
5. Refresh [x.com](https://x.com/home) — timeline view counts appear immediately alongside the Grok button.

### Firefox (Desktop & Android)

1. Download `yupi-x-helper-firefox-v1.1.0.zip` (or run `npm run build` to generate `dist/firefox`).
2. For immediate testing in Desktop Firefox: open `about:debugging#/runtime/this-firefox` → click **Load Temporary Add-on…** → select `dist/firefox/manifest.json` (or the downloaded `.zip`).
3. For permanent installation: sign the package via Mozilla AMO (`web-ext sign`) or install the signed `.xpi` once listed. The manifest already includes `browser_specific_settings.gecko` with `strict_min_version: "128.0"` and `data_collection_permissions: { required: ["none"] }`.

### Safari (macOS & iOS)

Option A — **Fastest (no Xcode required)**: install the [Userscript](#userscript-tampermonkey--violentmonkey--stay) with [Userscripts](https://apps.apple.com/app/userscripts/id1463298887) or [Stay](https://apps.apple.com/app/stay-for-safari/id1591620171).

Option B — **Native Safari Web Extension** (requires macOS + Xcode):

```bash
npm run build
xcrun safari-web-extension-converter dist/safari --app-name "Yupi X Helper"
```

Open the generated Xcode project, run it once, and enable **Yupi X Helper** in **Safari → Settings → Extensions**.

### Userscript (Tampermonkey / Violentmonkey / Stay)

Works on Chrome, Firefox, Edge, Safari (macOS & iOS), Orion, Zen, Kiwi and any userscript-capable browser:

1. Install [Tampermonkey](https://www.tampermonkey.net/), [Violentmonkey](https://violentmonkey.github.io/), [ScriptCat](https://docs.scriptcat.org/) or [Stay](https://stayfork.app/) (iOS/macOS Safari).
2. Click the 1-click install link:
   **[Install `yupi-x-helper.user.js`](https://raw.githubusercontent.com/liyupi/yupi-x-helper/main/userscript/yupi-x-helper.user.js)**
3. Refresh [x.com](https://x.com/home).

## Two Display Modes

Click the extension icon in your toolbar to switch modes or toggle exact numbers:

| Mode | Action Bar Layout | How It Works | Best For |
|---|---|---|---|
| **Keep Bottom Grok (Default)** | `Reply · Repost · Like · Views · Grok · Bookmark · Share` | Leaves X's feature flags untouched; reads local `tweet.views` & `liveCounts` from React Fiber and renders a pixel-identical native link right after Like | Users who want both timeline view counts and X's new bottom Grok button |
| **Classic Native Mode** | `Reply · Repost · Like · Views · Bookmark · Share` (Grok moves back to top-right) | Locally sets `responsive_web_grok_replaces_view_count_enabled = false` in `window.__INITIAL_STATE__` before hydration so X's own `ActionAnalytics` renders natively | Users who prefer the classic X layout with Grok in the post header |

## How It Works

When X hid timeline view counts, the backend API did **not** stop sending them:

1. Every `HomeTimeline`, `UserTweets`, `SearchTimeline` and `TweetDetail` GraphQL response still delivers `views: { count, state }` into X's local Redux store and React component props (`tweet.views` + live updates in `liveCounts.viewCount`).
2. X's frontend simply enabled a client-side feature switch (`responsive_web_grok_replaces_view_count_enabled = true`) that hides `ActionAnalytics` on timeline cards and renders the Grok button in that slot.
3. **Yupi's X Helper** operates entirely on data already present in browser memory — either injecting a pixel-matched analytics slot alongside Grok (default) or flipping the local UI flag before React mounts (classic mode).

## Security & Privacy Audit

Every single line of source code is plain, unminified JavaScript with zero third-party runtime dependencies. You can verify the security guarantees locally at any time:

```bash
npm run audit:security
```

| Check | Status | Details |
|---|---|---|
| **Extra network requests** | **0** | No `fetch()`, `XMLHttpRequest`, `sendBeacon`, or `WebSocket` anywhere in `src/` |
| **Cookie / token access** | **0** | Never reads `document.cookie`, `auth_token`, `ct0`, or any X auth storage |
| **External CDN / telemetry** | **0** | No remote scripts, fonts, analytics, or tracking calls |
| **DOM XSS surface** | **0** | Zero `innerHTML`, `outerHTML`, `eval`, or `new Function`; uses `createElement` & `textContent` only |
| **Browser permissions** | **Minimal** | Only `storage` (local preferences) and `activeTab` (popup status & reload button), scoped exclusively to `x.com` & `twitter.com` |
| **Firefox AMO privacy** | **Explicit none** | Declares `data_collection_permissions: { required: ["none"] }` |

## Build From Source

Requires only Node.js 18+ (zero `npm install` needed — no external dependencies):

```bash
git clone https://github.com/liyupi/yupi-x-helper.git
cd yupi-x-helper

npm run audit:security   # Run static security & syntax audit
npm run build            # Build dist/chrome, dist/firefox, dist/safari & userscript/
npm run build:zip        # Also package release .zip archives in dist/
```

## Project Structure

```text
yupi-x-helper/
├── manifest.json                 # Chromium MV3 manifest (repo root is directly loadable)
├── src/
│   ├── content-main.js           # Dual-engine core (local React Fiber reader + native switch + UI)
│   ├── content-bridge.js         # Cross-browser storage & popup status bridge (Chrome/Firefox/Safari)
│   ├── safari-injector.js        # Safari MAIN-world loader via web_accessible_resources
│   ├── popup.html / .css / .js   # Light & dark adaptive popup UI
├── icons/                        # 16 / 32 / 48 / 128 px PNG icons
├── userscript/
│   └── yupi-x-helper.user.js     # Standalone generated userscript (@grant none)
├── scripts/
│   └── build.mjs                 # Zero-dependency security audit + multi-browser packager
├── assets/                       # Demo screenshots
├── README.md                     # English documentation
├── README.zh-CN.md               # Simplified Chinese documentation
└── LICENSE                       # MIT License
```

## FAQ

**Will this get my X account banned or rate-limited?**
No. Rate limits and anti-scraping bans on X are triggered by automated extra API requests. Yupi's X Helper sends **zero** extra network requests — it only reads the view count data X's own web app has already downloaded into your browser memory. From X's servers, your traffic is 100% indistinguishable from normal browsing.

**Are the displayed view counts 100% accurate?**
Yes. Every number comes directly from X's own server-delivered `views.count` and `live_pipeline` real-time updates (`liveCounts.viewCount`), matching the exact figure shown when you open an individual post.

**Does it keep the new Grok button in the tweet action bar?**
Yes. By default (`Keep Bottom Grok Mode`), X's new bottom Grok button stays right next to Bookmark and Share while view counts appear cleanly after Like. If you prefer moving Grok back to the top-right header, switch to **Classic Native Mode** in the popup.

**Why did X hide view counts from the timeline?**
X rolled out a client-side feature switch (`responsive_web_grok_replaces_view_count_enabled`) that replaced the timeline analytics slot with the Grok button, while keeping view counts visible inside single-post detail pages and keeping the underlying `views.count` field in timeline GraphQL responses.

**Does it support Dark Mode, Dim Mode, Light Mode and multiple languages?**
Yes. The extension dynamically inherits colors and fonts from X's adjacent Reply/Like buttons and formats compact counts according to X's page language (`zh-CN`, `zh-TW`, `ja`, `ko`, `en`).

**What if X removes the `responsive_web_grok_replaces_view_count_enabled` switch in the future?**
The default **Keep Bottom Grok Mode** does not depend on that switch at all — as long as X includes `views.count` in timeline data, it keeps working automatically (and Classic Native Mode also falls back to it seamlessly).

## Author

Built by **liyupi (程序员鱼皮)** — creator of [CodeFather (编程导航)](https://github.com/liyupi/codefather), [VibeFather](https://github.com/liyupi/vibefather), and [AI Model World](https://github.com/liyupi/ai-model-world).

- X (Twitter): [@yupi996](https://x.com/yupi996)
- GitHub: [@liyupi](https://github.com/liyupi)

## License

This project is open-sourced under the [MIT](LICENSE) License.

If Yupi's X Helper brings your X timeline back to normal, a ⭐ helps more people find it.
