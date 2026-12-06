<div align="center">
  <img src="assets/icon.png" width="116" height="116" alt="MioStagePass Logo" />
  <h1>MioStagePass</h1>
  <p><b>All-Scene Sandbox Pass & Clean 100% Gallery Toolkit for <i>A Simple Life with My Unobtrusive Sister</i></b></p>

  <p>
    <a href="https://github.com/scpsyl/MioStagePass/releases/latest"><img src="https://img.shields.io/github/v/release/scpsyl/MioStagePass?style=flat-square&color=8a63d2&label=Release" alt="Release" /></a>
    <img src="https://img.shields.io/badge/Game-v1.5.0%20~%201.5.2%2B-ff8fb8?style=flat-square" alt="Supported Game Versions" />
    <img src="https://img.shields.io/badge/Platform-Windows%20%7C%20Android-4ac29b?style=flat-square" alt="Platform" />
    <img src="https://img.shields.io/badge/I18N-EN%20%7C%20JP%20%7C%20CN%20%2B14-e8b357?style=flat-square" alt="Languages" />
    <a href="LICENSE"><img src="https://img.shields.io/github/license/scpsyl/MioStagePass?style=flat-square&color=5b78c7" alt="License" /></a>
  </p>

  <p>
    <a href="README.md">简体中文</a> · <b>English</b> · <a href="README_JA.md">日本語</a> · <a href="EVENTS_EN.md">📖 102-Scene Reference</a> · <a href="https://github.com/scpsyl/MioStagePass/releases/latest">📦 Download Latest Release</a>
  </p>

  <br />
  <img src="assets/demo.gif" width="880" alt="MioStagePass Interactive Demo" />
  <p><sub>▲ Live Panel Demo: 102 Standalone Sandbox Scenes · Instant EN/JP/CN Switch · Cross-Language Search · Stream-Safe Mosaic</sub></p>
</div>

---

> [!IMPORTANT]
> **Copyright & Fair-Use Compliance Notice**  
> This repository distributes **ONLY original JavaScript plugin code, installer scripts, and documentation (MIT License)**. It **does NOT contain or redistribute any copyrighted game binaries, save files, artwork, or audio**. *A Simple Life with My Unobtrusive Sister (存在感薄い妹との簡単生活)* is a commercial game by Shiroin / Gyakuryu Chakai — please purchase an official copy on DLsite, itch.io, Steam, or Ci-en and apply this plugin locally.

---

## ✨ Highlights

| Feature | What It Does |
| :--- | :--- |
| 🎫 **Zero Save Dependency** | Works immediately on any existing save or **1 second after starting a New Game** — no external save replacement required. |
| 🎭 **102 Sandbox Scenes** | Covers all 13 official recalls + 46 remaining gallery scenes + 28 hidden non-gallery daily/special routes. Runs inside an isolated `RecallStage` world with all prerequisites pre-configured and **restores 100% of your original progress on exit**. |
| 🏆 **Clean Gallery (No `ZAKO`)** | Unlocks all Home Gallery cards (incl. 5 hidden placeholders & all CG layer variants), 35 Abyss Polaroids, and Fallen Church **without triggering the official cheat code's permanent `ZAKO` flag**, while enabling top-right **Recall** buttons on all static CG cards. |
| 🌐 **EN / JP / CN + 14 Locales** | Single-file auto-detection via `ConfigManager.language`, live `🌐 Auto / ZH / JA / EN` switcher, automatic localized gallery title sync across all 14 official game languages, and **cross-language search** (`onigiri` / `おにぎり` / `饭团`). |
| 📱 **Desktop & Android Ready** | Press `F10` / `Ctrl+J` on PC, or use the **draggable, position-saving `✦ Scene Jump` touch capsule** and **3-finger tap gesture** on Android with compact landscape styling. |
| 🛡️ **Crash & Stream Protection** | Blocks internal `autosave` inside recalls (protecting Slot 0), prevents invalid Map 0 / Map 1 crash transfers, and includes a one-click **`🛡️ Stream Safe`** mosaic toggle. |

