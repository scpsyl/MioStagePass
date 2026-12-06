<div align="center">
  <img src="assets/icon.png" width="116" height="116" alt="MioStagePass Logo" />
  <h1>MioStagePass · 回想ステージ通行証</h1>
  <p><b>『存在感薄い妹との簡単生活』全イベント自由ジャンプ ＆ クリーン全ギャラリー解放プラグイン</b></p>

  <p>
    <a href="https://github.com/scpsyl/MioStagePass/releases/latest"><img src="https://img.shields.io/github/v/release/scpsyl/MioStagePass?style=flat-square&color=8a63d2&label=Release" alt="Release" /></a>
    <img src="https://img.shields.io/badge/Game-v1.5.0%20~%201.5.2%2B-ff8fb8?style=flat-square" alt="Supported Game Versions" />
    <img src="https://img.shields.io/badge/Platform-Windows%20%7C%20Android-4ac29b?style=flat-square" alt="Platform" />
    <img src="https://img.shields.io/badge/I18N-JA%20%7C%20CN%20%7C%20EN%20%2B14-e8b357?style=flat-square" alt="Languages" />
    <a href="LICENSE"><img src="https://img.shields.io/github/license/scpsyl/MioStagePass?style=flat-square&color=5b78c7" alt="License" /></a>
  </p>

  <p>
    <a href="README.md">简体中文</a> · <a href="README_EN.md">English</a> · <b>日本語</b> · <a href="EVENTS_JA.md">📖 全 102 シーン完全図鑑</a> · <a href="https://github.com/scpsyl/MioStagePass/releases/latest">📦 最新版ダウンロード</a>
  </p>

  <br />
  <img src="assets/demo.gif" width="880" alt="MioStagePass Interactive Demo" />
  <p><sub>▲ 実機パネルデモ：全 102 シーン即座再生 ・ 日/中/英ワンクリック切替 ・ 言語横断検索 ・ 配信モザイク搭載</sub></p>
</div>

---

> [!IMPORTANT]
> **正規品利用・オープンソース規約に関するお願い**  
> 本リポジトリには**独自実装の JavaScript プラグインコード・導入スクリプト・ドキュメントのみ（MIT License）**が含まれており、**ゲーム本体・セーブデータ・画像・音声などの著作物は一切含まれておりません**。『存在感薄い妹との簡単生活』は逆流茶会（Shiroin 様）の有償作品です。DLsite・itch.io・Steam・Ci-en 等の公式販売サイトにて正規品をご購入の上、ローカル環境に導入してご利用ください。

---

## ✨ 主な特徴

| 機能 | 概要 |
| :--- | :--- |
| 🎫 **セーブ不要・開始1秒から利用可** | 外部セーブデータの差し替えは一切不要。**ニューゲーム直後**でも既存セーブデータからでも即座に呼び出せます。 |
| 🎭 **全 102 シーン独立サンドボックス** | 公式回想 13 種＋残り全ギャラリー演出 46 種＋ギャラリー外の隠し日常/特殊分岐 28 種を収録。一時空間 `RecallStage` 内で前提条件を自動セットし、**終了後は元の進行状況へ 100% 完全復元**されます。 |
| 🏆 **「雑魚」フラグなし全ギャラリー解放** | 未開放隠し枠 5 種・全レイヤー差分・深淵チェキ 35 枚・堕落聖堂をワンクリックでクリーン解放。**公式チートのような永続「雑魚（ZAKO）」状態は一切付与されず**、全静止画カードの右上に「回想」ボタンを追加します。 |
| 🌐 **日/中/英＋公式 14 言語自動連動** | ゲーム内言語（`ConfigManager.language`）を自動認識して日本語 UI で表示。ワンクリック言語切替および日・中・英キーワード横断検索（`おにぎり` / `onigiri` / `饭团`）に対応。 |
| 📱 **PC ＆ Android タッチ操作対応** | PC 版は `F10` / `Ctrl+J` キーで起動。スマホ版は**ドラッグ移動＆位置記憶対応の「✦ 回想ジャンプ」ボタン**、**3本指タップ**、横画面コンパクト表示に対応。 |
| 🛡️ **オートセーブ保護＆配信モザイク** | 回想中の内部オートセーブによるスロット 0 上書き事故をブロック。録画・配信向けに敏感な項目をぼかす **「🛡️ 配信モザイク」** スイッチも搭載。 |

