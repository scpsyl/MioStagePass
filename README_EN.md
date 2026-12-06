**Language / 语言 / 言語**: [简体中文](README.md) | **English** | [日本語](README_JA.md)

---

# MioStagePass v2.1 — All-Scene Sandbox Pass & 100% Gallery Plugin for *A Simple Life with My Unobtrusive Sister*

> **Copyright & Fair-Use Compliance Notice**  
> This repository contains **pure JavaScript plugin code and installer scripts ONLY**. It **does NOT include or distribute any copyrighted game binaries, save files, images, audio, or commercial assets**. *A Simple Life with My Unobtrusive Sister (存在感薄い妹との簡単生活)* is a commercial game by Shiroin / Gyakuryu Chakai — please purchase an official copy via DLsite, itch.io, Steam, or Ci-en and apply this plugin to your own local installation.

---

## 1. Supported Game Versions & Multilingual Support

### Verified Game Versions
| Platform | Verified Versions | Notes |
| --- | --- | --- |
| **Windows PC** | `ver 1.5.0` – `1.5.2+rev.2` | All 102 scene entries, 96/96 gallery unlock, and 61 top-right Recall buttons verified in-engine. |
| **Android APK** | `ver 1.5.0` / `1.5.1+rev.1` (itch APK) & hot-updated `1.5.2+` | 100% compatible with all 102 scenes & assets. Automatically adapts gallery count (`90/90` on `1.5.0/1.5.1`, `96/96` on `1.5.2+`). |

*Note: Requires the native `Shiroin_RecallStage` and `Shiroin_SceneGalleryA` architecture introduced in `ver 1.5.x`. Legacy `1.4.x` and older versions are not supported.*

### Built-In Multilingual Support (EN / JP / CN + All 14 Official Locales)
- **Single-File Automatic Detection**: Reads your in-game language setting (`ConfigManager.language`) automatically:
  - **English (`EN`)**: Full English UI and handcrafted English titles & route descriptions for all 102 scenes.
  - **Japanese (`JP`)**: Full native Japanese UI and scene descriptions.
  - **Simplified & Traditional Chinese (`CN` / `TW`)**: Full Chinese UI and scene descriptions.
  - **Other Official Game Languages (`KR`, `RU`, `ES`, `FR`, `PT-BR`, `VN`, `ID`, `TH`, `UA`, `IT`)**: Displays clean English UI while automatically prepending your language's official localized gallery card title from the game database!
- **One-Click In-Panel Switcher & Cross-Language Search**: Click `🌐 Auto / ZH / JA / EN` on the top bar anytime to switch UI language on the fly. The search bar matches across English, Japanese, and Chinese keywords simultaneously.

### How Future Game Updates (`1.5.3` / `1.6.x`) Are Handled
- **In-Game Auto-Updates**:
  - **PC**: If an in-game update overwrites `plugins.js`, simply run `install_scenejump.bat` again (takes 1 second).
  - **Android**: Following the recommended **`index.html` hook method** below keeps the plugin active **even after running in-game online hot-updates** on your phone!
- **Crash-Safe Forward Compatibility**: Every custom scene checks event existence and catches structure changes — if a future game patch renumbers an old map event, SceneJump shows a gentle notice and safely restores your original map without ever crashing or corrupting saves.

---

## 2. Key Features

