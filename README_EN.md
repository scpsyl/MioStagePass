<div align="center">
  <img src="assets/icon.png" width="116" height="116" alt="MioStagePass Logo" />
  <h1>MioStagePass</h1>
  <p><b>All-Scene Sandbox Pass, Home & Abyss QoL Suite, and Clean 100% Gallery Toolkit for <i>A Simple Life with My Unobtrusive Sister</i></b></p>

  <p>
    <a href="https://github.com/scpsyl/MioStagePass/releases/latest"><img src="https://img.shields.io/github/v/release/scpsyl/MioStagePass?style=flat-square&color=8a63d2&label=Release" alt="Release" /></a>
    <a href="https://scpsyl.github.io/MioStagePass/patcher.html"><img src="https://img.shields.io/badge/Web_Patcher-Browser_1--Click-ff6ea8?style=flat-square" alt="Web Patcher" /></a>
    <img src="https://img.shields.io/badge/Game-v1.5.0%20~%201.5.2%2B-ff8fb8?style=flat-square" alt="Supported Game Versions" />
    <img src="https://img.shields.io/badge/Platform-Windows%20%7C%20Android-4ac29b?style=flat-square" alt="Platform" />
    <img src="https://img.shields.io/badge/I18N-EN%20%7C%20JP%20%7C%20CN%20%2B14-e8b357?style=flat-square" alt="Languages" />
    <a href="LICENSE"><img src="https://img.shields.io/github/license/scpsyl/MioStagePass?style=flat-square&color=5b78c7" alt="License" /></a>
  </p>

  <p>
    <a href="README.md">简体中文</a> · <b>English</b> · <a href="README_JA.md">日本語</a> · <a href="https://scpsyl.github.io/MioStagePass/patcher.html">🌐 Online Web Patcher</a> · <a href="EVENTS_EN.md">📖 102-Scene Reference</a> · <a href="https://github.com/scpsyl/MioStagePass/releases/latest">📦 Download Latest Release</a>
  </p>

  <br />
  <img src="assets/demo.gif" width="880" alt="MioStagePass Interactive Demo" />
  <p><sub>▲ Live Panel Demo: 5 Built-In Workspaces · 102 Sandbox Scenes · Instant EN/JP/CN Switch · Cross-Language Search</sub></p>
</div>

---

> [!IMPORTANT]
> **Copyright & Fair-Use Compliance Notice**  
> This repository distributes **ONLY original JavaScript plugin code, installer tools, and documentation (MIT License)**. It **does NOT contain or redistribute any copyrighted game binaries, save files, artwork, or audio**. *A Simple Life with My Unobtrusive Sister (存在感薄い妹との簡単生活)* is a commercial game by Shiroin / Gyakuryu Chakai — please purchase an official copy on DLsite, itch.io, Steam, or Ci-en and apply this plugin locally.

---

## ✨ v3.0 — Five Integrated Workspaces

| Workspace | Key Capabilities |
| :--- | :--- |
| 🎭 **Scene Stage (102)** | Works 1 second into a New Game or on any save. Covers 13 official recalls + 46 remaining gallery scenes + 28 hidden daily/special branches in an isolated `RecallStage` world with **100% state restoration** and `autosave` protection. |
| 🏠 **Home & Stats Console** | Purpose-built for this game's stripped variable table: live steppers for **Red / Purple / Gold / White / Black Hearts** (syncs HUD live), Mood, Arousal, Guilt, & In-Heat/2× Gain buffs; 1-click **Morning / Noon / Evening / Night**, **Freeze Time**, **Heatwave / Rainy Weather**, plus a **4-point 'ZAKO' Cheater Flag Cleanser** for old saves! |
| ⚔️ **Abyss Action QoL** | Built specifically for `QJ-MPMZLib` real-time ARPG combat: **God Mode** (blocks projectiles, contact damage & pitfall deaths), **`1x – 3x` Global Game Speed**, **No-Clip & Move Speed Override**, **1-Click Full Heal & Curse Cleanse**, and **Safe Return Home with All Loot**. |
| 🎒 **Clean Item Box** | 100% Zero-ZAKO supplies: Gold controls, **Restock All Cooking Ingredients (+10)**, **Key Story Items & Outfits** (Elixir Rubrum, Anything-Goes Ticket, Summer Set, JoyStation V, Nurse Outfit, Weather Dolls…), plus **clean unlock of all 6 Secret Cheat Artifacts** (with ZAKO class equip lock removed!). |
| ⚙️ **Save & Settings** | **Anywhere Save & Load** (bypassing the bedroom desk restriction, auto-locked inside recalls for save safety), **Custom Hotkey Recorder**, **Floating Capsule visibility/scale/opacity controls**, and clean **96/96 Gallery & Top-Right Recall Button Unlock**. |