---

## 🖼️ インターフェース＆モバイル画面プレビュー

### 1. 日本語・中国語・英語ネイティブ UI ＋ 公式 14 言語連動
<div align="center">
  <img src="assets/preview-i18n.png" width="100%" alt="Multilingual UI Preview" />
</div>

### 2. Android タッチボタン・3本指ジェスチャー・横画面コンパクト表示
<div align="center">
  <img src="assets/preview-android.png" width="100%" alt="Android Mobile Preview" />
</div>

---

## 🚀 導入ガイド（正規品ゲームをご用意ください）

### 方法 A：Windows PC 版（ワンクリック導入・推奨）

1. [Releases](https://github.com/scpsyl/MioStagePass/releases/latest) から **`MioStagePass-v2.1.0.zip`** をダウンロードして解凍し、`MioStagePass` フォルダをゲームのルート（`Game.exe` と同じ階層）に配置します。
2. **`install_scenejump.bat`** をダブルクリックします（自動的に `plugins.js` のバックアップを作成して導入します）。
3. ゲームを起動して任意のマップに入り、**`F10`**（または **`Ctrl+J`**）を押すとパネルが開きます！
4. *アンインストール*：**`uninstall_scenejump.bat`** を実行するだけでいつでも元の状態に戻せます。

### 方法 B：Android 公式 `.apk` 版（MT Manager で 1 分セルフ導入）

> [!WARNING]
> APK を再署名すると署名が変更されます。既にスマホでプレイ中のデータがある場合は、**必ず先にゲーム内の「クラウドセーブ」または「セーブ書き出し」でバックアップ**してから旧アプリをアンインストールしてください。

推奨の **「`index.html` 読み込み方式」**（JSON のカンマミスが起きず、**ゲーム内オンライン更新を行っても無効化されません**）：

1. **MT Manager** 等で `.apk` を **「閲覧（View）」** モードで開きます。
2. **`assets/www/js/plugins/`** に **`MTool_SceneJump.js`** を追加します。
3. **`assets/www/index.html`** を開き、`<script type="text/javascript" src="js/main.js"></script>` の直下に次の 1 行を追記します：
   ```html
   <script type="text/javascript" src="js/plugins/MTool_SceneJump.js"></script>
   ```
4. **「自動署名（Auto-Sign）」** にチェックを入れて保存・インストールし、マップ右上の **「✦ 回想ジャンプ」ボタン**（または **3本指タップ**）で起動します！

<details>
<summary><b>💻 方法 C：Steam Deck / Linux / macOS / JoiPlay 手動 2 ステップ導入（クリックで展開）</b></summary>

1. `MTool_SceneJump.js` を `bin/www/js/plugins/`（または `www/js/plugins/`）にコピーします。
2. `bin/www/js/plugins.js`（UTF-8 BOMなし）末尾の `];` の直前に次の行を追加します：
   ```json
   ,{"name":"MTool_SceneJump","status":true,"description":"[MioStagePass v2.1] All-Scene Sandbox Pass & Full Gallery (CN/JP/EN)","parameters":{}}
   ```
</details>

---

## 📌 対応バージョンとアップデート保護

| プラットフォーム | 動作確認済みバージョン | 備考 |
| :--- | :--- | :--- |
| **Windows PC** | `ver 1.5.0` ～ `1.5.2+rev.2` | 全 102 シーン・ギャラリー 96/96・全 61 カード右上「回想」ボタン確認済。ゲーム更新で `plugins.js` が上書きされた場合は `.bat` の再実行で即復旧します。 |
| **Android APK** | `ver 1.5.0` / `1.5.1+rev.1` ＆更新後 `1.5.2+` | ギャラリー総数を自動判別（`1.5.0/1.5.1` は `90/90`、`1.5.2+` は `96/96`）。`index.html` 方式ならゲーム内オンライン更新後もそのまま維持されます。 |

---

## 📄 ライセンス

本プロジェクトは [MIT License](LICENSE) の下で公開されています。ダンジョン周回の手間が省けたら、ぜひ **Star ⭐** で応援してください！