1. **Zero Save-File Dependency**: Works immediately on a brand-new install (even 1 second after clicking *New Game*) or on any existing save file.
2. **102 Standalone Sandbox Scenes**: Includes **6 category tabs** and **live keyword search**, covering all 13 official recalls + all 46 remaining gallery scenes + 28 hidden non-gallery SLG daily/special events & route variants. Every scene automatically pre-configures time, stats, skills, and required items in a temporary `RecallStage` world and **restores your exact original map & save state upon exit**.
3. **Clean 100% Gallery & Polaroid Unlock (No "ZAKO" Cheater Flag)**: Unlocks all Home Gallery entries (including unblocking the hidden placeholder entries & all static CG variants), all 35 Abyss Polaroids, and Fallen Church (`#480` Nun Mio, with 2nd-visit habit-strip option ready) **without triggering the official cheat code's permanent `ZAKO` status**. Also enables the top-right **Recall** button on every static CG viewer page!
4. **Native Android Touch Support**: Automatically renders a **draggable, position-saving `✦ Scene Jump` floating capsule** on Android (`Utils.isMobileDevice()`), supports a **3-finger tap gesture** anywhere on screen, and adapts cleanly to compact landscape phone screens.
5. **Safety & Stream-Safe Mode**: Blocks internal event `autosave` calls while inside RecallStage (protecting Autosave Slot 0), prevents crash transfers to Map 0 / Map 1, and includes a one-click **`🛡️ Stream Safe`** mosaic toggle.

---

## 3. Installation Guide (Bring Your Own Official Game)

### Option A: Windows PC (1-Click Installer)

1. Place the `MioStagePass` folder inside your game's root directory (next to `Game.exe` and the `bin` folder).
2. Double-click **`install_scenejump.bat`** (automatically locates `plugins.js` and backs up the original as `plugins.js.bak_scenejump`).
3. Launch `Game.exe`, enter any map (Load Game or New Game), and press **`F10`** (or **`Ctrl+J`**).
4. To uninstall cleanly, double-click **`uninstall_scenejump.bat`**.

### Option B: Official Android `.apk` (DIY Injection via MT Manager / APK Editor)

> **Important**: Re-signing an APK changes its signature. If you already have an existing install with progress on your phone, **back up your saves first using the game's built-in Cloud Save or Export Save feature**, then uninstall the old app before installing your re-signed APK.

Recommended **`index.html` Hook Method** (simplest edit on mobile, zero JSON comma risk, and **survives in-game online hot-updates**):

1. Open **MT Manager** (or APK Editor Studio on PC) and open your official `.apk` file in **View** mode.
2. Navigate to **`assets/www/js/plugins/`** and add **`MTool_SceneJump.js`** into that folder.
3. Go back to **`assets/www/`**, open **`index.html`** (~16 lines), and add one line right below `<script type="text/javascript" src="js/main.js"></script>`:
   ```html
   <script type="text/javascript" src="js/plugins/MTool_SceneJump.js"></script>
   ```
4. Save, check **Auto-Sign**, and install the resulting `.apk`.
5. Once in-game on any map, tap the draggable **`✦ Scene Jump`** button in the top-right corner (or **tap with 3 fingers simultaneously**) to open the panel!

### Option C: Steam Deck / Linux / macOS / JoiPlay (Manual 2-Step Setup)

1. Copy `MTool_SceneJump.js` into `bin/www/js/plugins/` (or `www/js/plugins/`).
2. Open `bin/www/js/plugins.js` in a UTF-8 text editor and insert the following line right before the closing `];` at the bottom of the file:
   ```json
   ,{"name":"MTool_SceneJump","status":true,"description":"[v2.1] All-Scene Jump & Full Gallery (CN/JP/EN)","parameters":{}}
   ```

---

## 4. Repository Contents

- `MTool_SceneJump.js` — Standalone plugin (zero external dependencies, CN/JP/EN + 14-locale auto-sync, PC & Android ready)
- `install_scenejump.bat` / `uninstall_scenejump.bat` — Locale-safe ASCII Windows installer & uninstaller
- `install_scenejump.ps1` — Auto-detecting PowerShell installer script
- `README.md` / `README_EN.md` / `README_JA.md` — Documentation in Chinese, English, and Japanese
- `EVENTS.md` / `EVENTS_EN.md` / `EVENTS_JA.md` — Complete 102-scene & gallery trigger reference in CN / EN / JA
- `LICENSE` — MIT License & original game copyright compliance notice