---

## 🖼️ Interface Showcase

### 1. v3.0 QoL Workspaces & Browser Drag-and-Drop Web Patcher
<div align="center">
  <img src="assets/preview-workspaces.png" width="100%" alt="MioStagePass v3.0 Workspaces & Web Patcher" />
</div>

### 2. Native Multilingual UI (English / Japanese / Chinese + 14 Official Locales)
<div align="center">
  <img src="assets/preview-i18n.png" width="100%" alt="Multilingual UI Preview" />
</div>

### 3. Android Touch Capsule, 3-Finger Tap & Compact Landscape Layout
<div align="center">
  <img src="assets/preview-android.png" width="100%" alt="Android Mobile Preview" />
</div>

---

## 🚀 Quick Start (Bring Your Own Official Game)

### Option A: 🌐 Browser Drag-and-Drop Web Patcher (Zero Scripts · Easiest on PC)

1. Open **[https://scpsyl.github.io/MioStagePass/patcher.html](https://scpsyl.github.io/MioStagePass/patcher.html)** in Desktop **Chrome or Edge**.
2. Drag and drop your game root folder (containing `Game.exe`) onto the page (or click **Pick Game Folder**) and grant local folder write access.
3. Your browser patches `MTool_SceneJump.js` (`v3.0`) and backs up `plugins.js.bak_scenejump` directly on disk in 1 second — zero uploads, zero `.bat` warnings, and 1-click uninstall anytime!

### Option B: Windows Local 1-Click Installer

1. Download **`MioStagePass-v3.0.0.zip`** from [Releases](https://github.com/scpsyl/MioStagePass/releases/latest) and place the extracted `MioStagePass` folder in your game root (next to `Game.exe` and `bin`).
2. Double-click **`install_scenejump.bat`**.
3. Launch `Game.exe`, enter any map, and press **`F10`** (or **`Ctrl+J`**, customizable in Settings).

### Option C: Official Android `.apk` (1-Minute Setup via MT Manager)

> [!WARNING]
> Re-signing an APK changes its signature. If you have an existing install with progress on your phone, **back up your saves first via the game's built-in Cloud Save or Export Save**, then uninstall the old app before installing your re-signed APK.

1. Open your official `.apk` in **MT Manager** in **View** mode.
2. Add **`MTool_SceneJump.js`** into **`assets/www/js/plugins/`**.
3. Edit **`assets/www/index.html`** and add one line right below `<script type="text/javascript" src="js/main.js"></script>`:
   ```html
   <script type="text/javascript" src="js/plugins/MTool_SceneJump.js"></script>
   ```
4. Save with **Auto-Sign** enabled and install. Tap the **`✦ Scene Jump`** floating capsule (or **3-finger tap anywhere**) in-game!

<details>
<summary><b>💻 Option D: Steam Deck / Linux / macOS / JoiPlay Manual 2-Step Setup (Click to expand)</b></summary>

1. Copy `MTool_SceneJump.js` into `bin/www/js/plugins/` (or `www/js/plugins/`).
2. Open `bin/www/js/plugins.js` (UTF-8 without BOM) and insert right before the closing `];`:
   ```json
   ,{"name":"MTool_SceneJump","status":true,"description":"[MioStagePass v3.0] All-Scene Sandbox Pass, Home/Abyss QoL & Clean Gallery (CN/JP/EN)","parameters":{}}
   ```
</details>

---

## 📄 License

Released under the [MIT License](LICENSE). If **MioStagePass** saved you hours of dungeon grinding, consider leaving a **Star ⭐**!
