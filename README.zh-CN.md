<div align="center">

<img src="icons/icon128.png" alt="鱼皮的 X 助手图标" width="88">

# 鱼皮的 X 助手 · Yupi's X Helper

**纯本地恢复 X（原 Twitter）时间线曝光量（浏览数），同时保留新版底部 Grok 按钮 —— 100% 原生 UI 风格、100% 官方同源准确数据、零额外网络请求。**

X 把主页和个人页时间线上的浏览数藏了起来并换成了 Grok 按钮，但实际上每条推文的曝光量依然随时间线接口全量下发。这个开源浏览器插件把熟悉的曝光量重新放回点赞按钮旁，支持 Chrome、Edge、Brave、Arc、Firefox、Safari 以及油猴脚本。

[English](README.md) · 简体中文

[![Release](https://img.shields.io/github/v/release/liyupi/yupi-x-helper?style=flat-square&color=1d9bf0&label=最新版本)](https://github.com/liyupi/yupi-x-helper/releases)
[![Chrome / Edge / Brave / Arc](https://img.shields.io/badge/Chrome_%7C_Edge_%7C_Brave_%7C_Arc-MV3-16181c?style=flat-square)](#chrome--edge--brave--arc--opera--vivaldi)
[![Firefox](https://img.shields.io/badge/Firefox-128%2B_MV3-16181c?style=flat-square)](#firefox桌面端与安卓端)
[![Safari](https://img.shields.io/badge/Safari-macOS_%26_iOS-16181c?style=flat-square)](#safari-macos--ios)
[![油猴脚本](https://img.shields.io/badge/油猴脚本-一键安装-16181c?style=flat-square)](#油猴脚本tampermonkey--violentmonkey--stay)
[![零额外请求](https://img.shields.io/badge/额外网络请求-0-00ba7c?style=flat-square)](#安全与隐私审计)
[![License: MIT](https://img.shields.io/badge/开源协议-MIT-16181c?style=flat-square)](LICENSE)

</div>

<p align="center">
  <a href="https://github.com/liyupi/yupi-x-helper/releases/latest"><b>下载各浏览器安装包</b></a> &nbsp;·&nbsp;
  <a href="https://raw.githubusercontent.com/liyupi/yupi-x-helper/main/userscript/yupi-x-helper.user.js"><b>油猴脚本一键安装</b></a> &nbsp;·&nbsp;
  <a href="#快速安装">快速安装</a> &nbsp;·&nbsp;
  <a href="#安全与隐私审计">安全审计</a> &nbsp;·&nbsp;
  <a href="#常见问题">常见问题</a>
</p>

![鱼皮的 X 助手实测截图：时间线恢复原版风格曝光量并完整保留底部 Grok 按钮](assets/demo-timeline.png)

<p align="center"><sub>X 实测效果：点赞右侧恢复 100% 官方同款曝光量（<code>39万</code>、<code>288</code>），同时完整保留新版底部 Grok 按钮。</sub></p>

**鱼皮的 X 助手** 是一款轻量、零后端、纯本地运行的开源**多浏览器插件与油猴脚本**，用于在 X（原 Twitter）的主页时间线、个人主页、搜索结果、列表和帖子评论区恢复展示每条帖子的**曝光量（浏览数）**。由于 X 服务端本身仍然随时间线接口下发每条推文的 `views.count` 与实时推送数，本插件只读取浏览器内存中已有的数据，**不向 X 多发任何网络请求**，从根本上避免限流与封号风险。

## 为什么用鱼皮的 X 助手

- **默认保留新版底部 Grok 按钮。** 底部操作栏呈 `回复 · 转帖 · 喜欢 · 曝光量 · Grok · 书签 · 分享` 均匀排布，新老功能两不误；如果你更习惯 Grok 放在帖子右上角，也可以在弹窗里一键切回「经典原生模式」。
- **100% 官方同源准确数据。** 直接读取 X 下发到本地 React 状态的 `tweet.views.count` 与实时推送的 `liveCounts.viewCount`，与点开单条帖子看到的浏览数完全一致。转帖自动读取原帖曝光量，单条帖子详情页主帖不会重复显示。
- **100% 像素级原生 UI。** 复刻 X 官方 `TwitterChirp` 字体、`18.75px` 官方 4 柱矢量图标、`34.75px` 蓝色悬停光圈（`rgb(29, 155, 240)`），自动适配**浅色 / 暗蓝（Dim）/ 纯黑（Lights out）**三套主题和 X 真实缩写规则（`9.6万`、`13万`、`1,577万`、`12.3K`），点击走 X 原生 SPA 路由直接打开帖子分析弹窗。
- **支持一键切换精确数字。** 在弹窗打开「显示精确数字」，无需刷新页面即可实时把 `1,577万` 切换为完整千分位数字 `15,777,599`，关掉即刻恢复原版缩写。
- **零额外请求，绝对安全不封号。** 源码不含任何 `fetch`、`XMLHttpRequest`、`sendBeacon` 或 `document.cookie` 调用，不读取账号凭证，仅申请最小权限（`storage`、`activeTab`），仓库内置自动化安全检查 `npm run audit:security`。
- **全平台浏览器覆盖。** 一份源码构建 **Chrome / Edge / Brave / Arc / Opera / Vivaldi、Firefox 128+（桌面与安卓）、Safari（macOS / iOS）** 原生 MV3 扩展包，并附带 `@grant none` 通用**油猴脚本**。

## 浏览器兼容性

| 浏览器 | 发行包 | 规范 / 格式 | 说明 |
|---|---|---|---|
| **Chrome / Edge / Brave / Arc / Opera / Vivaldi** | `yupi-x-helper-chrome-edge-*.zip`（或仓库根目录） | Manifest V3（`world: "MAIN"`） | 直接「加载已解压的扩展程序」，无需构建 |
| **Firefox 128+（桌面端与安卓端）** | `yupi-x-helper-firefox-*.zip` | Manifest V3（含 `gecko` 与 `data_collection_permissions: none`） | 显式声明零数据收集，符合 Mozilla 新规 |
| **Safari（macOS 与 iOS）** | `yupi-x-helper-safari-*.zip` | Safari Web Extension MV3 | 支持 `xcrun safari-web-extension-converter` 或直接用油猴脚本 |
| **全浏览器通用（含 iOS Safari / Orion / Zen / Kiwi）** | [`userscript/yupi-x-helper.user.js`](userscript/yupi-x-helper.user.js) | 油猴脚本（`@grant none`） | 配合 Tampermonkey / Violentmonkey / Stay 一键安装 |

## 快速安装

你可以直接前往 [GitHub Releases](https://github.com/liyupi/yupi-x-helper/releases/latest) 下载对应浏览器的压缩包，或克隆本仓库本地加载。

### Chrome / Edge / Brave / Arc / Opera / Vivaldi

1. 下载并解压 `yupi-x-helper-chrome-edge-v1.1.0.zip`（或直接克隆本仓库，仓库根目录即为合法的 Chromium 插件目录）。
2. 在浏览器地址栏打开扩展管理页：
   - Chrome / Brave / Arc / Vivaldi：`chrome://extensions/`
   - Microsoft Edge：`edge://extensions/`
   - Opera：`opera://extensions/`
3. 打开右上角 **「开发者模式」** 开关。
4. 点击 **「加载已解压的扩展程序」**，选择解压后的目录（或 `dist/chrome`）。
5. 刷新 [x.com](https://x.com/home)，时间线曝光量即刻恢复，底部 Grok 按钮完整保留。

### Firefox（桌面端与安卓端）

1. 下载 `yupi-x-helper-firefox-v1.1.0.zip`（或本地运行 `npm run build` 生成 `dist/firefox`）。
2. 桌面端快速体验：地址栏输入 `about:debugging#/runtime/this-firefox` → 点击 **「临时载入附加组件…」** → 选择 `dist/firefox/manifest.json`（或下载的 `.zip`）。
3. 长期使用可通过 Mozilla AMO 签名（`web-ext sign`）安装。清单已内置 `browser_specific_settings.gecko`（最低版本 `128.0`）及 `data_collection_permissions: { required: ["none"] }`。

### Safari（macOS / iOS）

方式一 — **最省事（无需 Xcode）**：安装 Safari 扩展 [Userscripts](https://apps.apple.com/app/userscripts/id1463298887) 或 [Stay](https://apps.apple.com/app/stay-for-safari/id1591620171)，再点击下方[油猴脚本一键安装](#油猴脚本tampermonkey--violentmonkey--stay)。

方式二 — **原生 Safari 扩展**（需要 macOS + Xcode）：

```bash
npm run build
xcrun safari-web-extension-converter dist/safari --app-name "鱼皮的 X 助手"
```

在 Xcode 中运行一次生成的应用，随后在 **Safari → 设置 → 扩展** 中勾选启用即可。

### 油猴脚本（Tampermonkey / Violentmonkey / Stay）

适用于任意支持用户脚本的桌面与手机浏览器（Chrome、Edge、Firefox、Safari、Orion、Zen、Kiwi 等）：

1. 先安装 [Tampermonkey](https://www.tampermonkey.net/)、[Violentmonkey](https://violentmonkey.github.io/)、[脚本猫 ScriptCat](https://docs.scriptcat.org/) 或 iOS/macOS 上的 [Stay](https://stayfork.app/)。
2. 点击直链一键安装：
   **[一键安装 `yupi-x-helper.user.js`](https://raw.githubusercontent.com/liyupi/yupi-x-helper/main/userscript/yupi-x-helper.user.js)**
3. 刷新 [x.com](https://x.com/home) 即可生效。

## 两种显示模式

点击浏览器右上角的插件图标，可随时切换模式与精确数字显示：

| 模式 | 底部操作栏排布 | 实现原理 | 适合人群 |
|---|---|---|---|
| **保留底部 Grok 模式（默认推荐）** | `回复 · 转帖 · 喜欢 · 曝光量 · Grok · 书签 · 分享` | 不改动 X 开关；直接从本地 React Fiber 读取已下发的 `tweet.views` 与 `liveCounts`，在点赞旁按 100% 原生样式渲染曝光量 | 既想看曝光量、又想保留底部新 Grok 按钮的用户 |
| **经典原生模式** | `回复 · 转帖 · 喜欢 · 曝光量 · 书签 · 分享`（Grok 移回帖子右上角） | 在 React 挂载前本地覆写 `window.__INITIAL_STATE__` 中的 `responsive_web_grok_replaces_view_count_enabled = false`，由 X 原版 `ActionAnalytics` 组件直接渲染 | 习惯以前经典布局、喜欢 Grok 在帖子右上角的用户 |

## 技术原理

X 把时间线上的曝光量藏起来时，**并没有在后端接口里删除这个字段**：

1. 主页 `HomeTimeline`、个人页 `UserTweets`、搜索 `SearchTimeline` 等 GraphQL 接口依然 100% 下发了 `views: { count, state }`，并存入了 X 前端 Redux Store 与 React 组件属性（`tweet.views` 及实时推送 `liveCounts.viewCount`）。
2. X 只是在前端打开了一个名为 `responsive_web_grok_replaces_view_count_enabled` 的灰度开关，把底部操作栏原本属于浏览量的位置换成了 Grok 按钮。
3. **鱼皮的 X 助手**完全基于浏览器本地已有数据工作：默认在点赞旁像素级还原曝光量并与底部 Grok 共存，也支持按需切回原生开关模式。

## 安全与隐私审计

项目全部为明文纯原生 JavaScript，**零第三方运行时依赖**，随时可自行审计，也可运行仓库内置的静态安全检查命令一键验证：

```bash
npm run audit:security
```

| 审计项 | 结果 | 说明 |
|---|---|---|
| **额外网络请求** | **0 次** | `src/` 下无任何 `fetch()`、`XMLHttpRequest`、`sendBeacon`、`WebSocket` 调用 |
| **Cookie / 凭证读取** | **0 次** | 不接触 `document.cookie`、`auth_token`、`ct0` 等任何登录态信息 |
| **外部脚本 / 埋点统计** | **0 个** | 不加载任何远程脚本、字体或第三方统计代码 |
| **DOM XSS 风险面** | **0 处** | 禁用 `innerHTML`、`outerHTML`、`eval`、`new Function`，全程使用 `createElement` 与 `textContent` |
| **扩展权限范围** | **最小化** | 仅申请 `storage`（保存开关设置）和 `activeTab`（弹窗展示状态与一键刷新），仅在 `x.com` / `twitter.com` 运行 |
| **Firefox 隐私声明** | **明确无收集** | 清单显式声明 `data_collection_permissions: { required: ["none"] }` |

## 本地构建

仅需 Node.js 18+，无需 `npm install`（零外部依赖）：

```bash
git clone https://github.com/liyupi/yupi-x-helper.git
cd yupi-x-helper

npm run audit:security   # 运行静态安全与语法审计
npm run build            # 生成 dist/chrome、dist/firefox、dist/safari 与油猴脚本
npm run build:zip        # 同时打包各浏览器发行版 .zip
```

## 目录结构

```text
yupi-x-helper/
├── manifest.json                 # Chromium MV3 清单（仓库根目录可直接加载）
├── src/
│   ├── content-main.js           # 双引擎核心（本地 React Fiber 读数 + 原生开关 + UI 渲染）
│   ├── content-bridge.js         # 多浏览器存储与弹窗状态桥接（Chrome / Firefox / Safari）
│   ├── safari-injector.js        # Safari MAIN world 兼容加载器
│   ├── popup.html / .css / .js   # 自适应深浅色主题的弹窗控制面板
├── icons/                        # 16 / 32 / 48 / 128 px 插件图标
├── userscript/
│   └── yupi-x-helper.user.js     # 自动生成的通用油猴脚本（@grant none）
├── scripts/
│   └── build.mjs                 # 零依赖安全审计与多浏览器构建打包脚本
├── assets/                       # 演示截图
├── README.md                     # 英文文档
├── README.zh-CN.md               # 简体中文文档
└── LICENSE                       # MIT 开源协议
```

## 常见问题

**用了这个插件会被 X 限流或封号吗？**
不会。X 的限流与风控针对的是自动化高频调用后端接口的行为。本插件**不向 X 服务器多发任何 1 个网络请求**，只读取页面本来就已经拉取到本地内存的数据；在 X 服务器看来，你的流量与正常裸奔刷网页完全一致。

**显示的曝光量（浏览数）100% 准确吗？**
是的。数字直接来自 X 官方下发的 `views.count` 与实时推送的 `liveCounts.viewCount`，与你点开单条帖子详情看到的浏览数完全同源、分毫不差。

**会覆盖掉新版底部的 Grok 按钮吗？**
不会。默认模式（保留底部 Grok 模式）会完整保留底部的 Grok 按钮，同时在点赞按钮旁优雅地展示曝光量。如果你想把 Grok 移回帖子右上角，也可以在弹窗中切到「经典原生模式」。

**支持暗黑模式、暗蓝模式和浅色模式吗？**
支持。按钮颜色与字体实时继承相邻的回复/点赞按钮样式，并按 X 页面语言自动匹配中/英/日/韩数字缩写格式。

**如果以后 X 删掉了 `responsive_web_grok_replaces_view_count_enabled` 开关怎么办？**
默认的「保留底部 Grok 模式」完全不依赖该开关，只要时间线数据里还有 `views.count` 就能持续正常工作；即使切到经典原生模式，在开关失效后也会自动无感降级到兼容引擎。

## 作者

由 **程序员鱼皮（liyupi）** 开源维护，其他开源项目见 [编程导航 CodeFather](https://github.com/liyupi/codefather)、[VibeFather](https://github.com/liyupi/vibefather) 与 [AI 大模型世界](https://github.com/liyupi/ai-model-world)。

- X（Twitter）：[@yupi996](https://x.com/yupi996)
- GitHub：[@liyupi](https://github.com/liyupi)

## 开源协议

本项目基于 [MIT](LICENSE) 协议开源。

如果「鱼皮的 X 助手」帮你找回了熟悉的 X 时间线，点个 ⭐ 能让更多人发现它。
