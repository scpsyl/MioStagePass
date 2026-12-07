<div align="center">
  <img src="assets/icon.png" width="116" height="116" alt="MioStagePass Logo" />
  <h1>MioStagePass · 回想ステージ通行証</h1>
  <p><b>『存在感薄い妹との簡単生活』全イベント自由ジャンプ ・ 日常育成＆深淵周回アシスト ・ クリーン全ギャラリー解放プラグイン</b></p>

  <p>
    <a href="https://github.com/scpsyl/MioStagePass/releases/latest"><img src="https://img.shields.io/github/v/release/scpsyl/MioStagePass?style=flat-square&color=8a63d2&label=Release" alt="Release" /></a>
    <a href="https://scpsyl.github.io/MioStagePass/patcher.html"><img src="https://img.shields.io/badge/Web_Patcher-ブラウザ導入-ff6ea8?style=flat-square" alt="Web Patcher" /></a>
    <img src="https://img.shields.io/badge/Game-v1.5.0%20~%201.5.2%2B-ff8fb8?style=flat-square" alt="Supported Game Versions" />
    <img src="https://img.shields.io/badge/Platform-Windows%20%7C%20Android-4ac29b?style=flat-square" alt="Platform" />
    <img src="https://img.shields.io/badge/I18N-JA%20%7C%20CN%20%7C%20EN%20%2B14-e8b357?style=flat-square" alt="Languages" />
    <a href="LICENSE"><img src="https://img.shields.io/github/license/scpsyl/MioStagePass?style=flat-square&color=5b78c7" alt="License" /></a>
  </p>

  <p>
    <a href="README.md">简体中文</a> · <a href="README_EN.md">English</a> · <b>日本語</b> · <a href="https://scpsyl.github.io/MioStagePass/patcher.html">🌐 Web ドラッグ導入ツール</a> · <a href="EVENTS_JA.md">📖 全 102 シーン完全図鑑</a> · <a href="https://github.com/scpsyl/MioStagePass/releases/latest">📦 最新版ダウンロード</a>
  </p>

  <br />
  <img src="assets/demo.gif" width="880" alt="MioStagePass Interactive Demo" />
  <p><sub>▲ 実機パネルデモ：5大ワークスペース搭載 ・ 全 102 シーン即座再生 ・ 日/中/英切替＆横断検索</sub></p>
</div>

---

> [!IMPORTANT]
> **正規品利用・オープンソース規約に関するお願い**  
> 本リポジトリには**独自実装の JavaScript プラグインコード・導入ツール・ドキュメントのみ（MIT License）**が含まれており、**ゲーム本体・セーブデータ・画像・音声などの著作物は一切含まれておりません**。『存在感薄い妹との簡単生活』は逆流茶会（Shiroin 様）の有償作品です。公式販売サイトにて正規品をご購入の上でご利用ください。

---

## ✨ v3.0 搭載の 5 大ワークスペース

| タブ | 主な機能 |
| :--- | :--- |
| 🎭 **回想ステージ (全102種)** | ニューゲーム直後から全 102 シーンを独立 `RecallStage` サンドボックスで再生。前提条件を自動構築し、**終了後は元のマップ・進行状況へ 100% 完全復元**（内部オートセーブ防止済）。 |
| 🏠 **日常・ステータス調整** | 本作専用に解析済みの数値パネル：**赤・紫・金・白・黒ハート（0リセット可）**、妹の機嫌、興奮度、罪悪感、発情/好感度2倍バフをワンクリック調整。**朝/昼/夕/深夜の時刻変更・時間停止**、**猛暑日/雨天の即時切替**、さらに**既存セーブの「雑魚 (ZAKO)」フラグ4箇所の完全消去**に対応！ |
| ⚔️ **深淵周回アシスト** | 本作のリアルタイム弾幕戦闘（`QJ-MPMZLib`）専用設計：**無敵モード**（弾幕・接触・落下即死無効）、**`1x ～ 3x` ゲーム倍速**、**壁抜け (No-Clip)＆移動速度変更**、**HP全回復＆呪い/スキルCD解除**、**深淵からの戦利品持ち帰り安全帰還**。 |
| 🎒 **クリーンアイテム箱** | 雑魚フラグ一切なしで所持金増減、**全料理食材一括補充（各+10）**、**主要イベントアイテム＆衣装**（紅髄液・なんでも券・サマーセット・ゲーム機・ナース服・てるてる坊主等）、および**公式チート限定 6 大アーティファクトのクリーン解放（雑魚職制限も自動解除）**！ |
| ⚙️ **どこでもセーブ＆設定** | 机の制限なしで**どこでもセーブ＆ロード画面を呼び出し**（回想中は誤上書き防止ロック）、**ショートカットキー自由変更**、**フローティングボタン常時表示・サイズ・透明度設定**、**ギャラリー96/96＆右上回想ボタン全解放**。 |

