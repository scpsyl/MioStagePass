<div align="center">
  <img src="assets/icon.png" width="116" height="116" alt="MioStagePass Logo" />
  <h1>MioStagePass · 澪之舞台通行证</h1>
  <p><b>《和存在感薄弱妹妹一起的简单生活》全事件无损沙盒跳转 & 纯净全图鉴通行证插件</b></p>

  <p>
    <a href="https://github.com/scpsyl/MioStagePass/releases/latest"><img src="https://img.shields.io/github/v/release/scpsyl/MioStagePass?style=flat-square&color=8a63d2&label=Release" alt="Release" /></a>
    <img src="https://img.shields.io/badge/Game-v1.5.0%20~%201.5.2%2B-ff8fb8?style=flat-square" alt="Supported Game Versions" />
    <img src="https://img.shields.io/badge/Platform-Windows%20%7C%20Android-4ac29b?style=flat-square" alt="Platform" />
    <img src="https://img.shields.io/badge/I18N-CN%20%7C%20JP%20%7C%20EN%20%2B14-e8b357?style=flat-square" alt="Languages" />
    <a href="LICENSE"><img src="https://img.shields.io/github/license/scpsyl/MioStagePass?style=flat-square&color=5b78c7" alt="License" /></a>
  </p>

  <p>
    <b>简体中文</b> · <a href="README_EN.md">English</a> · <a href="README_JA.md">日本語</a> · <a href="EVENTS.md">📖 102 全场景触发图鉴</a> · <a href="https://github.com/scpsyl/MioStagePass/releases/latest">📦 下载 Release 安装包</a>
  </p>

  <br />
  <img src="assets/demo.gif" width="880" alt="MioStagePass Interactive Demo" />
  <p><sub>▲ 实机面板演示：102 独立沙盒直达 · 一键切换中/日/英 · 跨语种混合搜索 · 内置「录屏打码」脱敏开关</sub></p>
</div>

---

> [!IMPORTANT]
> **正版支持与开源合规声明**  
> 本仓库**仅包含原创 JavaScript 插件源码、跨平台安装脚本与说明文档（MIT License）**，**不包含、亦不分发任何原游戏本体、存档、立绘或音频资源**。《和存在感薄弱妹妹一起的简单生活 / 存在感薄い妹との簡単生活》为逆流茶会（Shiroin）开发的商业作品，请前往官方渠道（DLsite / itch.io / Steam / Ci-en）购买支持正版后，在本地配合本插件使用。

---

## ✨ 核心特性

| 功能模块 | 亮点说明 |
| :--- | :--- |
| 🎫 **免存档开箱即用** | 无需下载或覆盖任何存档，**新开档进入地图第 1 秒**或读取任意既有存档即可随时呼出面板。 |
| 🎭 **102 独立沙盒场景** | 涵盖 13 个官方原生回想 + 46 个补全画廊演出 + 28 个未入画廊隐藏日常/特殊分支；在独立 `RecallStage` 临时世界中自动配齐时间、好感、技能与道具，**退出后 100% 原样恢复原进度**。 |
| 🏆 **纯净全图鉴（零杂鱼标）** | 一键点亮全部家中画廊（含 5 个隐藏占位条目与全图层差分）、35 张深渊拍立得与堕落圣堂，**绝不触发官方作弊码永久附加的「杂鱼（ZAKO）」标记**，并为全部静态 CG 卡补齐右上角「回想」按钮。 |
| 🌐 **中/日/英 + 14 语种联动** | 单文件自动读取 `ConfigManager.language` 同步界面语言，支持面板顶部一键切语言及**跨语种混合检索**（如搜 `480`、`饭团`、`おにぎり`、`onigiri` 均可命中）。 |
| 📱 **PC & 安卓双端原生体验** | PC 支持 `F10` / `Ctrl+J` 呼出；Android 自动生成**可拖动并记忆位置的半透明悬浮胶囊**，支持**三指轻触屏幕**手势与手机横屏紧凑排版。 |
| 🛡️ **防崩档 & 录屏打码防护** | 回想中自动屏蔽内部 `autosave`（严防覆盖 0 号自动档），拦截修改器误传空地图崩溃，并内置 **「🛡️ 录屏打码」** 一键模糊敏感词条与封面。 |

---

## 🖼️ 界面与多端预览

### 1. 中 / 日 / 英三语原生界面 + 官方 14 语言自动联动
<div align="center">
  <img src="assets/preview-i18n.png" width="100%" alt="Multilingual UI Preview" />
</div>

### 2. Android 触屏悬浮球、三指手势与横屏紧凑布局
<div align="center">
  <img src="assets/preview-android.png" width="100%" alt="Android Mobile Preview" />
</div>

---

## 🚀 快速安装指南（自备正版游戏）