---

## 🖼️ Interface Showcase

### 1. Native Multilingual UI (English / Japanese / Chinese + 14 Official Locales)
<div align="center">
  <img src="assets/preview-i18n.png" width="100%" alt="Multilingual UI Preview" />
</div>

### 2. Android Touch Capsule, 3-Finger Tap & Compact Landscape Layout
<div align="center">
  <img src="assets/preview-android.png" width="100%" alt="Android Mobile Preview" />
</div>

---

## 🚀 Quick Start (Bring Your Own Official Game)

### Option A: Windows PC (1-Click Installer)

1. Download **`MioStagePass-v2.1.0.zip`** from [Releases](https://github.com/scpsyl/MioStagePass/releases/latest) and place the extracted `MioStagePass` folder in your game root (next to `Game.exe` and `bin`).
2. Double-click **`install_scenejump.bat`** (automatically backs up `plugins.js` and injects the plugin).
3. Launch `Game.exe`, enter any map, and press **`F10`** (or **`Ctrl+J`**).
4. *Clean Uninstall*: Double-click **`uninstall_scenejump.bat`** anytime to restore original files.

### Option B: Official Android `.apk` (1-Minute Setup via MT Manager)

> [!WARNING]
> Re-signing an APK changes its signature. If you have an existing install with progress on your phone, **back up your saves first via the game's built-in Cloud Save or Export Save**, then uninstall the old app before installing your re-signed APK.

Recommended **`index.html` Hook Method** (zero JSON comma risk and **survives in-game online hot-updates**):

1. Open your official `.apk` in **MT Manager** (or APK Editor Studio on PC) in **View** mode.
2. Navigate to **`assets/www/js/plugins/`** and add **`MTool_SceneJump.js`**.
3. Open **`assets/www/index.html`** and add one line right below `<script type="text/javascript" src="js/main.js"></script>`:
   ```html
   <script type="text/javascript" src="js/plugins/MTool_SceneJump.js"></script>
   ```
4. Save with **Auto-Sign** enabled and install. In-game, tap the **`✦ Scene Jump`** floating button (or **3-finger tap anywhere**) to open the panel!

<details>
<summary><b>💻 Option C: Steam Deck / Linux / macOS / JoiPlay Manual 2-Step Setup (Click to expand)</b></summary>

1. Copy `MTool_SceneJump.js` into `bin/www/js/plugins/` (or `www/js/plugins/`).
2. Open `bin/www/js/plugins.js` (UTF-8 without BOM) and insert right before the closing `];`:
   ```json
   ,{"name":"MTool_SceneJump","status":true,"description":"[MioStagePass v2.1] All-Scene Sandbox Pass & Full Gallery (CN/JP/EN)","parameters":{}}
   ```
</details>

---

## 📌 Supported Versions & Future Updates

| Platform | Verified Versions | Update & Compatibility Notes |
| :--- | :--- | :--- |
| **Windows PC** | `ver 1.5.0` – `1.5.2+rev.2` | All 102 scenes, 96/96 gallery entries, and 61 top-right Recall buttons verified. Re-run `install_scenejump.bat` if a game patch overwrites `plugins.js`. |
| **Android APK** | `ver 1.5.0` / `1.5.1+rev.1` & hot-updated `1.5.2+` | Automatically adapts gallery count (`90/90` on `1.5.0/1.5.1`, `96/96` on `1.5.2+`). Survives in-game online hot-updates when mounted via `index.html`. |

*Note: Requires the `Shiroin_RecallStage` system introduced in `ver 1.5.x` (`1.4.x` is unsupported). Built-in existence guards safely return you to your map without crashing if a future update alters an event.*

---

## 📄 License

Released under the [MIT License](LICENSE). If **MioStagePass** saved you hours of dungeon grinding, consider leaving a **Star ⭐**!