---

## 🖼️ インターフェース＆モバイル画面プレビュー

### 1. v3.0 新ワークスペース（育成・深淵アシスト・アイテム箱）＆ Web 導入ツール
<div align="center">
  <img src="assets/preview-workspaces.png" width="100%" alt="MioStagePass v3.0 Workspaces & Web Patcher" />
</div>

### 2. 日本語・中国語・英語ネイティブ UI ＋ 公式 14 言語連動
<div align="center">
  <img src="assets/preview-i18n.png" width="100%" alt="Multilingual UI Preview" />
</div>

### 3. Android タッチボタン・3本指ジェスチャー・横画面コンパクト表示
<div align="center">
  <img src="assets/preview-android.png" width="100%" alt="Android Mobile Preview" />
</div>

---

## 🚀 導入ガイド（正規品ゲームをご用意ください）

### 方法 A：🌐 ブラウザでドラッグ＆ドロップ導入（Web Patcher・バッチ不要）

1. PC版 **Chrome または Edge** で **[https://scpsyl.github.io/MioStagePass/patcher.html](https://scpsyl.github.io/MioStagePass/patcher.html)** を開きます。
2. `Game.exe` があるゲームのルートフォルダをページ内にドラッグ＆ドロップ（またはボタンからフォルダ選択）し、書き込み権限を許可します。
3. 自動的に `plugins.js.bak_scenejump` をバックアップした上で `MioStagePass v3.0` を1秒で導入・アップデートします（サーバーへのアップロードは一切ありません）。

### 方法 B：Windows ローカルバッチ導入

1. [Releases](https://github.com/scpsyl/MioStagePass/releases/latest) から **`MioStagePass-v3.0.0.zip`** を解凍し、`MioStagePass` フォルダを `Game.exe` と同じ階層に配置します。
2. **`install_scenejump.bat`** をダブルクリックし、ゲーム内のマップで **`F10`**（または **`Ctrl+J`**）を押します。

### 方法 C：Android 公式 `.apk` 版（MT Manager で 1 分セルフ導入）

> [!WARNING]
> APK 再署名時は署名が変更されるため、プレイ中のデータがある場合は**必ず先にゲーム内の「クラウドセーブ」または「セーブ書き出し」でバックアップ**してから旧アプリをアンインストールしてください。

1. **MT Manager** で `.apk` を閲覧モードで開き、**`assets/www/js/plugins/`** に **`MTool_SceneJump.js`** を追加します。
2. **`assets/www/index.html`** の `<script type="text/javascript" src="js/main.js"></script>` の直下に `<script type="text/javascript" src="js/plugins/MTool_SceneJump.js"></script>` を追記して自動署名インストールします（ゲーム内オンライン更新後も維持されます）。

---

## 📄 ライセンス

本プロジェクトは [MIT License](LICENSE) の下で公開されています。気に入っていただけたら **Star ⭐** で応援よろしくお願いします！