### 方式 A：Windows PC 版一键安装（推荐）

1. 前往 [Releases](https://github.com/scpsyl/MioStagePass/releases/latest) 下载 **`MioStagePass-v2.1.0.zip`**，解压后将 `MioStagePass` 文件夹放入游戏根目录（与 `Game.exe` 和 `bin` 同级）。
2. 双击运行 **`一键安装插件.bat`**（非中文系统可运行纯英文命名的 **`install_scenejump.bat`**，会自动备份原 `plugins.js`）。
3. 启动游戏进入任意地图，按 **`F10`**（或 **`Ctrl+J`**）打开通行证面板！
4. *无损卸载*：随时双击 **`一键卸载插件.bat`**（或 **`uninstall_scenejump.bat`**）即可秒回纯净原版。

### 方式 B：Android 官方 `.apk` 自助注入（MT 管理器 1 分钟搞定）

> [!WARNING]
> APK 重新签名后签名会改变。若手机里已装有旧版且有重要存档，请**务必先在原游戏内使用「云存档」或「导出存档」备份进度**，卸载旧包后再安装重签名包。

推荐采用 **「`index.html` 挂载法」**（无需改动复杂的 `plugins.js`，零标点报错风险，且**免疫游戏内在线热更新覆盖**）：

1. 在手机打开 **MT 管理器**，点击你的正版 `.apk` 选择 **「查看」**。
2. 进入包内 **`assets/www/js/plugins/`** 目录，将 **`MTool_SceneJump.js`** 添加进去。
3. 退回 **`assets/www/`** 目录，编辑 **`index.html`**，在 `<script type="text/javascript" src="js/main.js"></script>` **正下方新增一行**：
   ```html
   <script type="text/javascript" src="js/plugins/MTool_SceneJump.js"></script>
   ```
4. 保存并勾选 **「自动签名」** 安装，进入地图后点击右上角 **「✦ 场景跳转」悬浮球**（或**三指同时轻触屏幕**）即可使用！

<details>
<summary><b>💻 方式 C：Steam Deck / Linux / macOS / JoiPlay 纯手动两步配置（点击展开）</b></summary>

1. 将 `MTool_SceneJump.js` 复制到游戏的 `bin/www/js/plugins/`（或 `www/js/plugins/`）目录下。
2. 用 UTF-8 编辑器打开 `bin/www/js/plugins.js`，在末尾 `];` **之前**追加一行：
   ```json
   ,{"name":"MTool_SceneJump","status":true,"description":"[MioStagePass v2.1] All-Scene Sandbox Pass & Full Gallery (CN/JP/EN)","parameters":{}}
   ```
</details>

---

## 📌 支持版本与后续更新说明

| 平台 | 已实机验证版本 | 兼容性与热更说明 |
| :--- | :--- | :--- |
| **Windows PC** | `ver 1.5.0` ～ `1.5.2+rev.2` | 102 个场景、96/96 全收集与 61 张卡片右上角「回想」按钮全部实测通过；游戏热更若覆盖 `plugins.js`，重跑一次 `.bat` 即可 1 秒恢复。 |
| **Android APK** | `ver 1.5.0` / `1.5.1+rev.1` 及热更 `1.5.2+` | 自动识别画廊总数（`1.5.0/1.5.1` 显示 `90/90`，`1.5.2+` 显示 `96/96`）；使用 `index.html` 挂载法后，手机端执行游戏内在线热更依然永久生效。 |

*注：本插件基于 `ver 1.5.x` 原生 `Shiroin_RecallStage` 架构构建，不支持早期 `1.4.x` 旧版本。未来若游戏大版本调整个别旧事件结构，内置异常兜底保护会自动温和提示并安全退回原地图，绝不卡死或毁档。*

---

## 📂 仓库结构

```text
MioStagePass/
├── MTool_SceneJump.js          # 核心单文件插件（零外部依赖 · PC/Android · 中/日/英+14语种）
├── install_scenejump.bat       # 跨语系通用 Windows 一键安装入口
├── uninstall_scenejump.bat     # 跨语系通用 Windows 一键卸载入口
├── 一键安装插件.bat / 一键卸载插件.bat  # 中文快捷安装与卸载脚本
├── install_scenejump.ps1       # 自动路径探测 PowerShell 注入脚本
├── README.md / _EN / _JA       # 中 / 英 / 日三语项目说明
├── EVENTS.md / _EN / _JA       # 中 / 英 / 日全 102 场景编号与正常触发条件总表
└── LICENSE                     # MIT 开源协议与著作权归属声明
```

---

## 📄 开源协议

本项目基于 [MIT License](LICENSE) 开源。若这个小工具帮你省下了枯燥刷深渊的时间，欢迎点一颗 **Star ⭐** 支持！
