//=============================================================================
// MTool_SceneJump.js — MioStagePass (澪之舞台通行证)
// https://github.com/scpsyl/MioStagePass
//=============================================================================
/*:
 * @target MZ
 * @plugindesc [MioStagePass v3.0] 全事件自由跳转与全图鉴通行证 / All-Scene Sandbox Pass & Full Gallery (CN/JP/EN)
 * @author scpsyl
 * @license MIT
 * @help
 * ----------------------------------------------------------------------------
 * MioStagePass v3.0 — 澪之舞台通行证 (PC & Android · CN / JP / EN + 14 Locales)
 * ----------------------------------------------------------------------------
 *  1. 任意地图呼出全场景通行证面板（PC 按 F10 / Ctrl+J，安卓端点击悬浮球或三指轻触）：
 *       - 支持 6 大分类筛选与中/日/英跨语种实时搜索，自动同步游戏内 14 种官方语言设置。
 *       - 收录全部 102 个独立场景沙盒入口（13 个官方原生回想 + 46 个补全画廊回想 + 28 个画廊外隐藏日常/特殊分支）。
 *       - 全部场景在独立 RecallStage 临时世界中自动配齐前置条件运行，退出后 100% 还原原进度。
 *  2. 画廊 100% 纯净全解锁（零「杂鱼」惩罚标记）：
 *       - 一键解锁全部家中画廊（含 5 个隐藏占位条目与全图层差分）、35 张深渊拍立得与堕落圣堂（480 修女澪）。
 *       - 为全部非拍立得画廊卡片自动接通右上角原生「回想」按钮，自动兼容 1.5.0 (90项) 与 1.5.2+ (96项)。
 *  3. 安全与隐私防护：
 *       - 回想期间自动屏蔽事件内部的自动存档（autosave），严防覆盖 0 号自动存档槽。
 *       - 拦截修改器误传 0 号空地图、1 号模板事件库及非法直传 22 号回想舞台，杜绝报错崩档。
 *       - 内置「录屏打码 / Stream Safe / 配信モザイク」一键脱敏模式。
 */
(() => {
"use strict";
if (window.SceneJump && window.SceneJump.__installed) return;

const SJ = window.SceneJump = window.SceneJump || {};
SJ.__installed = true;
SJ.version = "3.0";

function bootSceneJump(){
//------------------------------------------------------------------------------
// 配置
//------------------------------------------------------------------------------
SJ.hotkeys = [ { key: "F10" }, { key: "j", ctrl: true } ];
SJ.blockedMaps = { 1: "事件房间(M) 是模板事件仓库，直接进入会让模板并行事件报错" };

SJ.categories = [
	{ id: "all",      label: "全部场景" },
	{ id: "h_main",   label: "H主线·本番/口交" },
	{ id: "official", label: "官方原生回想" },
	{ id: "ecchi",    label: "福利·偷窥/浴室/夜袭" },
	{ id: "daily",    label: "日常·夏日/料理/同眠" },
	{ id: "story",    label: "主线·梦境/圣堂/特殊" },
];

//------------------------------------------------------------------------------
// 多语言支持 / Multilingual I18N (简体中文 / 日本語 / English + 14 Official Game Locales)
//------------------------------------------------------------------------------
const UI_I18N = {
	zh: {
		title: "全事件场景跳转 & 图鉴收集",
		closePc: "按 F10 / Esc 关闭",
		closeMob: "点空白处 / 三指轻触关闭",
		sub: "全部场景均在“回想舞台”独立沙盒中运行：进入前自动快照当前世界，事件结束或点“强制结束当前回想”即原样返回，不改写正常存档。",
		activeWarn: "● 当前正在回想舞台中（点下方“强制结束当前回想”可随时退出返回原地图）。",
		btnUnlock: (t) => `一键全解锁画廊 (${t}/${t})`,
		btnGallery: "打开画廊",
		btnExit: "强制结束当前回想",
		btnSafeOn: "🛡️ 录屏打码：开",
		btnSafeOff: "🛡️ 录屏打码：关",
		btnLang: (m) => `🌐 ${m === "auto" ? "自动" : m.toUpperCase()}`,
		btnClose: "关闭",
		fab: "✦ 场景跳转",
		searchPh: "搜索编号、场景名或地点（如 480 / 护士 / 泳池 / 夜袭 / 新婚 / 料理）…",
		searchPhSafe: "搜索编号、场景名或地点（如 饭团 / 泡面 / 做饭 / 刷牙 / 看海）…",
		empty: "没有匹配的场景，请尝试切换分类或清空搜索词。",
		cats: {
			all: "全部场景",
			h_main: "H主线·本番/口交",
			official: "官方原生回想",
			ecchi: "福利·偷窥/浴室/夜袭",
			daily: "日常·夏日/料理/同眠",
			story: "主线·梦境/圣堂/特殊"
		},
		safeCats: {
			all: "全部场景",
			h_main: "特殊路线 A",
			official: "官方回想",
			ecchi: "特殊路线 B",
			daily: "日常·夏日/料理/同眠",
			story: "主线·梦境/特殊"
		},
		aliasSuffix: "（同源快捷入口）",
		toastNoRS: "未找到游戏的回想系统 RecallStage（游戏版本不匹配？）",
		toastInRecall: "当前已在回想中，请先点击“强制结束当前回想”",
		toastNeedMap: "请先读档或开始新游戏进入地图后再使用",
		toastBadMap: "当前没有有效的地图",
		toastChanging: "场景切换中，请稍后",
		toastNoKey: (k) => "没有找到该回想：" + k,
		toastStartFail: "进入回想失败（详见控制台）",
		toastNotInRecall: "当前不在回想舞台中",
		toastExiting: "正在退出回想…",
		toastNoGal: "未找到画廊系统",
		toastUnlock: (n, t) => `已解锁全部画廊与拍立得条目 ${n}/${t} 个（含隐藏CG与堕落圣堂，未开启杂鱼模式）`,
		toastUnlockSafe: (n, t) => `已点亮全部图鉴与拍立得条目 ${n}/${t} 个（含隐藏条目，纯净无杂鱼标记）`,
		toastBlockMap0: (m) => `已拦截传送：地图 ${m} 不存在（修改器未选择地图时会传 0）`,
		toastBlockMap1: "已拦截传送：事件房间(M) 是模板事件仓库，直接进入会导致并行事件报错",
		toastBlockStage: "已拦截传送：回想舞台只能通过回想系统进入（按 F10 打开场景跳转）",
		toastMissingEv: (m, e) => `提示：当前游戏版本未包含事件 M${m}/E${e}，已安全退回原地图`,
		toastSetupErr: "该场景在当前版本结构已变动，已安全退回原地图",
		cgTreat23: "（色色的治疗 2·乳交 & 3·骑乘位 CG连续预览播放完毕）",
		cgTreat3: "（色色的治疗 3·护士服骑乘位 CG演出播放完毕）",
		cgComfort1: ["【妹妹的慰藉 · 差分 1/2（常规版）】", "（游戏内文本待后续版本实装，点击继续查看 NSFW 差分）"],
		cgComfort2: ["【妹妹的慰藉 · 差分 2/2（NSFW版）】", "（点击结束鉴赏并返回原地图）"],
		cgSoliloquy: "【独语 · Soliloquy】"
	},
	ja: {
		title: "全イベントジャンプ ＆ ギャラリー解放",
		closePc: "F10 / Esc で閉じる",
		closeMob: "枠外タップ / 3本指タップで閉じる",
		sub: "全シーンは独立した「回想ステージ」サンドボックスで再生されます。開始前に現在の状態を自動保存し、終了時または「回想を強制終了」で元のマップへ完全復元されます（通常セーブは汚染されません）。",
		activeWarn: "● 現在回想ステージ再生中です（下の「回想を強制終了」でいつでも元のマップへ戻れます）。",
		btnUnlock: (t) => `ギャラリー全解放 (${t}/${t})`,
		btnGallery: "ギャラリーを開く",
		btnExit: "回想を強制終了",
		btnSafeOn: "🛡️ 配信モザイク：ON",
		btnSafeOff: "🛡️ 配信モザイク：OFF",
		btnLang: (m) => `🌐 ${m === "auto" ? "自動" : m.toUpperCase()}`,
		btnClose: "閉じる",
		fab: "✦ 回想ジャンプ",
		searchPh: "番号・シーン名・場所で検索（例: 480 / ナース / プール / 夜這い / 新婚 / 料理）…",
		searchPhSafe: "番号・シーン名・場所で検索（例: おにぎり / ラーメン / 料理 / 歯磨き / 海）…",
		empty: "一致するシーンがありません。カテゴリを切り替えるか検索欄をクリアしてください。",
		cats: {
			all: "すべて",
			h_main: "H本編・本番/奉仕",
			official: "公式標準回想",
			ecchi: "えっち・覗き/お風呂/夜這い",
			daily: "日常・夏/料理/添い寝",
			story: "メイン・夢/聖堂/特殊"
		},
		safeCats: {
			all: "すべて",
			h_main: "特別ルート A",
			official: "公式回想",
			ecchi: "特別ルート B",
			daily: "日常・夏/料理/添い寝",
			story: "メイン・夢/特殊"
		},
		aliasSuffix: "（同一イベント入口）",
		toastNoRS: "回想システム RecallStage が見つかりません（バージョン非対応の可能性があります）",
		toastInRecall: "既に回想中です。先に「回想を強制終了」を押してください",
		toastNeedMap: "先にセーブをロードするかニューゲームでマップに入ってから使用してください",
		toastBadMap: "有効なマップがありません",
		toastChanging: "シーン切替中です。少々お待ちください",
		toastNoKey: (k) => "指定された回想が見つかりません: " + k,
		toastStartFail: "回想の開始に失敗しました（詳細はコンソール参照）",
		toastNotInRecall: "現在回想ステージ中ではありません",
		toastExiting: "回想を終了しています…",
		toastNoGal: "ギャラリーシステムが見つかりません",
		toastUnlock: (n, t) => `全ギャラリー＆チェキ ${n}/${t} 件を解放しました（未開放CG・堕落聖堂含む／雑魚フラグなし）`,
		toastUnlockSafe: (n, t) => `全図鑑＆チェキ ${n}/${t} 件を解放しました（隠し項目含む／雑魚フラグなし）`,
		toastBlockMap0: (m) => `転送をブロックしました：マップ ${m} は存在しません（ツール未選択時の0番転送防止）`,
		toastBlockMap1: "転送をブロックしました：マップ1はテンプレート倉庫のため直接入るとエラーになります",
		toastBlockStage: "転送をブロックしました：回想ステージへは F10 パネルから入ってください",
		toastMissingEv: (m, e) => `現在のバージョンにイベント M${m}/E${e} が存在しないため、元のマップへ戻ります`,
		toastSetupErr: "このシーンは現在のバージョンで構造が変更されているため、安全に元のマップへ戻ります",
		cgTreat23: "（えっちな看病 2・パイズリ ＆ 3・騎乗位 連続プレビュー終了）",
		cgTreat3: "（えっちな看病 3・ナース服騎乗位 CGプレビュー終了）",
		cgComfort1: ["【妹の慰め ・ 差分 1/2（通常版）】", "（本編テキスト実装待ちの隠しCGです。クリックでNSFW差分へ）"],
		cgComfort2: ["【妹の慰め ・ 差分 2/2（NSFW版）】", "（クリックで鑑賞を終了し元のマップへ戻ります）"],
		cgSoliloquy: "【独白 ・ Soliloquy】"
	},
	en: {
		title: "All-Scene Jump & Full Gallery",
		closePc: "F10 / Esc to Close",
		closeMob: "Tap Outside / 3-Finger Tap to Close",
		sub: "All scenes run in an isolated RecallStage sandbox: your current world is snapshotted beforehand and 100% restored when the event ends or when you click 'Exit Current Recall' (normal saves are never modified).",
		activeWarn: "● Currently inside RecallStage sandbox (click 'Exit Current Recall' below anytime to return).",
		btnUnlock: (t) => `Unlock Gallery (${t}/${t})`,
		btnGallery: "Open Gallery",
		btnExit: "Exit Current Recall",
		btnSafeOn: "🛡️ Stream Safe: ON",
		btnSafeOff: "🛡️ Stream Safe: OFF",
		btnLang: (m) => `🌐 ${m === "auto" ? "Auto" : m.toUpperCase()}`,
		btnClose: "Close",
		fab: "✦ Scene Jump",
		searchPh: "Search ID, scene title, or room (e.g. 480 / nurse / pool / night / cooking)…",
		searchPhSafe: "Search ID, scene title, or room (e.g. onigiri / noodles / cooking / sea)…",
		empty: "No matching scenes found. Try switching category tabs or clearing the search box.",
		cats: {
			all: "All Scenes",
			h_main: "H Main · Sex / Oral",
			official: "Official Recalls",
			ecchi: "Ecchi · Peek / Bath / Night",
			daily: "Daily · Summer / Cook / Sleep",
			story: "Story · Dream / Church / Misc"
		},
		safeCats: {
			all: "All Scenes",
			h_main: "Special Route A",
			official: "Official Recalls",
			ecchi: "Special Route B",
			daily: "Daily · Summer / Cook / Sleep",
			story: "Story · Dream / Misc"
		},
		aliasSuffix: " (Shared Event Entry)",
		toastNoRS: "RecallStage system not found (unsupported game version?)",
		toastInRecall: "Already in a recall scene — click 'Exit Current Recall' first",
		toastNeedMap: "Please load a save or start a New Game to enter a map first",
		toastBadMap: "No active map loaded",
		toastChanging: "Scene transition in progress, please wait…",
		toastNoKey: (k) => "Scene key not found: " + k,
		toastStartFail: "Failed to start recall scene (see console for details)",
		toastNotInRecall: "Not currently in a recall scene",
		toastExiting: "Exiting recall scene…",
		toastNoGal: "Gallery system not found",
		toastUnlock: (n, t) => `Unlocked all ${n}/${t} Gallery & Polaroid entries (incl. hidden CGs & Fallen Church, no ZAKO flag)`,
		toastUnlockSafe: (n, t) => `Unlocked all ${n}/${t} Compendium & Polaroid entries (clean unlock, no ZAKO flag)`,
		toastBlockMap0: (m) => `Transfer blocked: Map ${m} does not exist (prevents empty-map crash)`,
		toastBlockMap1: "Transfer blocked: Map 1 is an internal template warehouse and crashes if entered directly",
		toastBlockStage: "Transfer blocked: Stage Map 22 can only be entered via SceneJump (press F10)",
		toastMissingEv: (m, e) => `Notice: Event M${m}/E${e} is not present in this version; safely returning to map`,
		toastSetupErr: "Scene structure changed in this game version; safely returning to map",
		cgTreat23: "(Naughty Nursing 2 Paizuri & 3 Cowgirl — Continuous Animation Preview Complete)",
		cgTreat3: "(Naughty Nursing 3 Nurse Cowgirl — CG Preview Complete)",
		cgComfort1: ["[Sister's Comfort · Variant 1/2 (Standard)]", "(Hidden placeholder CG — click to view NSFW variant)"],
		cgComfort2: ["[Sister's Comfort · Variant 2/2 (NSFW)]", "(Click to finish preview and return to original map)"],
		cgSoliloquy: "[Soliloquy]"
	}
};

const OFFICIAL_META_I18N = {
	zh: {
		"430": "浴室·浴室镜前羞耻后背位",
		"431": "浴室·帮哥哥洗肉棒口交",
		"432": "浴室·涂满沐浴露素股",
		"433": "客厅·发现自慰与趴桌教育",
		"434": "客厅·看恐怖录像带被吓哭骑乘位",
		"435": "洗面所·门缝偷看妹妹洗澡",
		"436": "洗面所·懵懂妹妹侧视角手交",
		"437": "洗面所·妹妹帮忙手交自慰",
		"438": "浴室·新婚三问先洗澡站立背后位",
		"439": "餐厅·新婚三问先吃妹妹餐桌本番",
		"440": "厕所·除蟑螂约定口交",
		"441": "厕所·发情妹妹主动口交",
		"466": "浴室·帮妹妹洗澡仰头看自慰口内射精"
	},
	ja: {
		"430": "浴室・鏡の前の羞恥立ちバック本番",
		"431": "浴室・お兄ちゃんのおちんちん洗いフェラ",
		"432": "浴室・ボディーソープぬるぬる素股",
		"433": "リビング・オナニー目撃＆テーブルお仕置き",
		"434": "リビング・ホラービデオで怖がって騎乗位",
		"435": "洗面所・ドアの隙間から入浴覗き",
		"436": "洗面所・無垢な妹の横アングル手コキ",
		"437": "洗面所・パンツ越し手コキ奉仕",
		"438": "浴室・新婚三択「先にお風呂」立ちバック",
		"439": "ダイニング・新婚三択「先に妹を食べる」食卓本番",
		"440": "トイレ・G退治のご褒美フェラ約束",
		"441": "トイレ・発情した妹の積極フェラ",
		"466": "浴室・体を洗いながら見上げオナニー口内射精"
	},
	en: {
		"430": "Bathroom · Mirror Shame Standing From Behind",
		"431": "Bathroom · Special Cleansing Blowjob Service",
		"432": "Bathroom · Soapy Body-Wash Sumata",
		"433": "Living Room · Caught Masturbating & Table Lesson",
		"434": "Living Room · Scared by Horror Tape Cowgirl",
		"435": "Washroom · Peeking Through Bath Door Gap",
		"436": "Washroom · Innocent Side-View Handjob",
		"437": "Washroom · Panty-Assisted Handjob Service",
		"438": "Bathroom · Newlywed 'Bath First' Standing Behind",
		"439": "Dining · Newlywed 'Eat Sister First' Table Sex",
		"440": "Toilet · Roach-Rescue Promise Blowjob",
		"441": "Toilet · In-Heat Barging-In Blowjob",
		"466": "Bathroom · Watching You Masturbate & Cum in Mouth"
	}
};

const ALIAS_I18N = {
	"465": {
		ja: { label: "こっそりオナニー", hint: "「433 イケない妹にお仕置き」と同イベント（前半がオナニー覗き／継続・立ち去る・お仕置き選択可）" },
		en: { label: "Secret Masturbation", hint: "Shares flow with #433: first half is secret masturbation (choose keep watching, leave, or discipline)" }
	},
	"467": {
		ja: { label: "顔射される妹", hint: "「436 妹でおちんちんを使おう！」の後半フィニッシュ演出と連続" },
		en: { label: "Facial Cumshot", hint: "Continuous second half of #436 (handjob climax & facial sequence)" }
	}
};

// [badge, label, where] for all 87 custom scenes in Japanese & English
const SCENE_I18N = {
	ja: {
		"SJ_470": ["470", "アダルトビデオ鑑賞（前・後ろ両ルート解放済）", "リビング・深夜"],
		"SJ_471": ["471", "アナル開発（完全開発済み直行）", "リビング・深夜"],
		"SJ_471_BOOST": ["471B", "アナル開発（水まんじゅう初回突破差分）", "リビング・深夜"],
		"SJ_433_DOGGY": ["433B", "リビング机バック本番（第2段階へ直行）", "リビング・中出し/外出し＋ズーム"],
		"SJ_489": ["489", "発情（トイレ覗き＆通常射精フルルート）", "トイレ・「こっそりオナニー」で完走"],
		"SJ_TREAT1": ["473", "えっちな看病 1（通常の目覚めフェラ）", "兄の寝室・朝"],
		"SJ_TREAT1B": ["473B", "えっちな看病 1（興奮度50超・起床時即フェラ差分）", "兄の寝室・朝差分"],
		"SJ_TREAT23_PREVIEW": ["474", "えっちな看病 2＆3（フェラ→パイズリ→騎乗位連続再生）", "兄の寝室・実装済みアニメページ"],
		"SJ_TREAT3_PREVIEW": ["479", "えっちな看病 3（ナース服騎乗位へ直行）", "兄の寝室・騎乗位CGシーケンス"],
		"SJ_GAME_SEGS": ["464", "一緒にゲーム・騎乗位本番", "妹の部屋・ゲーム中イタズラ本番"],
		"SJ_EX_GAME_PRANK": ["464全", "一緒にゲーム（抱っこイタズラ→開脚→絶頂→本番フル）", "妹の部屋・イタズラ干渉フル体験"],
		"SJ_EX_KOKOKENSA": ["口内H", "激辛泣き＆お口チェック（NSFW開口アニメ2段付き）", "妹の部屋・ミルクで宥めて舌出し診察"],
		"SJ_468": ["468", "着替え覗き I（手動で引き戸を開ける潜入体験）", "洗面所・ドラッグで隙間調整"],
		"SJ_468_DIRECT": ["468直", "着替え覗き I（引き戸スキップ・即覗き成功）", "洗面所・着替えアニメ直接再生"],
		"SJ_451": ["451", "着替え覗き II（バレた後の「健康診断」服めくり）", "洗面所・「健康診断」選択で451解放"],
		"SJ_478": ["478", "着替え覗き III（正面からの誘惑パンツ脱ぎ見せ）", "洗面所・高欲求時の逆誘惑"],
		"SJ_478_BACK": ["478B", "着替え覗き III（後ろ姿お尻誘惑アニメ差分）", "洗面所・背面誘惑バージョン"],
		"SJ_FANTASY": ["454", "妄想の妹？（洗面所妄想CG＋脱衣カゴ探索サンドボックス）", "洗面所・妄想後もパンツ探索や覗き可"],
		"SJ_EX_WASH_PANTY": ["下着H", "洗面所カゴ（脱ぎたてパンツ鑑賞・匂い嗅ぎ・パンツコキ）", "洗面所・衣類カゴ直行"],
		"SJ_SLIPS": ["453", "妹が滑って転倒（シャンプー借り＆バスタオルはだけCG）", "洗面所・転倒CGへ直行"],
		"SJ_SHAMPOO": ["453全", "シャンプーを借りに来る妹（手渡し・イタズラ全分岐）", "洗面所・フル会話ルート"],
		"SJ_BATHE": ["445", "一緒にお風呂（浴槽密着CG・おっぱい揉み・アヒル遊び）", "浴室・複数回混浴イチャイチャ"],
		"SJ_BATHE_FIRST": ["445初", "一緒にお風呂（初回限定・のぼせて幽体離脱ギャグ）", "浴室・初回混浴イベント"],
		"SJ_HELP_WASH": ["452", "妹の体を洗う（背中射精＋前側おっぱい洗い制限解除版）", "浴室・回想時の「出す」封印を解除済"],
		"SJ_486": ["486", "悪魔の呪い（浴室で股間が七色に光る大ピンチ）", "浴室・深淵の呪いコメディ"],
		"SJ_TOILET_WALKIN": ["469", "トイレ鉢合わせ（ドア開け遭遇／ラッキースケベ覗きCG）", "トイレ・覗きまたはノック選択可"],
		"SJ_EX_ROACH_PEE": ["虫退治尿", "トイレG退治・ドアの前で見守りおしっこ鑑賞", "トイレ・3回目G遭遇の高好感度ルート"],
		"SJ_482": ["482", "白衣の天使？（パツパツナース服ボタン弾け乳揺れ）", "玄関・重傷帰還時の初回ナース演出"],
		"SJ_482_REPEAT": ["482続", "白衣の天使・ナース服の優しい手当（2回目以降）", "玄関・解放後の手当差分"],
		"SJ_483": ["483A", "暑そうだね（Tシャツの裾をめくってパンツ覗き）", "妹の部屋・TシャツスキンシップA"],
		"SJ_483_B": ["483B", "暑そうだね（Tシャツの襟元を引いておっぱいチラ見）", "妹の部屋・TシャツスキンシップB"],
		"SJ_DRY_HAIR": ["442", "髪を乾かす（キャミソール肩紐ずり落ちCG）", "妹の部屋・湯上がりドライヤー"],
		"SJ_DRY_HAIR_TOWEL": ["442布", "髪を乾かす（バスタオル巻き差分）", "妹の部屋・混浴後のバスタオル版"],
		"SJ_NIGHTRAID": ["477", "夜這い（仰向け寝姿・観察/タッチ/パンツ脱がしフル）", "深夜の妹部屋・「寝る」で安全に終了"],
		"SJ_NIGHTRAID_2": ["477横", "夜這い（横向き寝姿イタズラサンドボックス）", "深夜の妹部屋・横向き寝姿"],
		"SJ_NIGHTRAID_3": ["477俯", "夜這い（うつ伏せ寝尻イタズラサンドボックス）", "深夜の妹部屋・うつ伏せ寝姿"],
		"SJ_EX_SHOW_PANTIES": ["パンツ見", "パンツ見せて（妹に自分からスカートをめくってもらう）", "妹の部屋・近距離アホ毛揺れ特写"],
		"SJ_EX_PANTY_CAUGHT": ["下着泥棒", "下着泥棒バレ（パンツ両手持ち部屋中追いかけっこ）", "妹の部屋・窃盗発覚イベント"],
		"SJ_EX_SHINKON": ["新婚三択", "玄関の新婚三択（ご飯にする？お風呂？それとも私？）", "玄関・夕方帰還フルボイス分岐"],
		"SJ_SUMMER_POOL": ["22", "サマーセット（スク水お披露目＋ビニールプール＆アイス）", "妹の部屋・猛暑日の初回プール"],
		"SJ_WATERMELON": ["462", "スイカを食べる（プール第2段階：スイカあーん＆残り湯）", "妹の部屋・ビニールプール自由選択"],
		"SJ_WATERMELON_ROOM": ["462室", "スイカを食べる（部屋着で冷やしスイカあーんアニメ）", "妹の部屋・夜の冷やしスイカ"],
		"SJ_FAN_PEEK": ["485", "扇風機で涼む（猛暑の早帰りでTシャツめくり覗き見）", "妹の部屋・猛暑日の覗きクローズアップ"],
		"SJ_HOT_ROOM": ["485全", "猛暑日の妹部屋（扇風機＋会話タッチ＋水着着替え＋コーラ）", "妹の部屋・ちびキャラクリックで全メニュー"],
		"SJ_DRINK_COLA": ["488", "コーラを飲む（大瓶ゴクゴク＆可愛いげっぷアニメ）", "妹の部屋・「そのまま渡す」ルート"],
		"SJ_SHAKE_COLA": ["449", "コーラを振る（振ってから渡して噴射ずぶ濡れ透け）", "妹の部屋・「振ってから渡す」イタズラ"],
		"SJ_SHAKE_COLA_SUCK": ["449吸", "コーラを振る（瓶口を咥えて泡吸引 TO BE CONTINUED）", "妹の部屋・複数回イタズラ隠し爆笑CG"],
		"SJ_EX_HOT_EARLY": ["猛暑早帰", "猛暑日の早帰り（玄関の汗透けTシャツ／覗き／水着飛びつき）", "玄関・昼の猛暑帰宅イベント"],
		"SJ_BRUSH1": ["447A", "一緒に歯磨き（朝の並んでシャカシャカ歯磨きアニメ）", "洗面所・朝の通常歯磨き"],
		"SJ_BRUSH2": ["447B", "一緒に歯磨き（鏡の前で密着・ツインテ櫛通し＆虫眼鏡）", "洗面所・添い寝翌朝の近距離版"],
		"SJ_RUB_CHEEKS": ["448", "朝のほっぺぷにぷに（熟睡中の妹の頬をつまむアニメ）", "妹の部屋・朝の起こしイベント"],
		"SJ_CARRY_ROOM": ["443", "今夜はずっとそばにいるよ……（廊下でお姫様抱っこ添い寝）", "2階廊下・深夜の添い寝導入CG"],
		"SJ_WAKE_TOGETHER": ["444A", "お、おはよう…（兄が先に起床・照れる妹／こっそり胸タッチ）", "兄の寝室・添い寝翌朝A"],
		"SJ_WAKE_TOGETHER_B": ["444B", "お、おはよう…（妹が先に起床・寝顔を見られて赤面爆発）", "兄の寝室・添い寝翌朝B"],
		"SJ_TOILET_COMPETE": ["446", "トイレ争奪戦（廊下で腹痛ピンチ・譲るか先に入るか）", "2階廊下・食あたりハプニング"],
		"SJ_DOZING": ["461", "妹の居眠り（深夜にこっくり船を漕ぐ＆頬つまみ起こし）", "妹の部屋・深夜放置アニメーション"],
		"SJ_GOBBLING": ["459", "肉料理を頬張る妹（目を輝かせてガツガツ完食アニメ）", "ダイニング・絶品肉料理イベント"],
		"SJ_MIO_COOK": ["487", "妹の手料理（自らキッチンに立つ発光大成功料理）", "ダイニング・肉/野菜/おまかせ選択可"],
		"SJ_MIO_COOK_FAIL": ["487爆", "妹の手料理（キッチン大爆発・暗黒物質 TO BE CONTINUED）", "ダイニング・料理失敗ギャグ差分"],
		"SJ_EX_GIANT_ONIGIRI": ["大おにぎり", "特大おにぎり作り（ドヤ顔で巨大おにぎりを差し出す妹）", "ダイニング・白米オンリー隠しイベント"],
		"SJ_EX_INSTANT_NOODLE": ["カップ麺", "夕食クライシス・禁断のカップ麺すすりアニメ", "ダイニング・食材切れ時の隠しアニメ"],
		"SJ_EX_FIRST_COOK": ["初料理", "妹の初めての料理（深淵初敗北後に涙目で出す暗黒料理）", "ダイニング・初回ゲームオーバー帰還"],
		"SJ_EX_LAPPILLOW": ["膝枕ASMR", "なんでも券・膝枕＆耳かき（寝かしつけASMRボイス付き）", "妹の部屋・なんでも券ご褒美"],
		"SJ_EX_STAMP30": ["30日表彰", "30日無傷の約束達成（スタンプ満了ご褒美＆なんでも券授与）", "玄関・スタンプ30個達成イベント"],
		"SJ_EX_TSHIRT": ["特典シャツ", "特典Tシャツプレゼント（玄関でパジャマを脱いで生着替え）", "玄関・ぶかぶかTシャツ贈呈"],
		"SJ_EX_GIFT_DOUJIN": ["薄い本", "同人誌をプレゼント（こっそり読んだ翌日の赤面ドキドキ反応）", "妹の部屋・贈り物特殊ボイス"],
		"SJ_EX_JOYSTATION": ["ゲーム機", "初めてのゲーム機 JoyStation V 入手", "妹の部屋・ひとり遊びアニメ解放"],
		"SJ_EX_NIGHT_GAMING": ["夜更かし", "深夜のこっそりゲーム発覚＆慌てて電源オフ寝たふり", "妹の部屋・ほっぺツンツン寝たふり"],
		"SJ_EX_GAME_LOSE": ["負け拗ね", "ゲームに負けて拗ねる妹＆いちごミルク仲直り指切り", "妹の部屋・ご機嫌取りイベント"],
		"SJ_EX_TV_SHOWS": ["うさうさ", "一緒にテレビ（うさうさニュース USAUSA 特別映像）", "リビング・昼のテレビ番組演出"],
		"SJ_480": ["480", "祈りの力（堕落聖堂シスター澪・ぱふぱふ埋没＆脱衣懺悔）", "堕落聖堂・2周目シスター服脱ぎ選択肢解放済"],
		"SJ_UPCLOSE": ["458", "妹？（プロローグ目覚めゼロ距離・胸揉みor優しい会話）", "妹の部屋・オープニング初対面"],
		"SJ_ELIXIR": ["463", "治療？（妹に紅髄液を飲ませるアニメーション）", "妹の部屋・メイン治療進行イベント"],
		"SJ_LECTURE": ["460", "お兄ちゃんへのお説教（深夜遅帰りでぷんぷんお説教アニメ）", "妹の部屋・門限破りイベント"],
		"SJ_WAKE_ONII": ["450", "お兄ちゃんを起こす（馬乗り起こし＋不協和音CG）", "兄の寝室・3回目治療翌朝（自動セーブ防止済）"],
		"SJ_WAKE_ONII_4TH": ["450終", "お兄ちゃんを起こす（4回目治療後・海の約束翌朝専用ボイス）", "兄の寝室・治療完結編の朝"],
		"SJ_TREAT0": ["472", "早朝の看病（ベッド脇で眠り落ちるナース服の妹CG）", "兄の寝室・白衣の天使の翌朝"],
		"SJ_PROMISE_SEA": ["475", "海を見る約束（4回目治療完了・メインストーリー核心CG）", "夢の世界・光る海の約束"],
		"SJ_NIGHTMARE1": ["455", "兄の悪夢 1（深夜のアホ毛クリーチャー襲来）", "妹の部屋・アホ毛引き抜き5回悪夢"],
		"SJ_NIGHTMARE2": ["456", "兄の悪夢 2（廊下トイレのドア隙間ホラー）", "トイレ・罪悪感ホラー悪夢CG"],
		"SJ_NIGHTMARE3": ["457", "兄の悪夢 3（ヤンデレ闇落ち妹の馬乗り首絞めアニメ）", "兄の寝室・高罪悪感悪夢アニメ"],
		"SJ_COMFORT": ["476", "妹の慰め（全画面2差分CG鑑賞ショーケース）", "隠し項目・通常版＆NSFW版連続鑑賞"],
		"SJ_SOLILOQUY": ["481", "独白（幼少期の記憶追跡夢 ＋ Soliloquy 立ち絵CG）", "夢の世界・回想夢II＋独白CG"],
		"SJ_EX_PROLOGUE": ["序章回想", "プロローグ白黒回想（父の最後の言葉）", "オープニング映画風演出"],
		"SJ_EX_DREAM1": ["夢I", "兄の夢 I（魔術師の部屋のささやき）", "深淵帰還後のメイン夢1"],
		"SJ_EX_GACHA_BAD": ["ガチャ破産", "ガチャは悪い文明！（破産して貯金箱で助けられる金ハート解放）", "玄関・所持金使い切り隠しイベント"],
		"SJ_EX_ROACH_CORRIDOR": ["退治お礼", "G退治その後・廊下で照れながらお礼を言う妹", "2階廊下・退治後の会話イベント"]
	},
	en: {
		"SJ_470": ["470", "Watching an Adult Video (Front & Anal Routes Ready)", "Living Room · Late Night"],
		"SJ_471": ["471", "Backdoor Training (Fully Developed Direct Entry)", "Living Room · Late Night"],
		"SJ_471_BOOST": ["471B", "Backdoor Training (Water Manju First-Time Breakthrough)", "Living Room · Late Night Variant"],
		"SJ_433_DOGGY": ["433B", "Living Room Table From Behind (Direct Phase 2)", "Living Room · Creampie/Outside + Camera Zoom"],
		"SJ_489": ["489", "In Heat (Toilet Peeking & Full Climax Route)", "Toilet · Pick 'Masturbate Secretly' for full scene"],
		"SJ_TREAT1": ["473", "Naughty Nursing 1 (Standard Morning Wake-Up Oral)", "Brother's Room · Morning"],
		"SJ_TREAT1B": ["473B", "Naughty Nursing 1 (Arousal >50 Waking Up Mid-Oral)", "Brother's Room · Morning Variant"],
		"SJ_TREAT23_PREVIEW": ["474", "Naughty Nursing 2 & 3 (Oral → Paizuri → Cowgirl Sequence)", "Brother's Room · Built-in Frame Animation"],
		"SJ_TREAT3_PREVIEW": ["479", "Naughty Nursing 3 (Direct Nurse Cowgirl Animation)", "Brother's Room · Cowgirl CG Sequence"],
		"SJ_GAME_SEGS": ["464", "Playing Games Together · Cowgirl Sex", "Sister's Room · Gaming Distraction Climax"],
		"SJ_EX_GAME_PRANK": ["464Full", "Playing Games (Lap Teasing → Spread → Climax → Full Sandbox)", "Sister's Room · Complete Gaming Prank Minigame"],
		"SJ_EX_KOKOKENSA": ["OralH", "Crying from Spicy Food & Mouth Inspection (2 NSFW Clips)", "Sister's Room · Milk Comfort → Open-Mouth Check"],
		"SJ_468": ["468", "Peeking Undressing I (Manual Sliding-Door Stealth)", "Washroom · Drag Door Gap to Peek"],
		"SJ_468_DIRECT": ["468Dir", "Peeking Undressing I (Skip Door Minigame · Instant Success)", "Washroom · Direct Undressing Animation"],
		"SJ_451": ["451", "Peeking Undressing II (Caught → 'Health Checkup' Shirt Lift)", "Washroom · Pick 'Health Checkup' to unlock #451"],
		"SJ_478": ["478", "Peeking Undressing III (Front Seduction Panty Strip)", "Washroom · High-Desire Active Seduction"],
		"SJ_478_BACK": ["478B", "Peeking Undressing III (Back-View Booty Seduction Variant)", "Washroom · Rear-Angle Seduction Animation"],
		"SJ_FANTASY": ["454", "Delusion Sister? (Fantasy CG + Washroom Basket Sandbox)", "Washroom · Can search laundry basket afterwards"],
		"SJ_EX_WASH_PANTY": ["PantyH", "Washroom Basket (Inspect, Sniff/Lick & Panty Masturbation)", "Washroom · Direct Laundry Basket Interaction"],
		"SJ_SLIPS": ["453", "Sister Slips! (Borrowing Shampoo Towel-Drop Fall CG)", "Washroom · Direct Slip & Fall CG"],
		"SJ_SHAMPOO": ["453Full", "Borrowing Shampoo (Full Doorway Hand-Over & Tease Choices)", "Washroom · Full Interactive Branches"],
		"SJ_BATHE": ["445", "Bathing Together (Bathtub Cuddle CG · Grope / Whisper / Duck)", "Bathroom · Repeat Co-Bathing Intimate Mode"],
		"SJ_BATHE_FIRST": ["445-1st", "Bathing Together (First-Time Bath & Overheating Soul-Exit Gag)", "Bathroom · First Co-Bathing Comedy Scene"],
		"SJ_HELP_WASH": ["452", "Washing Sister (Back Cumshot + Front Breast-Wash Unlocked)", "Bathroom · Removes Recall lock on 'Ejaculate'"],
		"SJ_486": ["486", "Devil's Curse (Rainbow Glowing Crotch Panic in Bath)", "Bathroom · Abyss Curse Comedy Ecchi"],
		"SJ_TOILET_WALKIN": ["469", "Walking In on Sister in Toilet (Accidental / Lucky Pervert CG)", "Toilet · Peek for CG or Knock Repeatedly"],
		"SJ_EX_ROACH_PEE": ["PeeWatch", "Toilet Roach Rescue · Standing Guard Watching Her Pee", "Toilet · 3rd Roach Encounter High-Affection Route"],
		"SJ_482": ["482", "Angel in White? (Tight Nurse Outfit Flying-Button Bounce)", "Entrance · Injured Return First Nurse Scene"],
		"SJ_482_REPEAT": ["482-2", "Angel in White · Gentle Nurse Bandaging Follow-Up", "Entrance · Repeat Nurse Care Variant"],
		"SJ_483": ["483A", "Looks So Hot (Lifting Oversized T-Shirt Hem to Peek Panties)", "Sister's Room · Hot-Day T-Shirt Touch A"],
		"SJ_483_B": ["483B", "Looks So Hot (Pulling T-Shirt Collar to Peek Chest)", "Sister's Room · Hot-Day T-Shirt Touch B"],
		"SJ_DRY_HAIR": ["442", "Drying Sister's Hair (Camisole Strap Slipping Off CG)", "Sister's Room · Post-Bath Hair Dryer"],
		"SJ_DRY_HAIR_TOWEL": ["442Twl", "Drying Sister's Hair (Bath Towel Wrap Variant)", "Sister's Room · Post-Co-Bathing Towel Version"],
		"SJ_NIGHTRAID": ["477", "Night Raid (On-Back Sleep Pose · Observe / Touch / Strip)", "Sister's Room Night · Pick 'Sleep' to exit safely"],
		"SJ_NIGHTRAID_2": ["477Side", "Night Raid (Pose 2: Side-Sleeping Touch Sandbox)", "Sister's Room Night · Side-Sleeping Pose"],
		"SJ_NIGHTRAID_3": ["477Prone", "Night Raid (Pose 3: Prone Face-Down Booty Sandbox)", "Sister's Room Night · Prone Sleeping Pose"],
		"SJ_EX_SHOW_PANTIES": ["ShowPanty", "Show Me Your Panties (Asking Her to Lift Her Skirt)", "Sister's Room · Close-Up Ahoge Wiggle"],
		"SJ_EX_PANTY_CAUGHT": ["Caught", "Caught Stealing Panties! (Hands-Up Bedroom Chase)", "Sister's Room · Panty Theft Caught Event"],
		"SJ_EX_SHINKON": ["Newlywed", "Entrance Newlywed 3 Questions (Dinner / Bath / Or Me?)", "Entrance · Evening Return Full-Voiced Branches"],
		"SJ_SUMMER_POOL": ["22", "Summer Set (School Swimsuit Debut + Inflatable Pool Popsicle)", "Sister's Room · Hot Day First Pool Event"],
		"SJ_WATERMELON": ["462", "Eating Watermelon (Pool Phase 2: Feeding & Drinking Pool Water)", "Sister's Room · Inflatable Pool Free Menu"],
		"SJ_WATERMELON_ROOM": ["462Rm", "Eating Watermelon (Night Bedroom Chilled Watermelon Animation)", "Sister's Room · Casual Outfit Watermelon"],
		"SJ_FAN_PEEK": ["485", "Cooling Off with Fan (Peeking Shirt-Lift by Electric Fan)", "Sister's Room · Hot Early-Return Zoom Peek"],
		"SJ_HOT_ROOM": ["485Full", "Hot-Day Bedroom (Fan + Chat/Touch + Swimsuit + Cola Menu)", "Sister's Room · Click Chibi for Full Summer Menu"],
		"SJ_DRINK_COLA": ["488", "Drinking Cola (Chugging Big Bottle & Cute Burp Animation)", "Sister's Room · Pick 'Hand It Directly'"],
		"SJ_SHAKE_COLA": ["449", "Shaking Cola (Fizz Explosion & Soaked See-Through Shirt)", "Sister's Room · Pick 'Shake Before Handing'"],
		"SJ_SHAKE_COLA_SUCK": ["449Suck", "Shaking Cola (Mouth-on-Bottle Foam Suck TO BE CONTINUED)", "Sister's Room · Repeat Prank Hidden Gag CG"],
		"SJ_EX_HOT_EARLY": ["HotHome", "Hot-Day Early Return (Sweaty Shirt / Peek / Swimsuit Hug)", "Entrance · Daytime Heatwave Return Branches"],
		"SJ_BRUSH1": ["447A", "Brushing Teeth Together (Morning Side-by-Side Animation)", "Washroom · Standard Morning Routine"],
		"SJ_BRUSH2": ["447B", "Brushing Teeth Together (Close Mirror · Comb Pigtails & Lens)", "Washroom · Morning After Co-Sleeping"],
		"SJ_RUB_CHEEKS": ["448", "Morning Cheek Squish (Pinching Sleeping Sister's Cheeks)", "Sister's Room · Morning Wake-Up Interaction"],
		"SJ_CARRY_ROOM": ["443", "I'll Stay by Your Side Tonight… (Princess-Carry to Bed)", "2F Corridor · Late-Night Co-Sleeping Intro CG"],
		"SJ_WAKE_TOGETHER": ["444A", "G-Good Morning… (Brother Wakes First · Shy Gaze / Touch)", "Brother's Room · Co-Sleeping Morning A"],
		"SJ_WAKE_TOGETHER_B": ["444B", "G-Good Morning… (Sister Wakes First · Blushing Overload)", "Brother's Room · Co-Sleeping Morning B"],
		"SJ_TOILET_COMPETE": ["446", "Competing for the Toilet (Corridor Stomachache Crisis)", "2F Corridor · Food-Poisoning Emergency"],
		"SJ_DOZING": ["461", "Sister Dozing Off (Late-Night Head-Nodding & Cheek Wake)", "Sister's Room · Idle Sleepy Animation"],
		"SJ_GOBBLING": ["459", "Wolfing Down Meat! (Starry-Eyed Meat Feast Animation)", "Dining Room · High-Quality Meat Dish"],
		"SJ_MIO_COOK": ["487", "Sister Cooks by Herself (Glowing Masterpiece Dish)", "Dining Room · Pick Meat / Veggie / Anything"],
		"SJ_MIO_COOK_FAIL": ["487Boom", "Sister Cooks by Herself (Kitchen Explosion TO BE CONTINUED)", "Dining Room · Dark-Matter Cooking Fail Gag"],
		"SJ_EX_GIANT_ONIGIRI": ["Onigiri", "Giant Rice Ball! (Smug Sister Presenting Huge Onigiri)", "Dining Room · Plain-Rice Only Hidden Event"],
		"SJ_EX_INSTANT_NOODLE": ["Noodles", "Dinner Crisis · Forbidden Cup-Noodle Slurping Animation", "Dining Room · Out-of-Ingredients Hidden Scene"],
		"SJ_EX_FIRST_COOK": ["1stCook", "Sister's Very First Cooking (Tearful Dish After 1st Death)", "Dining Room · First Abyss Defeat Return"],
		"SJ_EX_LAPPILLOW": ["ASMR", "Anything-Goes Ticket · Lap Pillow & Ear Cleaning ASMR", "Sister's Room · Ticket Reward Voiced Scene"],
		"SJ_EX_STAMP30": ["30Stamps", "30-Day Safe Return Promise Complete! (Stamp Ceremony)", "Entrance · 30th Stamp Ticket Award"],
		"SJ_EX_TSHIRT": ["T-Shirt", "Bonus T-Shirt Gift (Stripping Pajamas to Change in Entrance)", "Entrance · Oversized T-Shirt Dress-Up"],
		"SJ_EX_GIFT_DOUJIN": ["Doujin", "Gifting a Lewd Doujinshi (Blushing Next-Day Reaction)", "Sister's Room · Special Gift Dialogue"],
		"SJ_EX_JOYSTATION": ["Console", "First Game Console: JoyStation V Unlocked!", "Sister's Room · Solo Controller Animation"],
		"SJ_EX_NIGHT_GAMING": ["LateGame", "Caught Gaming at 1 AM & Pretending to Be Asleep", "Sister's Room · Poke-Cheek Fake Sleep"],
		"SJ_EX_GAME_LOSE": ["Pouting", "Pouting After Losing a Game & Pinky-Promise Make-Up", "Sister's Room · Strawberry Milk Comfort"],
		"SJ_EX_TV_SHOWS": ["BunnyTV", "Watching TV Together (USAUSA Bunny News Special Clip)", "Living Room · Daytime TV Broadcast"],
		"SJ_480": ["480", "Power of Prayer (Fallen Church Nun Mio · Bury Face & Strip)", "Fallen Church · 2nd-Visit Habit-Strip Unlocked"],
		"SJ_UPCLOSE": ["458", "Mio? (Prologue Eye-Opening Close-Up · Touch or Gentle Talk)", "Sister's Room · Opening Awakening"],
		"SJ_ELIXIR": ["463", "Treatment? (Feeding Crimson Elixir Rubrum Animation)", "Sister's Room · Main Story Healing"],
		"SJ_LECTURE": ["460", "Scolding Big Brother (Late-Night Curfew Lecture Animation)", "Sister's Room · Late Return Scolding"],
		"SJ_WAKE_ONII": ["450", "Waking Up Big Brother (Straddling Wake-Up + Dissonance CG)", "Brother's Room · Autosave Safely Blocked"],
		"SJ_WAKE_ONII_4TH": ["450End", "Waking Up Big Brother (Post-4th Treatment Exclusive Voice)", "Brother's Room · Finale Morning"],
		"SJ_TREAT0": ["472", "Early-Morning Nursing (Nurse Sister Asleep at Bedside CG)", "Brother's Room · Morning After #482"],
		"SJ_PROMISE_SEA": ["475", "Promise to See the Sea (4th Treatment Finale Core CG)", "Dream World · Glowing Ocean Promise"],
		"SJ_NIGHTMARE1": ["455", "Brother's Nightmare 1 (Midnight Ahoge Monster Attack)", "Sister's Room · Pull Ahoge 5x Nightmare"],
		"SJ_NIGHTMARE2": ["456", "Brother's Nightmare 2 (Toilet Door-Gap Jumpscare)", "Toilet · Guilt Horror Nightmare CG"],
		"SJ_NIGHTMARE3": ["457", "Brother's Nightmare 3 (Yandere Sister Straddle Choke)", "Brother's Room · High-Guilt Nightmare"],
		"SJ_COMFORT": ["476", "Sister's Comfort (Full-Screen 2-Variant CG Showcase)", "Hidden Entry · Standard + NSFW Variants"],
		"SJ_SOLILOQUY": ["481", "Soliloquy (Childhood Memory Chase Dream + Soliloquy CG)", "Dream World · Memory Dream II + CG"],
		"SJ_EX_PROLOGUE": ["Prologue", "Monochrome Prologue Flashback (Father's Final Words)", "Opening Film Cutscene"],
		"SJ_EX_DREAM1": ["DreamI", "Brother's Dream I (Whispers in the Magician's Room)", "First Post-Abyss Dream"],
		"SJ_EX_GACHA_BAD": ["Bankrupt", "Gacha Is Bad Civilization! (Piggy-Bank Rescue & Gold Heart)", "Entrance · Broke From Gacha Event"],
		"SJ_EX_ROACH_CORRIDOR": ["Thanks", "Post-Roach Rescue · Shy Thank-You in the Corridor", "2F Corridor · Follow-Up Dialogue"]
	}
};

let _langPref = "auto";
try { _langPref = localStorage.getItem("sj_lang") || "auto"; } catch (e) {}

SJ.getLang = function(){
	if (_langPref === "zh" || _langPref === "ja" || _langPref === "en") return _langPref;
	const gl = window.ConfigManager ? Number(ConfigManager.language) : 0;
	if (gl === 0 || gl === 12) return "zh";
	if (gl === 1) return "ja";
	return "en";
};
SJ.setLang = function(mode){
	const valid = ["auto", "zh", "ja", "en"];
	_langPref = valid.includes(mode) ? mode : "auto";
	try { localStorage.setItem("sj_lang", _langPref); } catch (e) {}
	const fab = document.getElementById("sj-fab");
	if (fab) fab.textContent = SJ.ui().fab;
	return SJ.getLang();
};
SJ.cycleLang = function(){
	const order = ["auto", "zh", "ja", "en"];
	const next = order[(order.indexOf(_langPref) + 1) % order.length];
	return SJ.setLang(next);
};
SJ.ui = function(){ return UI_I18N[SJ.getLang()] || UI_I18N.zh; };

function resolveHeroineEscape(s){
	const hName = (window.$gameStrings && $gameStrings.value(120)) || (window.systemFeatureText && window.systemFeatureText.heroineName) || (SJ.getLang() === "en" ? "Mio" : "澪");
	return String(s || "").replace(/\\str\[120\]/gi, hName);
}
function getOfficialItemTitle(numKey){
	const id = Number(numKey);
	if (!Number.isFinite(id) || id <= 0) return "";
	if (window.itemsDescription && window.itemsDescription[id] && window.itemsDescription[id].name) {
		const raw = window.itemsDescription[id].name;
		return resolveHeroineEscape(Array.isArray(raw) ? raw.join("") : raw);
	}
	const itemObj = window.$dataItems && $dataItems[id];
	return (itemObj && itemObj.name) ? resolveHeroineEscape(itemObj.name) : "";
}


//------------------------------------------------------------------------------
// 舞台辅助工具（不污染源地图缓存）
//------------------------------------------------------------------------------
let _savedFontFace = null;
let _forceCookingFail = false;

function stagePrelude(mapId, bg){
	$gameMap._mapId = mapId;
	$gameMap.chahuiMapTemp = $gameMap.chahuiMapTemp || {};
	// 兼容全新开局（尚未完成序章起名）直接按 F10 跳转时的默认多语言称呼
	try {
		if (window.$gameStrings && !$gameStrings.value(120)) {
			const hn = (window.systemFeatureText && window.systemFeatureText.heroineName) || "澪";
			$gameStrings.setValue(120, String(hn));
			$gameVariables.setValue(10, String(hn));
		}
		if (window.$gameStrings && !$gameStrings.value(121)) {
			const on = (window.systemFeatureText && window.systemFeatureText.heroName) || "哥哥";
			$gameStrings.setValue(121, String(on));
		}
		if (window.$gameSwitches && !$gameSwitches.value(332)) $gameSwitches.setValue(332, true);
	} catch (e) {}
	try { chahuiUtil.loadMapEventDialogue(undefined, mapId); } catch (e) { console.warn("[SceneJump] dialogue", e); }
	if (bg) {
		const id = bg.id || 1;
		const ox = bg.x || 0, oy = bg.y || 0;
		const sx = bg.scaleX || bg.scale || 100, sy = bg.scaleY || bg.scale || 100;
		const op = bg.opacity !== undefined ? bg.opacity : 255;
		if (bg.path) {
			$gameScreen.showPictureFromPath(id, bg.path, bg.img, bg.origin || 0, ox, oy, sx, sy, op, bg.blend || 0);
		} else {
			$gameScreen.showPicture(id, bg.img, bg.origin || 0, ox, oy, sx, sy, op, bg.blend || 0);
		}
	}
}

function spawnSame(mapId, ids, extraMap){
	const data = window.$dataSpawnMapList && $dataSpawnMapList[mapId];
	for (const id of ids) {
		if (data && Array.isArray(data.events) && !data.events[id]) continue;
		const extra = (extraMap && extraMap[id]) || {};
		$gameMap.spawnEventQJ(mapId, id, 2, 2, false, extra, id);
	}
}

function spawnAllMapEvents(mapId, excludeIds){
	const data = window.$dataSpawnMapList && $dataSpawnMapList[mapId];
	if (!data || !Array.isArray(data.events)) return;
	const skip = new Set(excludeIds || []);
	for (const ev of data.events) {
		if (!ev || skip.has(ev.id)) continue;
		const sx = Math.min(4, Math.max(0, ev.x || 2));
		const sy = Math.min(4, Math.max(0, ev.y || 2));
		$gameMap.spawnEventQJ(mapId, ev.id, sx, sy, false, {}, ev.id);
	}
}

function cloneStageEventPages(eid){
	const ev = $gameMap.event(eid);
	if (!ev || typeof ev.event !== "function") return null;
	const orig = ev.event();
	if (!orig || !orig.pages) return null;
	const copy = JsonEx.makeDeepCopy(orig);
	ev.event = function(){ return copy; };
	if (ev._eventData) ev._eventData = copy;
	return copy;
}

function appendFinishToPage(eid, pageNum){
	const copy = cloneStageEventPages(eid);
	if (!copy || !copy.pages[pageNum - 1]) return;
	const list = copy.pages[pageNum - 1].list;
	const cmd = {
		code: 355, indent: 0,
		parameters: ["if(window.RecallStage&&RecallStage.isActive()&&!RecallStage._finishing)RecallStage.finish(this);"]
	};
	let idx = list.length - 1;
	while (idx > 0 && list[idx].code !== 0) idx--;
	list.splice(Math.max(0, idx), 0, cmd);
}

function spawnStubEvents(srcMapId, srcEvId, ids, mode){
	for (const id of ids) {
		if ($gameMap.event(id)) continue;
		$gameMap.spawnEventQJ(srcMapId, srcEvId, 0, 0, false, {}, id);
		const ev = $gameMap.event(id);
		if (!ev) continue;
		const copy = cloneStageEventPages(id);
		if (copy) {
			copy.pages = [{
				conditions: { actorId: 1, actorValid: false, itemId: 1, itemValid: false, selfSwitchCh: "A", selfSwitchValid: false, switch1Id: 1, switch1Valid: false, switch2Id: 1, switch2Valid: false, variableId: 1, variableValid: false, variableValue: 0 },
				directionFix: true,
				image: { characterIndex: 0, characterName: "", direction: 2, pattern: 0, tileId: 0 },
				list: [{ code: 0, indent: 0, parameters: [] }],
				moveFrequency: 3, moveRoute: { list: [{ code: 0, parameters: [] }], repeat: true, skippable: false, wait: false },
				moveSpeed: 3, moveType: 0, priorityType: 0, stepAnime: false, through: true, trigger: 0, walkAnime: false
			}];
			try { ev.refresh(); } catch (e) {}
		}
		if (mode === "finish") {
			const fin = function(){
				const RS = window.RecallStage;
				if (RS && RS.isActive() && !RS._finishing) RS.finish(null);
			};
			ev.start = fin;
			ev.steupCEQJ = fin;
		} else {
			ev.start = function(){};
			ev.steupCEQJ = function(){};
		}
	}
}

function sisterExperience(n){
	try {
		const a = $gameActors.actor(2);
		if (a && typeof a.setSkillMasteryUses === "function" && a.skillMasteryUses(190) < n) {
			a.setSkillMasteryUses(190, n);
		}
	} catch (e) {}
}

function equipSisterDefault(pantyId = 156, topId = 152, bottomId = 153){
	try {
		const a = $gameActors.actor(2);
		if (!a) return;
		if (pantyId) {
			$gameParty.gainItem($dataArmors[pantyId], 1);
			a.changeEquipById(2, pantyId);
		} else {
			a.changeEquipById(2, null);
		}
		if (topId) {
			$gameParty.gainItem($dataArmors[topId], 1);
			a.changeEquipById(3, topId);
		}
		if (bottomId) {
			$gameParty.gainItem($dataArmors[bottomId], 1);
			a.changeEquipById(4, bottomId);
		}
	} catch (e) {}
}

function learnPlayerSkill(skillId, masteryLevel = 8){
	try {
		const a = $gameActors.actor(1);
		if (!a) return;
		a.learnSkill(skillId);
		if (typeof a.setSkillMasteryLevel === "function") a.setSkillMasteryLevel(skillId, masteryLevel);
		if (typeof a.setSkillMasteryUses === "function") a.setSkillMasteryUses(skillId, 50);
	} catch (e) {}
}

function showSisterTachie(x = 1000, y = 150, kao = "mio_tachie_kao_smile", opts = {}){
	try {
		$gameScreen.showPicture(16, kao, 0, x, y, 100, 100, 255, 0);
		chahuiUtil.imoutoOutfitloading(x, y, opts);
	} catch (e) {}
}

// 供未实装文本的静态CG占位条目播放舞台全屏鉴赏演出（点击推进 → 自动结束还原）
function startCgShowcase(slides, bgmName){
	if (bgmName) {
		try { AudioManager.playBgm({ name: bgmName, volume: 75, pitch: 100, pan: 0 }); } catch (e) {}
	}
	$gameMap.spawnEventQJ(4, 9, 0, 0, false, {}, 90);
	const copy = cloneStageEventPages(90);
	if (!copy) return;
	const list = [
		{ code: 221, indent: 0, parameters: [] },
		{ code: 355, indent: 0, parameters: ["$gameScreen.showPicture(1, 'black', 0, 0, 0, 120, 120, 255, 0);"] }
	];
	slides.forEach((sl, idx) => {
		const picPath = sl.pic;
		list.push({ code: 355, indent: 0, parameters: [
			`for(let i=2;i<=20;i++)$gameScreen.erasePicture(i);` +
			`$gameScreen.showPicture(5, ${JSON.stringify(picPath)}, 0, ${sl.x || 0}, ${sl.y || 0}, ${sl.scale || 100}, ${sl.scale || 100}, 255, 0);`
		]});
		if (idx === 0) list.push({ code: 222, indent: 0, parameters: [] });
		list.push({ code: 230, indent: 0, parameters: [15] });
		list.push({ code: 101, indent: 0, parameters: ["", 0, 0, 2, ""] });
		for (const line of sl.lines) {
			list.push({ code: 401, indent: 0, parameters: [line] });
		}
	});
	list.push({ code: 355, indent: 0, parameters: ["if(window.RecallStage&&RecallStage.isActive()&&!RecallStage._finishing)RecallStage.finish(this);"] });
	list.push({ code: 0, indent: 0, parameters: [] });
	copy.pages[0].trigger = 0;
	copy.pages[0].list = list;
	$gameMap.event(90).steupCEQJ(1);
}

//------------------------------------------------------------------------------
// 全量场景注册表（画廊补全 + 差分 + 隐藏SLG剧情）
//------------------------------------------------------------------------------
SJ.custom = {
	// ==================== H 主线与核心本番 ====================
	"SJ_470": {
		cat: "h_main", gallery: "470", badge: "470", label: "看成人录像带（前/后双路线全开）", where: "客厅·深夜",
		maps: [ 54 ], sjSrc: [ 54, 12 ],
		preset: {
			variables: { 61: 22, 62: 10 }, maxHp: 400,
			script(){
				sisterExperience(12);
				$gameSelfVariables.setValue([1, 2, "nakadashi"], 1);
				$gameSelfVariables.setValue([1, 2, "analMastery"], 12);
			}
		},
		setup(){
			spawnSame(54, [12, 13, 14]);
			stagePrelude(54, { path: "living_room", img: "living_S_N_RL", scale: 50 });
			$gameMap.event(12).steupCEQJ(1);
		}
	},
	"SJ_471": {
		cat: "h_main", gallery: "471", badge: "471", label: "后庭开发（完全开发直入）", where: "客厅·深夜",
		maps: [ 54 ], sjSrc: [ 54, 14 ],
		preset: {
			variables: { 61: 22, 62: 30 }, maxHp: 400,
			script(){
				sisterExperience(12);
				$gameSelfVariables.setValue([1, 2, "nakadashi"], 1);
				$gameSelfVariables.setValue([1, 2, "analMastery"], 12);
			}
		},
		setup(){
			spawnSame(54, [12, 13, 14]);
			stagePrelude(54, { path: "living_room", img: "living_S_N_RL", x: -1400, y: -700, scale: 100 });
			$gameMap.event(14).steupCEQJ(1);
		}
	},
	"SJ_471_BOOST": {
		cat: "h_main", gallery: null, badge: "471B", label: "后庭开发（水馒头初次突破差分）", where: "客厅·深夜",
		maps: [ 54 ], sjSrc: [ 54, 14 ],
		preset: {
			variables: { 61: 22, 62: 30 }, maxHp: 400,
			script(){
				sisterExperience(12);
				$gameSelfVariables.setValue([1, 2, "nakadashi"], 1);
				$gameSelfVariables.setValue([1, 2, "analMastery"], 5);
				try { $gameActors.actor(2)?.addState(47); } catch (e) {}
			}
		},
		setup(){
			spawnSame(54, [12, 13, 14]);
			stagePrelude(54, { path: "living_room", img: "living_S_N_RL", x: -1400, y: -700, scale: 100 });
			$gameMap.event(14).steupCEQJ(1);
		}
	},
	"SJ_433_DOGGY": {
		cat: "h_main", gallery: null, badge: "433B", label: "客厅趴桌背后位本番（直达二阶段）", where: "客厅·内射/外射+镜头缩放",
		maps: [ 38 ], sjSrc: [ 38, 17 ],
		preset: {
			variables: { 61: 16, 62: 30, 25: 70 }, maxHp: 500,
			script(){
				equipSisterDefault(156, 152, 153);
				sisterExperience(12);
				$gameSelfVariables.setValue([1, 2, "nakadashi"], 2);
			}
		},
		setup(){
			spawnSame(38, [16, 17]);
			stagePrelude(38, null);
			$gameMap.event(17).steupCEQJ(1);
		}
	},
	"SJ_489": {
		cat: "h_main", gallery: "489", badge: "489", label: "发情（厕所偷看与正常射精完整版）", where: "厕所·选「偷偷自慰」走完整发情线",
		maps: [ 20 ], sjSrc: [ 20, 22 ],
		preset: {
			variables: { 18: 7, 61: 20, 62: 0 }, maxHp: 400,
			script(){ $gameSelfSwitches.setValue([20, 21, "C"], true); }
		},
		setup(){
			spawnSame(20, [21, 22, 23], { 22: { recallId: 489 } });
			$gameMap.event(22).steupCEQJ(1);
		}
	},
	"SJ_TREAT1": {
		cat: "h_main", gallery: "ImoutoTreatsOniichan1", badge: "473", label: "色色的治疗 1（常规醒来口交）", where: "哥哥卧室·早晨",
		maps: [ 21 ], sjSrc: [ 21, 8 ],
		preset: {
			variables: { 61: 8, 62: 30, 25: 30 }, maxHp: 400,
			script(){ sisterExperience(10); }
		},
		setup(){
			spawnSame(21, [8]);
			stagePrelude(21, null);
			$gameMap.event(8).steupCEQJ(2);
		}
	},
	"SJ_TREAT1B": {
		cat: "h_main", gallery: null, badge: "473B", label: "色色的治疗 1（兴奋度>50醒来已在口交）", where: "哥哥卧室·早晨差分",
		maps: [ 21 ], sjSrc: [ 21, 8 ],
		preset: {
			variables: { 61: 8, 62: 30, 25: 65 }, maxHp: 400,
			script(){ sisterExperience(10); }
		},
		setup(){
			spawnSame(21, [8]);
			stagePrelude(21, null);
			$gameMap.event(8).steupCEQJ(2);
		}
	},
	"SJ_TREAT23_PREVIEW": {
		cat: "h_main", gallery: "ImoutoTreatsOniichan2", badge: "474", label: "色色的治疗 2&3（口交→乳交→骑乘位连续演出）", where: "哥哥卧室·开发者实装帧动画页",
		maps: [ 21 ], sjSrc: [ 21, 8 ],
		preset: { variables: { 61: 8, 62: 30 }, maxHp: 400 },
		setup(){
			spawnSame(21, [8]);
			stagePrelude(21, { path: "onichann_room", img: "mainroom_S_M" });
			$gameNumberArray.setValue(41, [5, 6, 7, 8, 9]);
			const copy = cloneStageEventPages(8);
			if (copy && copy.pages[2]) {
				const list = copy.pages[2].list;
				list.splice(list.length - 1, 0,
					{ code: 230, indent: 0, parameters: [120] },
					{ code: 101, indent: 0, parameters: ["", 0, 0, 2, ""] },
					{ code: 401, indent: 0, parameters: [SJ.ui().cgTreat23] },
					{ code: 355, indent: 0, parameters: ["if(window.RecallStage&&RecallStage.isActive()&&!RecallStage._finishing)RecallStage.finish(this);"] }
				);
			}
			$gameMap.event(8).steupCEQJ(3);
		}
	},
	"SJ_TREAT3_PREVIEW": {
		cat: "h_main", gallery: "ImoutoTreatsOniichan3", badge: "479", label: "色色的治疗 3（直达护士服骑乘位演出）", where: "哥哥卧室·骑乘位CG序列",
		maps: [ 21 ], sjSrc: [ 21, 8 ],
		preset: { variables: { 61: 8, 62: 30 }, maxHp: 400 },
		setup(){
			spawnSame(21, [8]);
			stagePrelude(21, { path: "onichann_room", img: "mainroom_S_M" });
			$gameNumberArray.setValue(41, [5, 6, 7, 8]);
			const copy = cloneStageEventPages(8);
			if (copy && copy.pages[2]) {
				// 保留第3页从骑乘位开始的指令（索引61起）
				const tail = copy.pages[2].list.slice(61, copy.pages[2].list.length - 1);
				copy.pages[2].list = [
					...tail,
					{ code: 355, indent: 0, parameters: ["$gameMap.event(this._eventId).steupCEQJ(6);"] },
					{ code: 230, indent: 0, parameters: [120] },
					{ code: 101, indent: 0, parameters: ["", 0, 0, 2, ""] },
					{ code: 401, indent: 0, parameters: [SJ.ui().cgTreat3] },
					{ code: 355, indent: 0, parameters: ["if(window.RecallStage&&RecallStage.isActive()&&!RecallStage._finishing)RecallStage.finish(this);"] },
					{ code: 0, indent: 0, parameters: [] }
				];
			}
			$gameMap.event(8).steupCEQJ(3);
		}
	},
	"SJ_GAME_SEGS": {
		cat: "h_main", gallery: "playGamesWithImouto", badge: "464", label: "一起玩游戏·骑乘位本番", where: "妹妹卧室·游戏干扰本番",
		maps: [ 7 ], sjSrc: [ 7, 6 ],
		preset: {
			variables: { 61: 21, 62: 0 }, maxHp: 400,
			script(){
				sisterExperience(10);
				$gameSelfVariables.setValue([1, 2, "nakadashi"], 1);
			}
		},
		setup(){
			spawnSame(7, [3, 6]);
			stagePrelude(7, null);
			$gameMap.event(6).steupCEQJ(1);
		}
	},
	"SJ_EX_GAME_PRANK": {
		cat: "h_main", gallery: null, badge: "464全", label: "一起玩游戏（怀中恶作剧→开腿→绝顶→本番全沙盒）", where: "妹妹卧室·完整恶作剧干扰玩法",
		maps: [ 7 ], sjSrc: [ 7, 21 ],
		preset: {
			variables: { 61: 20, 62: 30, 13: 21, 15: 7, 18: 7, 20: 85, 26: 35 }, maxHp: 500,
			script(){
				equipSisterDefault(156, 152, 153);
				sisterExperience(12);
				$gameSelfVariables.setValue([1, 2, "nakadashi"], 2);
			}
		},
		setup(){
			stagePrelude(7, null);
			spawnAllMapEvents(7, []);
		}
	},
	"SJ_EX_KOKOKENSA": {
		cat: "h_main", gallery: null, badge: "口腔H", label: "妹妹被辣哭与口腔检查（含2段NSFW张嘴特写动画）", where: "妹妹卧室·喂牛奶/安抚→伸舌检查",
		maps: [ 54 ], sjSrc: [ 54, 6 ],
		preset: {
			variables: { 61: 20, 62: 0, 15: 7, 18: 6, 20: 50 },
			items: [ [25, 2], [26, 2] ], maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); sisterExperience(8); }
		},
		setup(){
			spawnSame(54, [6]);
			stagePrelude(54, null);
			$gameMap.event(6).steupCEQJ(1);
		}
	},

	// ==================== 福利 · 偷窥 · 浴室 · 夜袭 ====================
	"SJ_468": {
		cat: "ecchi", gallery: "468", badge: "468", label: "偷窥换衣服 I（手动拉门潜入体验）", where: "洗面所·拖拽门缝偷看脱衣",
		maps: [ 3 ], sjSrc: [ 3, 23 ],
		preset: {
			variables: { 61: 20, 62: 0, 15: 6, 18: 5, 16: 30 }, maxHp: 400,
			script(){
				equipSisterDefault(156, 152, 153);
				learnPlayerSkill(10, 9);
				$gameSelfVariables.setValue([3, 23, "times"], 3);
			}
		},
		setup(){
			spawnSame(3, [13, 23, 25, 26]);
			stagePrelude(3, null);
			$gameMap.event(23).steupCEQJ(1);
		}
	},
	"SJ_468_DIRECT": {
		cat: "ecchi", gallery: null, badge: "468直", label: "偷窥换衣服 I（免拉门直接偷窥成功）", where: "洗面所·直接播放换衣动画",
		maps: [ 3 ], sjSrc: [ 3, 23 ],
		preset: {
			variables: { 61: 20, 62: 0, 15: 6, 18: 5 }, maxHp: 400,
			script(){
				equipSisterDefault(156, 152, 153);
				$gameSelfVariables.setValue([3, 23, "times"], 3);
			}
		},
		setup(){
			spawnSame(3, [23, 25, 26]);
			stagePrelude(3, { path: "washroom_event", img: "washroom_FrontViewWideShot" });
			$gameScreen.setVideoPictureName("washroom_Imouto_datsui_whitePanties_bareta", true, false);
			$gameScreen.showPicture(10, "", 0, 960, 180, 50, 50, 255, 0);
			const pic = $gameScreen.picture(10);
			if (pic) { pic.setVideoLoop(false); pic.setVideoPause(true); }
			$gameScreen.showPictureFromPath(49, "washroom_event", "washroom_door1", 0, 0, 0, 100, 100, 255, 0);
			$gameScreen.showPictureFromPath(50, "washroom_event", "washroom_door2", 0, -1280, 0, 100, 100, 255, 0);
			$gameMap.event(23).steupCEQJ(5);
		}
	},
	"SJ_451": {
		cat: "ecchi", gallery: "451", badge: "451", label: "偷窥换衣服 II（暴露抓包·健康诊断掀衣）", where: "洗面所·选「健康诊断」解锁451",
		maps: [ 3 ], sjSrc: [ 3, 25 ],
		preset: {
			variables: { 61: 20, 62: 0, 15: 6, 18: 4, 16: 30, 20: 75 }, maxHp: 400,
			switches: { 498: true },
			script(){
				equipSisterDefault(156, 152, 153);
				$gameSelfVariables.setValue([3, 23, "times"], 3);
			}
		},
		setup(){
			spawnSame(3, [13, 23, 25, 26]);
			stagePrelude(3, { path: "washroom_event", img: "washroom_FrontViewWideShot" });
			$gameScreen.setVideoPictureName("washroom_Imouto_datsui_whitePanties_bareta", true, false);
			$gameScreen.showPicture(10, "", 0, 960, 180, 50, 50, 255, 0);
			const pic = $gameScreen.picture(10);
			if (pic) { pic.setVideoLoop(false); pic.setVideoPause(true); }
			$gameScreen.showPictureFromPath(49, "washroom_event", "washroom_door1", 0, 0, 0, 100, 100, 255, 0);
			$gameScreen.showPictureFromPath(50, "washroom_event", "washroom_door2", 0, -1250, 0, 100, 100, 255, 0);
			$gameMap.event(25).steupCEQJ(1);
		}
	},
	"SJ_478": {
		cat: "ecchi", gallery: "478", badge: "478", label: "偷窥换衣服 III（正面色诱脱胖次展示）", where: "洗面所·高欲求主动诱惑",
		maps: [ 3 ], sjSrc: [ 3, 26 ],
		preset: {
			variables: { 61: 20, 62: 0, 15: 7, 18: 7, 16: 85, 20: 85 }, maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(3, [23, 25, 26]);
			stagePrelude(3, { path: "washroom_event", img: "washroom_FrontViewWideShot" });
			$gameScreen.setVideoPictureName("washroom_Imouto_datsui_whitePanties_seduction", true, false);
			$gameScreen.showPictureFromPath(49, "washroom_event", "washroom_door1", 0, 0, 0, 100, 100, 255, 0);
			$gameScreen.showPictureFromPath(50, "washroom_event", "washroom_door2", 0, -1350, 0, 100, 100, 255, 0);
			$gameMap.event(26).steupCEQJ(1);
		}
	},
	"SJ_478_BACK": {
		cat: "ecchi", gallery: null, badge: "478B", label: "偷窥换衣服 III（背对视角翘臀色诱差分）", where: "洗面所·背面色诱动画",
		maps: [ 3 ], sjSrc: [ 3, 26 ],
		preset: {
			variables: { 61: 20, 62: 0, 15: 7, 18: 7, 16: 85, 20: 85 }, maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(3, [23, 25, 26]);
			stagePrelude(3, { path: "washroom_event", img: "washroom_FrontViewWideShot" });
			$gameScreen.setVideoPictureName("washroom_sis_datsui_ura_whitePanties_seduction", true, false);
			$gameScreen.showPictureFromPath(49, "washroom_event", "washroom_door1", 0, 0, 0, 100, 100, 255, 0);
			$gameScreen.showPictureFromPath(50, "washroom_event", "washroom_door2", 0, -1350, 0, 100, 100, 255, 0);
			$gameMap.event(26).steupCEQJ(2);
		}
	},
	"SJ_FANTASY": {
		cat: "ecchi", gallery: "Fantasy", badge: "454", label: "妄想的妹妹？（洗面所脑补CG + 潜入搜衣篮/偷窥沙盒）", where: "洗面所·脑补后可继续翻胖次或偷看洗澡",
		maps: [ 3 ], sjSrc: [ 3, 3 ],
		preset: {
			variables: { 61: 20, 62: 10, 25: 65, 26: 25, 16: 75 }, maxHp: 400,
			script(){
				equipSisterDefault(156, 152, 153);
				learnPlayerSkill(10, 8);
				learnPlayerSkill(16, 5);
				$gameSelfVariables.setValue([1, 1, "sneakIntoWashroom"], 2);
			}
		},
		setup(){
			spawnSame(3, [3, 4, 5, 6, 7, 9, 13, 16, 17, 29, 32]);
			stagePrelude(3, { path: "washroom_event", img: "washroom_S_N_RL_BL", scale: 50 });
			$gameScreen.showPictureFromPath(4, "washroom_event", "washroom_sis_clothes_nopanties", 0, 0, 0, 50, 50, 255, 0);
			$gameScreen.showPictureFromPath(5, "washroom_event", "washroom_sis_clothes_whitePanties", 0, 0, 0, 50, 50, 255, 0);
			$gameScreen.showPictureFromPath(7, "washroom_event", "washroom_sprinkler", 0, 0, 0, 100, 100, 255, 0);
			$gameScreen.showPictureFromPath(8, "washroom_event", "washroom_sis_shadow2", 0, 0, 0, 100, 100, 255, 0);
			$gameScreen.showPictureFromPath(9, "washroom_event", "washroom_fog", 0, 0, 0, 100, 100, 255, 0);
			$gameScreen.showPictureFromPath(10, "washroom_event", "washroom_doorLine", 0, 0, 0, 100, 100, 255, 0);
			try { QJ.MPMZ.tl._imoutoUtilWashRoomPeekingTimeCalculation(); } catch (e) {}
			$gameMap.event(3).steupCEQJ(5);
		}
	},
	"SJ_EX_WASH_PANTY": {
		cat: "ecchi", gallery: null, badge: "胖次H", label: "洗面所衣篮（偷翻胖次品鉴/闻舔/胖次手冲射精）", where: "洗面所·直达衣篮胖次互动",
		maps: [ 3 ], sjSrc: [ 3, 6 ],
		preset: {
			variables: { 61: 20, 62: 15, 25: 60, 26: 20, 16: 80 }, maxHp: 400,
			script(){
				equipSisterDefault(156, 152, 153);
				learnPlayerSkill(16, 5);
			}
		},
		setup(){
			spawnSame(3, [3, 4, 5, 6, 7, 9, 13, 16, 17, 29]);
			stagePrelude(3, { path: "washroom_event", img: "washroom_S_N_RL_BL", scale: 50 });
			$gameScreen.showPictureFromPath(4, "washroom_event", "washroom_sis_clothes_nopanties", 0, 0, 0, 50, 50, 255, 0);
			$gameScreen.showPictureFromPath(5, "washroom_event", "washroom_sis_clothes_whitePanties", 0, 0, 0, 50, 50, 255, 0);
			$gameScreen.showPictureFromPath(7, "washroom_event", "washroom_sprinkler", 0, 0, 0, 100, 100, 255, 0);
			$gameScreen.showPictureFromPath(8, "washroom_event", "washroom_sis_shadow2", 0, 0, 0, 100, 100, 255, 0);
			$gameScreen.showPictureFromPath(9, "washroom_event", "washroom_fog", 0, 0, 0, 100, 100, 255, 0);
			$gameScreen.showPictureFromPath(10, "washroom_event", "washroom_doorLine", 0, 0, 0, 100, 100, 255, 0);
			$gameMap.chahuiMapTemp = $gameMap.chahuiMapTemp || {};
			$gameMap.chahuiMapTemp.allowStealPanties = false;
			$gameMap.event(6).steupCEQJ(1);
		}
	},
	"SJ_SLIPS": {
		cat: "ecchi", gallery: "ImoutoSlips", badge: "453", label: "妹妹滑倒（借洗发水浴巾滑落平地摔CG）", where: "洗面所·直接触发滑倒CG",
		maps: [ 3 ], sjSrc: [ 3, 32 ],
		preset: {
			variables: { 61: 20, 62: 20, 15: 6, 18: 5, 20: 80 },
			items: [ [184, 2] ], maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(3, [32]);
			stagePrelude(3, { path: "washroom_event", img: "washroom_S_N_DO_RL_BL" });
			try { $gameActors.actor(2)?.addState(25); } catch (e) {}
			showSisterTachie(1400, 150, "mio_tachie_kao_shy2");
			$gameMap.event(32).steupCEQJ(4);
		}
	},
	"SJ_SHAMPOO": {
		cat: "ecchi", gallery: null, badge: "453全", label: "妹妹借洗发水（完整开门递洗发水互动分支）", where: "洗面所·可选递洗发水/恶作剧",
		maps: [ 3 ], sjSrc: [ 3, 32 ],
		preset: {
			variables: { 61: 20, 62: 20, 15: 6, 18: 5, 20: 80 },
			items: [ [184, 2] ], maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(3, [3, 13, 32]);
			stagePrelude(3, { path: "washroom_event", img: "washroom_S_N_RL_BL" });
			$gameMap.event(32).steupCEQJ(1);
		}
	},
	"SJ_BATHE": {
		cat: "ecchi", gallery: "batheWithImouto", badge: "445", label: "和妹妹一起泡澡（浴缸贴贴CG·揉胸/耳语/捏小黄鸭）", where: "浴室·多次共浴贴贴CG模式",
		maps: [ 6 ], sjSrc: [ 6, 3 ],
		preset: {
			variables: { 61: 20, 62: 0, 15: 7, 18: 6, 20: 85, 25: 55 },
			switches: { 495: true }, maxHp: 400,
			script(){
				sisterExperience(10);
				$gameSelfVariables.setValue([1, 2, "batheTogether"], 3);
				$gameSelfVariables.setValue([1, 2, "healing"], 3);
				$gameSelfVariables.setValue([1, 2, "bathroomUdeTsukamiBakku"], 1);
			}
		},
		setup(){
			spawnSame(6, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12]);
			stagePrelude(6, { path: "bathroom_event", img: "bathroom_filled", scale: 50 });
			$gameScreen.showPictureFromPath(9, "bathroom_event", "bathroom_sis_bothbathing_kao1", 0, 290, 410, 50, 50, 255, 0);
			$gameScreen.showPictureFromPath(15, "bathroom_event", "bathroom_rubberDuck_S", 0, 868, 885, 85, 85, 255, 0);
			$gameMap.event(3).steupCEQJ(1);
		}
	},
	"SJ_BATHE_FIRST": {
		cat: "ecchi", gallery: null, badge: "445初", label: "和妹妹一起泡澡（初次共浴摸胸与中暑灵魂出窍）", where: "浴室·初回限定晕堂搞笑演出",
		maps: [ 6 ], sjSrc: [ 6, 3 ],
		preset: {
			variables: { 61: 20, 62: 0, 15: 6, 18: 4, 20: 80 },
			switches: { 495: true, 101: true }, maxHp: 400,
			script(){ $gameSelfVariables.setValue([1, 2, "batheTogether"], 0); }
		},
		setup(){
			spawnSame(6, [1, 3, 6, 8, 12]);
			stagePrelude(6, { path: "bathroom_event", img: "bathroom_filled", scale: 50 });
			$gameScreen.showPictureFromPath(7, "bathroom_event", "bathroom_sis_bothbathing_towel0", 0, 290, 410, 50, 50, 255, 0);
			$gameScreen.showPictureFromPath(9, "bathroom_event", "bathroom_sis_bothbathing_kao2", 0, 290, 410, 50, 50, 255, 0);
			$gameMap.event(3).steupCEQJ(1);
		}
	},
	"SJ_HELP_WASH": {
		cat: "ecchi", gallery: "helpWashImouto", badge: "452", label: "帮妹妹洗澡（搓背偷偷射精+洗正面欧派解锁版）", where: "浴室·已解除回想模式「射出来」封印",
		maps: [ 6 ], sjSrc: [ 6, 5 ],
		preset: {
			variables: { 61: 20, 62: 15, 25: 60, 26: 35 }, maxHp: 400,
			script(){
				sisterExperience(8);
				$gameSelfVariables.setValue([1, 2, "bathroomSumata"], 1);
			}
		},
		setup(){
			spawnSame(6, [5, 8]);
			spawnStubEvents(6, 8, [1], "finish");
			stagePrelude(6, { path: "bathroom_event", img: "bathroom_filled", scale: 50 });
			// 解除第2页对 RecallStage 禁用「射出来」（洗正面+射背上CG）的限制
			const copy = cloneStageEventPages(5);
			if (copy && copy.pages[1]) {
				for (const c of copy.pages[1].list) {
					if ((c.code === 355 || c.code === 655) && typeof c.parameters[0] === "string") {
						c.parameters[0] = c.parameters[0].replace("if (RecallStage.isActive())", "if (false)");
					}
				}
			}
			$gameMap.event(5).steupCEQJ(1);
		}
	},
	"SJ_486": {
		cat: "ecchi", gallery: "486", badge: "486", label: "恶魔的诅咒（浴室下体七彩发光大危机）", where: "浴室·深渊诅咒搞笑福利",
		maps: [ 6 ], sjSrc: [ 6, 12 ],
		preset: {
			variables: { 61: 20, 62: 0, 15: 6, 18: 4 }, maxHp: 400,
			script(){ try { $gameActors.actor(1)?.addState(13); } catch (e) {} }
		},
		setup(){
			spawnSame(6, [12]);
			stagePrelude(6, { path: "bathroom_event", img: "bathroom_filled", scale: 50 });
			$gameScreen.showPictureFromPath(4, "bathroom_event", "bathroom_sis_bothbathing_back0", 0, 290, 410, 50, 50, 255, 0);
			$gameScreen.showPictureFromPath(7, "bathroom_event", "bathroom_sis_bothbathing_towel0", 0, 290, 410, 50, 50, 255, 0);
			$gameScreen.showPictureFromPath(8, "bathroom_event", "bathroom_sis_bothbathing_waterMask", 0, 290, 410, 50, 50, 255, 0);
			$gameScreen.showPictureFromPath(9, "bathroom_event", "bathroom_sis_bothbathing_kao2", 0, 290, 410, 50, 50, 255, 0);
			$gameScreen.showPictureFromPath(11, "bathroom_event", "bathroom_oniichan_back0", 0, 290, 410, 50, 50, 255, 0);
			$gameMap.event(12).steupCEQJ(1);
		}
	},
	"SJ_TOILET_WALKIN": {
		cat: "ecchi", gallery: "walkInOnImoutoOnToilet", badge: "469", label: "撞见妹妹上厕所（开门撞见/幸运色狼偷窥CG）", where: "厕所·可选偷窥解锁CG或连敲门",
		maps: [ 20 ], sjSrc: [ 20, 5 ],
		preset: {
			variables: { 61: 21, 62: 0, 20: 75 }, maxHp: 400,
			script(){ learnPlayerSkill(6, 5); }
		},
		setup(){
			spawnSame(20, [5]);
			stagePrelude(20, null);
			$gameMap.event(5).steupCEQJ(1);
		}
	},
	"SJ_EX_ROACH_PEE": {
		cat: "ecchi", gallery: null, badge: "除虫嘘嘘", label: "厕所除蟑螂·守在门口看妹妹嘘嘘", where: "厕所·第三次遭遇蟑螂高好感路线",
		maps: [ 20 ], sjSrc: [ 20, 6 ],
		preset: { variables: { 61: 21, 62: 15, 15: 7, 18: 5, 20: 80 }, maxHp: 400 },
		setup(){
			spawnSame(20, [6]);
			stagePrelude(20, null);
			$gameMap.event(6).steupCEQJ(3);
		}
	},
	"SJ_482": {
		cat: "ecchi", gallery: "482", badge: "482", label: "白衣天使？（护士服紧绷崩飞纽扣乳摇）", where: "玄关·重伤归来初回护士服演出",
		maps: [ 24 ], sjSrc: [ 24, 10 ],
		preset: {
			variables: { 61: 18, 62: 0, 15: 6, 18: 4, 20: 80 }, maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(24, [10]);
			stagePrelude(24, { img: "entrance_S_E_DO_RL", scale: 100 });
			$gameMap.event(10).steupCEQJ(1);
		}
	},
	"SJ_482_REPEAT": {
		cat: "ecchi", gallery: null, badge: "482续", label: "白衣天使·护士服温柔包扎后续", where: "玄关·已解锁看护后的护士服包扎差分",
		maps: [ 24 ], sjSrc: [ 24, 10 ],
		preset: {
			variables: { 61: 18, 62: 0, 15: 6, 18: 4, 20: 80 }, maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(24, [10]);
			stagePrelude(24, { img: "entrance_S_E_DO_RL", scale: 100 });
			$gameScreen.showPicture(9, "mio_tachie_ase", 0, 200, 150, 100, 100, 255, 0);
			$gameMap.event(10).steupCEQJ(2);
		}
	},
	"SJ_483": {
		cat: "ecchi", gallery: "483", badge: "483A", label: "看起来好热哦（掀起T恤偷看内裤）", where: "妹妹卧室·T恤亲密接触差分A",
		maps: [ 4 ], sjSrc: [ 4, 4 ],
		preset: {
			variables: { 61: 15, 62: 0, 15: 6, 18: 5, 20: 80 }, maxHp: 400,
			script(){
				equipSisterDefault(156, 152, 153);
				try { $gameActors.actor(2)?.addState(23); } catch (e) {}
				$gameSelfVariables.setValue([4, 50, "times"], 3);
			}
		},
		setup(){
			spawnSame(4, [4]);
			spawnStubEvents(4, 4, [9, 18, 50], "finish");
			stagePrelude(4, { img: "sister_room_night_fine", scale: 100 });
			showSisterTachie(1000, 150, "mio_tachie_kao_smile");
			$gameMap.event(4).steupCEQJ(3, { ImoutoReaction: "A" });
		}
	},
	"SJ_483_B": {
		cat: "ecchi", gallery: null, badge: "483B", label: "看起来好热哦（拉开T恤领口露欧派）", where: "妹妹卧室·T恤亲密接触差分B",
		maps: [ 4 ], sjSrc: [ 4, 4 ],
		preset: {
			variables: { 61: 15, 62: 0, 15: 6, 18: 5, 20: 80 }, maxHp: 400,
			script(){
				equipSisterDefault(156, 152, 153);
				try { $gameActors.actor(2)?.addState(23); } catch (e) {}
				$gameSelfVariables.setValue([4, 50, "times"], 3);
			}
		},
		setup(){
			spawnSame(4, [4]);
			spawnStubEvents(4, 4, [9, 18, 50], "finish");
			stagePrelude(4, { img: "sister_room_night_fine", scale: 100 });
			showSisterTachie(1000, 150, "mio_tachie_kao_smile");
			$gameMap.event(4).steupCEQJ(3, { ImoutoReaction: "B" });
		}
	},
	"SJ_DRY_HAIR": {
		cat: "ecchi", gallery: "dryImoutoHair", badge: "442", label: "帮妹妹吹头发（吊带背心肩带滑落版）", where: "妹妹卧室·浴后吹头发CG",
		maps: [ 4 ], sjSrc: [ 4, 13 ],
		preset: {
			variables: { 61: 21, 62: 0, 15: 6, 18: 4, 20: 80 }, maxHp: 400,
			script(){
				equipSisterDefault(156, 152, 153);
				$gameSelfVariables.setValue([4, 13, "times"], 0);
				$gameSelfSwitches.setValue([4, 10, "B"], false);
			}
		},
		setup(){
			spawnSame(4, [13, 31]);
			spawnStubEvents(4, 13, [18], "finish");
			stagePrelude(4, { img: "sister_room_night_fine", scale: 100 });
			$gameMap.event(13).steupCEQJ(2);
		}
	},
	"SJ_DRY_HAIR_TOWEL": {
		cat: "ecchi", gallery: null, badge: "442巾", label: "帮妹妹吹头发（围浴巾滑落差分）", where: "妹妹卧室·共浴后围浴巾版",
		maps: [ 4 ], sjSrc: [ 4, 13 ],
		preset: {
			variables: { 61: 21, 62: 0, 15: 6, 18: 4, 20: 80 }, maxHp: 400,
			script(){
				equipSisterDefault(156, 152, 153);
				$gameSelfVariables.setValue([4, 13, "times"], 0);
				$gameSelfSwitches.setValue([4, 10, "B"], true);
			}
		},
		setup(){
			spawnSame(4, [13, 31]);
			spawnStubEvents(4, 13, [18], "finish");
			stagePrelude(4, { img: "sister_room_night_fine", scale: 100 });
			$gameScreen.showPictureFromPath(7, "sis_room", "sis_room_CGdryingHair_bathTowel", 0, 0, 0, 100, 100, 255, 0);
			$gameMap.event(13).steupCEQJ(2);
		}
	},
	"SJ_NIGHTRAID": {
		cat: "ecchi", gallery: "NightRaid", badge: "477", label: "夜袭（仰卧睡姿·观察/触摸/脱胖次完整沙盒）", where: "妹妹卧室深夜·选「睡觉」自动结束回想",
		maps: [ 19 ], sjSrc: [ 19, 1 ],
		preset: {
			variables: { 61: 1, 62: 30, 43: 1, 15: 7, 18: 6, 26: 25 },
			switches: { 49: true }, maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			stagePrelude(19, null);
			spawnAllMapEvents(19, []);
		}
	},
	"SJ_NIGHTRAID_2": {
		cat: "ecchi", gallery: null, badge: "477侧", label: "夜袭（第二种侧卧睡姿互动沙盒）", where: "妹妹卧室深夜·侧卧睡姿",
		maps: [ 19 ], sjSrc: [ 19, 12 ],
		preset: {
			variables: { 61: 1, 62: 30, 43: 2, 15: 7, 18: 6, 26: 25 },
			switches: { 49: true }, maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			stagePrelude(19, null);
			spawnAllMapEvents(19, []);
		}
	},
	"SJ_NIGHTRAID_3": {
		cat: "ecchi", gallery: null, badge: "477趴", label: "夜袭（第三种趴睡翘臀睡姿互动沙盒）", where: "妹妹卧室深夜·趴睡睡姿",
		maps: [ 19 ], sjSrc: [ 19, 2 ],
		preset: {
			variables: { 61: 1, 62: 30, 43: 3, 15: 7, 18: 6, 26: 25 },
			switches: { 49: true }, maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			stagePrelude(19, null);
			spawnAllMapEvents(19, []);
		}
	},
	"SJ_EX_SHOW_PANTIES": {
		cat: "ecchi", gallery: null, badge: "看胖次", label: "看看胖次（请求妹妹主动掀起裙摆特写）", where: "妹妹卧室·近距离呆毛晃动特写",
		maps: [ 4 ], sjSrc: [ 4, 53 ],
		preset: {
			variables: { 61: 20, 62: 0, 15: 6, 18: 4, 20: 80 }, maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(4, [53]);
			spawnStubEvents(4, 53, [18], "finish");
			stagePrelude(4, { img: "sister_room_night_fine", scale: 100 });
			showSisterTachie(1000, 150, "mio_tachie_kao_smile");
			$gameMap.event(53).steupCEQJ(2);
		}
	},
	"SJ_EX_PANTY_CAUGHT": {
		cat: "ecchi", gallery: null, badge: "偷胖次", label: "偷内衣暴露（双手举胖次房间追逐战）", where: "妹妹卧室·偷胖次被抓包后续",
		maps: [ 4 ], sjSrc: [ 4, 19 ],
		preset: {
			variables: { 61: 21, 62: 0, 15: 5, 18: 3, 20: 70 }, maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(4, [19]);
			stagePrelude(4, null);
			$gameMap.event(19).steupCEQJ(1);
		}
	},
	"SJ_EX_SHINKON": {
		cat: "ecchi", gallery: null, badge: "新婚三问", label: "玄关新婚三问（先吃饭/先洗澡/推倒先吃妹妹）", where: "玄关·傍晚归家全分支语音演出",
		maps: [ 24 ], sjSrc: [ 24, 8 ],
		preset: {
			variables: { 61: 17, 62: 30, 15: 7, 18: 6, 20: 85, 25: 65 }, maxHp: 400,
			script(){
				equipSisterDefault(156, 152, 153);
				sisterExperience(12);
				$gameSelfVariables.setValue([1, 2, "batheTogether"], 3);
				$gameSelfVariables.setValue([1, 2, "nakadashi"], 2);
				$gameSelfSwitches.setValue([24, 8, "B"], true);
			}
		},
		setup(){
			spawnSame(24, [8]);
			stagePrelude(24, { img: "entrance_S_E_DO_RL", scale: 100 });
			$gameMap.event(8).steupCEQJ(1);
		}
	},

	// ==================== 日常 · 夏日 · 料理 · 同眠 ====================
	"SJ_SUMMER_POOL": {
		cat: "daily", gallery: "summerSet", badge: "22", label: "夏日套装（死库水泳装亮相+充气泳池冰棍走光）", where: "妹妹卧室·白天炎热初回泳池全流程",
		maps: [ 54 ], sjSrc: [ 54, 15 ],
		preset: {
			variables: { 61: 13, 62: 0, 15: 7, 18: 6, 20: 85 },
			items: [ [22, 1], [112, 2] ], maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); sisterExperience(10); }
		},
		setup(){
			spawnSame(54, [15]);
			stagePrelude(54, null);
			$gameMap.event(15).steupCEQJ(1);
		}
	},
	"SJ_WATERMELON": {
		cat: "daily", gallery: "eatingWatermelon", badge: "462", label: "吃西瓜（泳池二阶段：喂西瓜+喝洗澡水开腿特写）", where: "妹妹卧室·橡胶泳池自由选项",
		maps: [ 54 ], sjSrc: [ 54, 15 ],
		preset: {
			variables: { 61: 14, 62: 0, 15: 7, 18: 6, 20: 85 },
			items: [ [112, 3] ], maxHp: 400,
			script(){
				equipSisterDefault(156, 152, 153);
				sisterExperience(10);
				$gameSelfSwitches.setValue([54, 15, "P"], true);
			}
		},
		setup(){
			spawnSame(54, [15]);
			stagePrelude(54, { path: "sis_room", img: "sister_room_day_hot", scale: 50 });
			$gameMap.event(15).steupCEQJ(2, { fromOtherBranch: true });
		}
	},
	"SJ_WATERMELON_ROOM": {
		cat: "daily", gallery: null, badge: "462室", label: "吃西瓜（卧室喂冰镇西瓜·居家服动画版）", where: "妹妹卧室·夜晚喂食冰镇西瓜",
		maps: [ 4 ], sjSrc: [ 4, 6 ],
		preset: {
			variables: { 61: 20, 62: 0, 15: 6, 20: 80 },
			items: [ [326, 2], [112, 2] ], maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(4, [6]);
			spawnStubEvents(4, 6, [18], "finish");
			stagePrelude(4, { img: "sister_room_night_fine", scale: 100 });
			showSisterTachie(1000, 150, "mio_tachie_kao_smile");
			$gameMap.event(6).steupCEQJ(3, { chilledWatermelon: true });
		}
	},
	"SJ_FAN_PEEK": {
		cat: "daily", gallery: "coolOffWithFan", badge: "485", label: "吹风扇（高温早归偷看妹妹掀起T恤吹风扇）", where: "妹妹卧室·高温偷窥拉近特写",
		maps: [ 54 ], sjSrc: [ 54, 8 ],
		preset: {
			variables: { 61: 13, 62: 0, 15: 6, 18: 5, 20: 80 },
			switches: { 489: true },
			items: [ [19, 1], [198, 1], [35, 2] ], maxHp: 400,
			script(){
				equipSisterDefault(156, 152, 153);
				$gameSelfSwitches.setValue([54, 8, "B"], true);
			}
		},
		setup(){
			spawnSame(54, [8, 9, 15]);
			stagePrelude(54, null);
			$gameMap.event(8).steupCEQJ(1);
		}
	},
	"SJ_HOT_ROOM": {
		cat: "daily", gallery: null, badge: "485全", label: "炎热天气卧室（吹风扇+聊天触摸+换泳装+喝可乐全互动）", where: "妹妹卧室·点击纳凉小人触发完整菜单",
		maps: [ 54 ], sjSrc: [ 54, 8 ],
		preset: {
			variables: { 61: 13, 62: 0, 15: 7, 18: 6, 20: 85 },
			switches: { 489: true },
			items: [ [19, 1], [198, 1], [22, 1], [35, 3], [112, 2] ], maxHp: 400,
			script(){
				equipSisterDefault(156, 152, 153);
				sisterExperience(10);
				$gameSelfSwitches.setValue([54, 8, "B"], false);
			}
		},
		setup(){
			spawnSame(54, [8, 9, 15]);
			stagePrelude(54, null);
			$gameMap.event(8).steupCEQJ(1);
		}
	},
	"SJ_DRINK_COLA": {
		cat: "daily", gallery: "drinkCola", badge: "488", label: "喝可乐（咕咚畅饮大瓶可乐与打嗝动画）", where: "妹妹卧室·选「直接递给妹妹」",
		maps: [ 54 ], sjSrc: [ 54, 9 ],
		preset: {
			variables: { 61: 14, 62: 0, 15: 6, 20: 80 },
			items: [ [35, 2] ], maxHp: 400,
			script(){
				equipSisterDefault(156, 152, 153);
				try { $gameActors.actor(2)?.addState(23); } catch (e) {}
				$gameSelfVariables.setValue([1, 2, "colaSpray"], 0);
			}
		},
		setup(){
			spawnSame(54, [8, 9]);
			stagePrelude(54, { path: "sis_room", img: "sister_room_day_hot", scale: 50 });
			showSisterTachie(1000, 150, "mio_tachie_kao_smile");
			// 正常喝完可乐(count==0)第104行原本留在自由探索，回想中改为柔和结束还原
			const copy = cloneStageEventPages(9);
			if (copy && copy.pages[3]) {
				const list = copy.pages[3].list;
				for (let i = 0; i < list.length; i++) {
					if (list[i].code === 115 && list[i + 1] && list[i + 1].code === 118 && list[i + 1].parameters[0] === "end") {
						list[i] = { code: 355, indent: 0, parameters: ["if(window.RecallStage&&RecallStage.isActive()&&!RecallStage._finishing)RecallStage.finish(this);"] };
						break;
					}
				}
			}
			$gameMap.event(9).steupCEQJ(4);
		}
	},
	"SJ_SHAKE_COLA": {
		cat: "daily", gallery: "shakeCola", badge: "449", label: "摇可乐（使坏摇晃可乐喷射湿身透视）", where: "妹妹卧室·选「先摇一摇再递给她」",
		maps: [ 54 ], sjSrc: [ 54, 9 ],
		preset: {
			variables: { 61: 14, 62: 0, 15: 6, 20: 80 },
			items: [ [35, 2] ], maxHp: 400,
			script(){
				equipSisterDefault(156, 152, 153);
				try { $gameActors.actor(2)?.addState(23); } catch (e) {}
				$gameSelfVariables.setValue([1, 2, "colaSpray"], 0);
			}
		},
		setup(){
			spawnSame(54, [8, 9]);
			stagePrelude(54, { path: "sis_room", img: "sister_room_day_hot", scale: 50 });
			showSisterTachie(1000, 150, "mio_tachie_kao_smile");
			$gameMap.event(9).steupCEQJ(4);
		}
	},
	"SJ_SHAKE_COLA_SUCK": {
		cat: "daily", gallery: null, badge: "449吸", label: "摇可乐（含住瓶口吸可乐泡沫 TO BE CONTINUED 版）", where: "妹妹卧室·多次摇可乐隐藏爆笑CG",
		maps: [ 54 ], sjSrc: [ 54, 9 ],
		preset: { variables: { 61: 14, 62: 0, 15: 6, 20: 80 }, maxHp: 400 },
		setup(){
			spawnSame(54, [9]);
			stagePrelude(54, { path: "sis_room", img: "sister_room_day_hot", scale: 50 });
			$gameMap.event(9).steupCEQJ(5);
		}
	},
	"SJ_EX_HOT_EARLY": {
		cat: "daily", gallery: null, badge: "炎热早归", label: "炎热天气早归（玄关汗湿T恤/偷窥/泳装飞扑分歧）", where: "玄关·白天高温回家事件",
		maps: [ 24 ], sjSrc: [ 24, 15 ],
		preset: {
			variables: { 61: 12, 62: 0, 60: 0, 15: 6, 18: 4, 20: 80 },
			switches: { 489: true },
			items: [ [19, 1], [198, 1] ], maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(24, [15]);
			stagePrelude(24, { img: "entrance_S_D_hot", scale: 100 });
			$gameMap.event(15).steupCEQJ(5);
		}
	},
	"SJ_BRUSH1": {
		cat: "daily", gallery: "brushingTeeth", badge: "447A", label: "一起刷牙（清晨并排刷牙逐帧动画）", where: "洗面所·早晨常规刷牙",
		maps: [ 3 ], sjSrc: [ 3, 11 ],
		preset: { variables: { 61: 7, 62: 30, 15: 6, 20: 80 }, maxHp: 400 },
		setup(){
			spawnSame(3, [11]);
			stagePrelude(3, null);
			$gameMap.chahuiMapTemp.brushTeethWithImouto = true;
			$gameMap.event(11).steupCEQJ(2);
		}
	},
	"SJ_BRUSH2": {
		cat: "daily", gallery: "brushingTeeth2", badge: "447B", label: "一起刷牙（镜前近距离互动·梳双马尾与放大镜）", where: "洗面所·同眠次日清晨镜前刷牙",
		maps: [ 3 ], sjSrc: [ 3, 11 ],
		preset: {
			variables: { 61: 7, 62: 30, 15: 7, 18: 5, 20: 85 }, maxHp: 400,
			script(){
				$gameSelfVariables.setValue([1, 2, "healing"], 3);
				$gameTemp._wakeUpWithImouto = true;
			}
		},
		setup(){
			spawnSame(3, [11]);
			stagePrelude(3, null);
			$gameMap.chahuiMapTemp.brushTeethWithImouto = true;
			$gameMap.event(11).steupCEQJ(3);
		}
	},
	"SJ_RUB_CHEEKS": {
		cat: "daily", gallery: "rubCheeks", badge: "448", label: "早晨揉脸（清晨揉捏熟睡妹妹脸颊动画）", where: "妹妹卧室·早晨叫醒互动",
		maps: [ 54 ], sjSrc: [ 54, 4 ],
		preset: {
			variables: { 61: 7, 62: 15, 60: 0, 15: 6, 20: 80 }, maxHp: 400,
			script(){
				$gameSelfVariables.setValue([1, 2, "healing"], 3);
				$gameSelfVariables.setValue([1, 2, "faceRub"], 0);
			}
		},
		setup(){
			spawnSame(54, [2, 3, 4]);
			stagePrelude(54, { img: "sister_room_day_fine", scale: 50 });
			$gameScreen.showPicture(3, "sis_chibi_sleep1_day", 0, 0, 0, 50, 50, 255, 0);
			$gameMap.event(4).steupCEQJ(1);
		}
	},
	"SJ_CARRY_ROOM": {
		cat: "daily", gallery: "carryImoutoBackToRoom", badge: "443", label: "今晚会一直在你身边的……（走廊公主抱回房同睡）", where: "二楼走廊·深夜同眠前置CG",
		maps: [ 25 ], sjSrc: [ 25, 5 ],
		preset: {
			variables: { 61: 22, 62: 30, 15: 7, 18: 5, 20: 85 }, maxHp: 400,
			script(){ $gameSelfVariables.setValue([1, 2, "sleepTogether"], 0); }
		},
		setup(){
			spawnSame(25, [5]);
			stagePrelude(25, null);
			$gameMap.event(5).steupCEQJ(1);
		}
	},
	"SJ_WAKE_TOGETHER": {
		cat: "daily", gallery: "wakeUpWithImouto", badge: "444A", label: "早、早安…（哥哥先醒·叫醒害羞妹妹或偷摸欧派）", where: "哥哥卧室·同床清晨互动",
		maps: [ 21 ], sjSrc: [ 21, 3 ],
		preset: {
			variables: { 61: 7, 62: 10, 15: 7, 18: 5, 20: 90 }, maxHp: 400,
			script(){
				$gameSelfVariables.setValue([1, 2, "healing"], 3);
				$gameSelfVariables.setValue([1, 2, "sleepTogether"], 2);
				$gameSelfVariables.setValue([1, 2, "chitsuNaiRyo"], 18);
			}
		},
		setup(){
			spawnSame(21, [3]);
			stagePrelude(21, { path: "onichann_room", img: "bedroom_S_M_zoomIn" });
			$gameScreen.showPictureFromPath(5, "onichann_room", "[NSFW]bedroom_fallAsleepTogether_morning_stillSleeping", 0, 527, 413, 100, 100, 255, 0);
			$gameScreen.showPictureFromPath(6, "onichann_room", "[NSFW]bedroom_fallAsleepTogether_morning_awake", 0, 527, 413, 100, 100, 0, 0);
			$gameMap.event(3).steupCEQJ(2, { ImoutoWakeUp: true });
		}
	},
	"SJ_WAKE_TOGETHER_B": {
		cat: "daily", gallery: null, badge: "444B", label: "早、早安…（妹妹先醒·被盯睡脸羞耻爆炸差分）", where: "哥哥卧室·同床清晨差分",
		maps: [ 21 ], sjSrc: [ 21, 3 ],
		preset: {
			variables: { 61: 7, 62: 10, 15: 7, 18: 5, 20: 90 }, maxHp: 400,
			script(){
				$gameSelfVariables.setValue([1, 2, "healing"], 3);
				$gameSelfVariables.setValue([1, 2, "sleepTogether"], 2);
			}
		},
		setup(){
			spawnSame(21, [3]);
			stagePrelude(21, { path: "onichann_room", img: "bedroom_S_M_zoomIn" });
			$gameScreen.showPictureFromPath(5, "onichann_room", "[NSFW]bedroom_fallAsleepTogether_morning_stillSleeping", 0, 527, 413, 100, 100, 255, 0);
			$gameMap.event(3).steupCEQJ(3);
		}
	},
	"SJ_TOILET_COMPETE": {
		cat: "daily", gallery: "competeForToilet", badge: "446", label: "抢厕所（走廊腹痛危机·让给妹妹或自己先上）", where: "二楼走廊·坏肚子突发事件",
		maps: [ 25 ], sjSrc: [ 25, 6 ],
		preset: { variables: { 61: 20, 62: 0, 15: 6, 20: 75 }, maxHp: 400 },
		setup(){
			spawnSame(25, [6]);
			stagePrelude(25, null);
			$gameMap.event(6).steupCEQJ(1);
		}
	},
	"SJ_DOZING": {
		cat: "daily", gallery: "ImoutoDozingOff", badge: "461", label: "妹妹打瞌睡（深夜犯困点头打盹与捏脸叫醒动画）", where: "妹妹卧室·深夜打盹互动",
		maps: [ 4 ], sjSrc: [ 4, 15 ],
		preset: {
			variables: { 61: 23, 62: 0, 15: 6, 20: 80 }, maxHp: 400,
			script(){
				equipSisterDefault(156, 152, 153);
				$gameSelfSwitches.setValue([4, 15, "T"], true);
			}
		},
		setup(){
			spawnSame(4, [15]);
			spawnStubEvents(4, 15, [18], "finish");
			stagePrelude(4, { img: "sister_room_night_fine", scale: 100 });
			$gameScreen.showPicture(2, "bunnyDoll", 0, 461, 562, 100, 100, 255, 0);
			$gameScreen.showPicture(5, "sis_chibi_normal0", 0, 0, 0, 100, 100, 255, 0);
			$gameMap.event(15).steupCEQJ(6);
		}
	},
	"SJ_GOBBLING": {
		cat: "daily", gallery: "ImoutoGobblingUp", badge: "459", label: "妹妹狼吞虎咽（大口狂炫肉料理动画）", where: "餐厅·完美肉料理演出",
		maps: [ 11 ], sjSrc: [ 11, 13 ],
		preset: {
			variables: { 61: 18, 62: 30, 15: 6, 20: 85 }, maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(11, [13]);
			stagePrelude(11, { path: "kitchen_event", img: "dk_CW_N_RL" });
			$gameMap.event(13).steupCEQJ(3);
		}
	},
	"SJ_MIO_COOK": {
		cat: "daily", gallery: "ImoutoCooksByHerself", badge: "487", label: "妹妹做饭（亲自下厨发光料理成功版）", where: "餐厅·可选肉/菜/随便做",
		maps: [ 11 ], sjSrc: [ 11, 2 ],
		preset: {
			variables: { 61: 18, 62: 0, 15: 7, 20: 85 },
			switches: { 499: true },
			items: [ [86, 5], [88, 5], [102, 5], [103, 5], [104, 5], [105, 5], [153, 5] ],
			maxHp: 400,
			script(){
				_forceCookingFail = false;
				equipSisterDefault(156, 152, 153);
				$gameSelfVariables.setValue([1, 2, "homeMadeCooking"], 1);
				try { $gameActors.actor(2)?.addParam(6, 999); } catch (e) {}
			}
		},
		setup(){
			spawnSame(11, [2, 13, 14, 15, 16, 21]);
			stagePrelude(11, { path: "kitchen_event", img: "dk_S_E_RL" });
			$gameMap.event(21).steupCEQJ(2);
		}
	},
	"SJ_MIO_COOK_FAIL": {
		cat: "daily", gallery: null, badge: "487炸", label: "妹妹做饭（厨房大爆炸·黑暗料理 TO BE CONTINUED）", where: "餐厅·炸厨房搞笑差分",
		maps: [ 11 ], sjSrc: [ 11, 2 ],
		preset: {
			variables: { 61: 18, 62: 0, 15: 7, 20: 85 },
			switches: { 499: true },
			items: [ [3, 5], [97, 5], [100, 5], [119, 5] ],
			maxHp: 400,
			script(){
				_forceCookingFail = true;
				equipSisterDefault(156, 152, 153);
				$gameSelfVariables.setValue([1, 2, "homeMadeCooking"], 1);
			}
		},
		setup(){
			spawnSame(11, [2, 13, 14, 15, 16, 21]);
			stagePrelude(11, { path: "kitchen_event", img: "dk_S_E_RL" });
			$gameMap.event(21).steupCEQJ(2);
		}
	},
	"SJ_EX_GIANT_ONIGIRI": {
		cat: "daily", gallery: null, badge: "大饭团", label: "妹妹做超大饭团（得意哼气捧出巨型饭团）", where: "餐厅·白米饭专场隐藏事件",
		maps: [ 11 ], sjSrc: [ 11, 3 ],
		preset: {
			variables: { 61: 18, 62: 0, 15: 6, 20: 85 },
			items: [ [103, 5] ], maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(11, [3, 13]);
			stagePrelude(11, null);
			$gameMap.event(3).steupCEQJ(1);
		}
	},
	"SJ_EX_INSTANT_NOODLE": {
		cat: "daily", gallery: null, badge: "吃泡面", label: "晚饭大危机·禁断的泡面吸溜动画", where: "餐厅·食材吃光时的隐藏动画",
		maps: [ 11 ], sjSrc: [ 11, 21 ],
		preset: {
			variables: { 61: 18, 62: 0, 15: 6, 20: 75 }, maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(11, [13, 21]);
			stagePrelude(11, { path: "kitchen_event", img: "dk_S_E_RL" });
			$gameMap.event(21).steupCEQJ(3);
		}
	},
	"SJ_EX_FIRST_COOK": {
		cat: "daily", gallery: null, badge: "初料理", label: "妹妹的第一次料理（深渊初死归来含泪黑暗料理）", where: "餐厅·初死亡回归剧情",
		maps: [ 11 ], sjSrc: [ 11, 22 ],
		preset: {
			variables: { 61: 19, 62: 0, 15: 4, 20: 70 },
			items: [ [103, 2], [104, 2] ], maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(11, [18, 22]);
			stagePrelude(11, null);
			$gameMap.event(22).steupCEQJ(1);
		}
	},
	"SJ_EX_LAPPILLOW": {
		cat: "daily", gallery: null, badge: "膝枕ASMR", label: "妹妹任意券·膝枕与掏耳朵（含哄睡ASMR语音）", where: "妹妹卧室·使用任意券活动",
		maps: [ 4 ], sjSrc: [ 4, 3 ],
		preset: {
			variables: { 61: 20, 62: 0, 15: 7, 18: 4, 20: 85 },
			items: [ [199, 1] ], maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(4, [3]);
			spawnStubEvents(4, 3, [18], "finish");
			stagePrelude(4, { img: "sister_room_night_fine", scale: 100 });
			$gameMap.event(3).steupCEQJ(3);
		}
	},
	"SJ_EX_STAMP30": {
		cat: "daily", gallery: null, badge: "30日表彰", label: "30日无伤约定达成（妹妹盖章表彰颁发任意券）", where: "玄关·满30枚印章专属奖励演出",
		maps: [ 24 ], sjSrc: [ 24, 13 ],
		preset: {
			variables: { 61: 17, 62: 30, 15: 7, 20: 85 }, maxHp: 400,
			script(){
				equipSisterDefault(156, 152, 153);
				$gameSelfVariables.setValue([24, 13, "days"], 29);
			}
		},
		setup(){
			spawnSame(24, [13]);
			stagePrelude(24, { img: "entrance_S_E_DO_RL", scale: 100 });
			appendFinishToPage(13, 1);
			$gameMap.event(13).steupCEQJ(1);
		}
	},
	"SJ_EX_TSHIRT": {
		cat: "daily", gallery: null, badge: "特典T恤", label: "特典T恤礼物（玄关现场脱睡衣换宽大T恤）", where: "玄关·赠送T恤换装演出",
		maps: [ 24 ], sjSrc: [ 24, 14 ],
		preset: {
			variables: { 61: 17, 62: 30, 60: 0, 15: 6, 20: 85 },
			armors: [ [150, 1] ], maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(24, [14]);
			stagePrelude(24, { img: "entrance_S_E_DO_RL", scale: 100 });
			$gameMap.event(14).steupCEQJ(1);
		}
	},
	"SJ_EX_GIFT_DOUJIN": {
		cat: "daily", gallery: null, badge: "送小黄本", label: "送妹妹同人小黄本（偷看完次日脸红心跳反应）", where: "妹妹卧室·送礼特殊语音剧情",
		maps: [ 4 ], sjSrc: [ 4, 6 ],
		preset: {
			variables: { 61: 20, 62: 0, 15: 6, 18: 4, 20: 80 },
			items: [ [190, 1] ], maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(4, [6]);
			spawnStubEvents(4, 6, [18], "finish");
			stagePrelude(4, { img: "sister_room_night_fine", scale: 100 });
			showSisterTachie(1000, 150, "mio_tachie_kao_smile");
			$gameMap.event(6).steupCEQJ(2, { doujinshi: true, alreadyViewed: true });
		}
	},
	"SJ_EX_JOYSTATION": {
		cat: "daily", gallery: null, badge: "初获主机", label: "第一次获得游戏主机 JoyStation V", where: "妹妹卧室·解锁独玩手柄动画",
		maps: [ 4 ], sjSrc: [ 4, 34 ],
		preset: {
			variables: { 61: 20, 62: 0, 15: 6, 20: 80 }, maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(4, [34]);
			stagePrelude(4, null);
			$gameMap.event(34).steupCEQJ(1);
		}
	},
	"SJ_EX_NIGHT_GAMING": {
		cat: "daily", gallery: null, badge: "熬夜抓包", label: "深夜发现妹妹偷打游戏紧急关机装睡", where: "妹妹卧室·戳脸装睡互动",
		maps: [ 4 ], sjSrc: [ 4, 34 ],
		preset: {
			variables: { 61: 1, 62: 0, 15: 6, 20: 80 }, maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(4, [34]);
			stagePrelude(4, null);
			$gameMap.event(34).steupCEQJ(2);
		}
	},
	"SJ_EX_GAME_LOSE": {
		cat: "daily", gallery: null, badge: "打输生闷气", label: "妹妹打游戏输了生闷气与安抚拉钩约定", where: "妹妹卧室·喂草莓牛奶安抚",
		maps: [ 4 ], sjSrc: [ 4, 41 ],
		preset: {
			variables: { 61: 21, 62: 0, 15: 6, 18: 4, 20: 15 },
			items: [ [25, 2] ], maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(4, [41]);
			spawnStubEvents(4, 41, [1], "finish");
			stagePrelude(4, null);
			$gameMap.event(41).steupCEQJ(1);
		}
	},
	"SJ_EX_TV_SHOWS": {
		cat: "daily", gallery: null, badge: "兔兔新闻", label: "一起看电视（兔兔新闻 USAUSA 珍贵录像）", where: "客厅·白天电视节目演出",
		maps: [ 54 ], sjSrc: [ 54, 10 ],
		preset: { variables: { 61: 15, 62: 0, 15: 6, 20: 80 }, maxHp: 400 },
		setup(){
			spawnSame(54, [10]);
			stagePrelude(54, { path: "living_room", img: "living_S_E_BC_RL", scale: 50 });
			$gameScreen.showPictureFromPath(5, "living_room", "livingRoom_Imouto_sittingTogether6", 0, 950, 340, 50, 50, 255, 0);
			// 跳过第1页第0行的 RecallStage->恐怖片 分支，直接播放兔兔新闻
			const copy = cloneStageEventPages(10);
			if (copy && copy.pages[0]) {
				copy.pages[0].list[0] = { code: 111, indent: 0, parameters: [12, "false"] };
				appendFinishToPage(10, 1);
			}
			$gameMap.event(10).steupCEQJ(1, { BunnyNews: 2 });
		}
	},

	// ==================== 主线 · 梦境 · 圣堂 · 特殊剧情 ====================
	"SJ_480": {
		cat: "story", gallery: "480", badge: "480", label: "祈祷的力量（堕落圣堂修女澪·洗面奶埋胸与脱衣忏悔）", where: "堕落圣堂·含二周目脱下修女服隐藏选项",
		maps: [ 1, 53 ], sjSrc: [ 1, 6 ],
		preset: {
			variables: { 61: 20, 62: 0, 25: 50 }, maxHp: 400,
			script(){
				$gameSelfVariables.setValue([1, 6, "ConfessionCount"], 2);
			}
		},
		setup(){
			_savedFontFace = window.DrillUp ? DrillUp.g_DFF_fontFace : null;
			stagePrelude(53, null);
			$gameMap.spawnEventQJ(1, 6, 2, 1, false, {}, 6);
			const ev = $gameMap.event(6);
			if (ev) {
				ev._sourceMapId = 53;
				const copy = cloneStageEventPages(6);
				if (copy) {
					// 将原 53 号大地图硬编码坐标(20, 11.2 / 10.9 / 12.5)适配到 5x5 回想舞台(2, 2)
					for (const pg of copy.pages) {
						for (const c of pg.list) {
							if ((c.code === 355 || c.code === 655) && typeof c.parameters[0] === "string") {
								c.parameters[0] = c.parameters[0]
									.replace(/\$gamePlayer\.moveToTarget\(\s*20\s*,\s*[\d.]+\s*\)/g, "$gamePlayer.locate(2, 2)")
									.replace(/\$gamePlayer\.locate\(\s*20\s*,\s*[\d.]+\s*\)/g, "$gamePlayer.locate(2, 2)");
							}
						}
					}
					appendFinishToPage(6, 3);
					appendFinishToPage(6, 4);
				}
			}
			$gamePlayer.locate(2, 2);
			$gamePlayer.setDirection(8);
			// 先应用修女待机与背景BGM，再启动忏悔交互页
			try { AudioManager.playBgm({ name: "病的な夢想（「主よ、人の望みの喜びよ」）", volume: 85, pitch: 100, pan: 0 }); } catch (e) {}
			$gameMap.event(6).steupCEQJ(2);
		}
	},
	"SJ_UPCLOSE": {
		cat: "story", gallery: "ImoutoUpClose", badge: "458", label: "妹妹？（序章初醒近距离睁眼·可选揉胸或温柔对话）", where: "妹妹卧室·开篇初醒演出",
		maps: [ 4 ], sjSrc: [ 4, 20 ],
		preset: {
			variables: { 61: 20, 62: 0, 15: 3, 20: 70 },
			switches: { 332: true }, maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(4, [20]);
			spawnStubEvents(4, 20, [1], "noop");
			spawnStubEvents(4, 20, [17], "finish");
			stagePrelude(4, null);
			$gameMap.event(20).steupCEQJ(1);
		}
	},
	"SJ_ELIXIR": {
		cat: "story", gallery: "drinkElixirRubrum", badge: "463", label: "治疗？（给妹妹服下红髓液动画）", where: "妹妹卧室·主线治疗阶段演出",
		maps: [ 4 ], sjSrc: [ 4, 44 ],
		preset: {
			variables: { 61: 21, 62: 0, 15: 6, 20: 80 },
			items: [ [197, 2] ], maxHp: 400,
			script(){
				equipSisterDefault(156, 152, 153);
				$gameSelfVariables.setValue([1, 2, "healing"], 0);
			}
		},
		setup(){
			spawnSame(4, [44]);
			spawnStubEvents(4, 44, [1, 18], "finish");
			stagePrelude(4, { img: "sister_room_night_fine", scale: 100 });
			showSisterTachie(1000, 150, "mio_tachie_kao_mu2");
			$gameMap.event(44).steupCEQJ(2);
		}
	},
	"SJ_LECTURE": {
		cat: "story", gallery: "ImoutoLecture", badge: "460", label: "对哥哥说教（深夜晚归被妹妹训话动画）", where: "妹妹卧室·超时归家演出",
		maps: [ 4 ], sjSrc: [ 4, 9 ],
		preset: {
			variables: { 61: 23, 62: 30, 15: 5, 20: 60 }, maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(4, [9]);
			spawnStubEvents(4, 9, [1], "finish");
			stagePrelude(4, null);
			$gameMap.event(9).steupCEQJ(1);
		}
	},
	"SJ_WAKE_ONII": {
		cat: "story", gallery: "wakeUpOniichan", badge: "450", label: "叫哥哥起床（跨坐身上叫醒+不和谐音初现CG）", where: "哥哥卧室·重伤次日清晨（已屏蔽自动存档）",
		maps: [ 21 ], sjSrc: [ 21, 7 ],
		preset: {
			variables: { 61: 8, 62: 0, 15: 6, 20: 80 }, maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(21, [7]);
			stagePrelude(21, null);
			$gameMap.event(7).steupCEQJ(1);
		}
	},
	"SJ_WAKE_ONII_4TH": {
		cat: "story", gallery: null, badge: "450终", label: "叫哥哥起床（第四次治疗后·看海约定次日专属配音版）", where: "哥哥卧室·治愈主线终章清晨",
		maps: [ 21 ], sjSrc: [ 21, 7 ],
		preset: {
			variables: { 61: 8, 62: 0, 15: 7, 20: 90 }, maxHp: 400,
			script(){
				equipSisterDefault(156, 152, 153);
				$gameSelfVariables.setValue([1, 2, "healing"], 4);
			}
		},
		setup(){
			spawnSame(21, [7]);
			stagePrelude(21, null);
			$gameMap.event(7).steupCEQJ(1, { FourthTreatmentDream: true });
		}
	},
	"SJ_TREAT0": {
		cat: "story", gallery: "ImoutoTreatsOniichan", badge: "472", label: "清晨的看护（护士服妹妹趴在床边睡着CG）", where: "哥哥卧室·白衣天使次日清晨",
		maps: [ 21 ], sjSrc: [ 21, 8 ],
		preset: {
			variables: { 61: 8, 62: 0, 15: 6, 20: 80 }, maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(21, [8]);
			stagePrelude(21, null);
			$gameMap.event(8).steupCEQJ(1);
		}
	},
	"SJ_PROMISE_SEA": {
		cat: "story", gallery: "PromiseToSeeTheSea", badge: "475", label: "约定去看海（第四次治疗完成·治愈主线核心CG）", where: "梦境·看海的约定",
		maps: [ 36 ], sjSrc: [ 36, 6 ],
		preset: { variables: { 61: 6, 62: 30, 15: 7, 20: 95 }, maxHp: 400 },
		setup(){
			spawnSame(36, [6]);
			stagePrelude(36, null);
			$gameMap.event(6).steupCEQJ(1);
		}
	},
	"SJ_NIGHTMARE1": {
		cat: "story", gallery: "oniiChanNightmare1", badge: "455", label: "哥哥的噩梦 1（深夜呆毛怪突袭）", where: "妹妹卧室·理智低下噩梦动画",
		maps: [ 4 ], sjSrc: [ 4, 7 ],
		preset: { variables: { 61: 2, 62: 0 }, maxHp: 400 },
		setup(){
			spawnSame(4, [7]);
			stagePrelude(4, null);
			$gameMap.event(7).steupCEQJ(4);
		}
	},
	"SJ_NIGHTMARE2": {
		cat: "story", gallery: "oniiChanNightmare2", badge: "456", label: "哥哥的噩梦 2（走廊厕所门缝惊魂）", where: "厕所·偷窥罪恶感噩梦CG",
		maps: [ 20 ], sjSrc: [ 20, 4 ],
		preset: { variables: { 61: 2, 62: 0 }, maxHp: 400 },
		setup(){
			spawnSame(20, [4]);
			stagePrelude(20, null);
			$gameMap.event(4).steupCEQJ(1);
		}
	},
	"SJ_NIGHTMARE3": {
		cat: "story", gallery: "oniiChanNightmare3", badge: "457", label: "哥哥的噩梦 3（病娇黑化妹妹跨坐掐脖动画）", where: "哥哥卧室·高罪恶感噩梦动画",
		maps: [ 21 ], sjSrc: [ 21, 6 ],
		preset: { variables: { 61: 6, 62: 0 }, maxHp: 400 },
		setup(){
			spawnSame(21, [6]);
			spawnStubEvents(21, 6, [1], "finish");
			stagePrelude(21, null);
			$gameMap.event(6).steupCEQJ(1);
		}
	},
	"SJ_COMFORT": {
		cat: "story", gallery: "ImoutoComfort", badge: "476", label: "妹妹的慰藉（全屏双差分CG鉴赏演出）", where: "隐藏条目·含常规版与NSFW版双差分",
		maps: [ 4 ], sjSrc: [ 4, 9 ],
		preset: { variables: { 61: 21, 62: 0 }, maxHp: 400 },
		setup(){
			startCgShowcase([
				{ pic: "onichann_room/ImoutoComfort", lines: SJ.ui().cgComfort1 },
				{ pic: "onichann_room/[NSFW]ImoutoComfort", lines: SJ.ui().cgComfort2 }
			], "セレスタの森");
		}
	},
	"SJ_SOLILOQUY": {
		cat: "story", gallery: "Soliloquy", badge: "481", label: "独语（幼年记忆追逐梦境 + 独语CG演出）", where: "梦境·主线回忆与独语CG",
		maps: [ 36 ], sjSrc: [ 36, 5 ],
		preset: { variables: { 61: 6, 62: 0 }, maxHp: 400 },
		setup(){
			spawnSame(36, [5]);
			stagePrelude(36, null);
			// 在梦境2结尾串联展示 Soliloquy 独语立绘CG后再结束回想
			const copy = cloneStageEventPages(5);
			if (copy && copy.pages[0]) {
				const list = copy.pages[0].list;
				let idx = list.findIndex(c => c.code === 201);
				if (idx < 0) idx = list.length - 1;
				list.splice(idx, 1,
					{ code: 355, indent: 0, parameters: ["$gameScreen.showPicture(20, 'characters/Soliloquy', 0, 0, 0, 100, 100, 255, 0);"] },
					{ code: 222, indent: 0, parameters: [] },
					{ code: 230, indent: 0, parameters: [30] },
					{ code: 101, indent: 0, parameters: ["", 0, 0, 2, ""] },
					{ code: 401, indent: 0, parameters: [SJ.ui().cgSoliloquy] },
					{ code: 355, indent: 0, parameters: ["if(window.RecallStage&&RecallStage.isActive()&&!RecallStage._finishing)RecallStage.finish(this);"] }
				);
			}
			$gameMap.event(5).steupCEQJ(1);
		}
	},
	"SJ_EX_PROLOGUE": {
		cat: "story", gallery: null, badge: "序章回忆", label: "序章黑白回忆（父亲最后的嘱托）", where: "开场黑白胶片演出",
		maps: [ 2 ], sjSrc: [ 2, 2 ],
		preset: { variables: { 61: 20, 62: 0 }, switches: { 332: true, 336: true }, maxHp: 400 },
		setup(){
			spawnSame(2, [2]);
			stagePrelude(2, null);
			$gameMap.event(2).steupCEQJ(1);
		}
	},
	"SJ_EX_DREAM1": {
		cat: "story", gallery: null, badge: "梦境I", label: "哥哥的梦境 I（魔术师房间的低语）", where: "深渊归来梦境1",
		maps: [ 36 ], sjSrc: [ 36, 4 ],
		preset: { variables: { 61: 6, 62: 0 }, maxHp: 400 },
		setup(){
			spawnSame(36, [4]);
			stagePrelude(36, null);
			$gameMap.event(4).steupCEQJ(1);
		}
	},
	"SJ_EX_GACHA_BAD": {
		cat: "story", gallery: null, badge: "扭蛋破产", label: "扭蛋是坏文明！（破产解锁金心与存钱罐训话）", where: "玄关·扭蛋花光积蓄隐藏剧情",
		maps: [ 24 ], sjSrc: [ 24, 4 ],
		preset: {
			variables: { 61: 17, 62: 30, 15: 6, 20: 75 },
			gold: 50000, maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(24, [4]);
			stagePrelude(24, { img: "entrance_S_E_DO_RL", scale: 100 });
			$gameMap.event(4).steupCEQJ(1);
		}
	},
	"SJ_EX_ROACH_CORRIDOR": {
		cat: "story", gallery: null, badge: "除虫道谢", label: "除蟑螂后续·走廊害羞道谢", where: "二楼走廊·除虫后走廊对话",
		maps: [ 25 ], sjSrc: [ 25, 3 ],
		preset: {
			variables: { 61: 21, 62: 30, 84: 3, 15: 7, 20: 85 }, maxHp: 400,
			script(){ equipSisterDefault(156, 152, 153); }
		},
		setup(){
			spawnSame(25, [3]);
			stagePrelude(25, null);
			$gameMap.event(3).steupCEQJ(1);
		}
	}
};

// 画廊条目与官方回想同属同一事件流程的入口映射
SJ.aliases = {
	"465": { to: "433", cat: "h_main", label: "客厅偷偷自慰", hint: "与「433 教育偷偷学坏的妹妹」同源：前半段即为偷偷自慰，可选继续偷看/离开/教育" },
	"467": { to: "436", cat: "h_main", label: "妹妹被射一脸", hint: "与「436 对妹妹使用肉棒吧！」同属一段连续演出（后半段即为射精颜射剧情）" },
};
SJ.isCustomKey = function(key){ return !!SJ.custom[String(key)]; };

function registerExperimental(){
	const RS = window.RecallStage;
	if (!RS || !RS.stageSetupMap) return;
	for (const [key, def] of Object.entries(SJ.custom)) {
		const rawSetup = def.setup;
		const safeEntry = Object.assign({ sjExperimental: true }, def, {
			setup(record){
				try {
					if (Array.isArray(def.sjSrc)) {
						const [mId, eId] = def.sjSrc;
						const mData = window.$dataSpawnMapList && $dataSpawnMapList[mId];
						if (!mData || !Array.isArray(mData.events) || !mData.events[eId]) {
							SJ.toast(SJ.ui().toastMissingEv(mId, eId));
							if (RS.isActive() && !RS._finishing) RS.finish(null);
							return;
						}
					}
					return rawSetup.call(this, record);
				} catch (err) {
					console.error("[SceneJump] setup fallback:", key, err);
					SJ.toast(SJ.ui().toastSetupErr);
					if (RS.isActive() && !RS._finishing) RS.finish(null);
				}
			}
		});
		RS.stageSetupMap[key] = safeEntry;
	}
	hookGallery();
}

//------------------------------------------------------------------------------
// 画廊全版本自适应开放 & 全部卡片右上角“回想”按钮无缝接入（兼容 1.5.0 / 1.5.1 / 1.5.2+）
//------------------------------------------------------------------------------
const HIDDEN_GALLERY_KEYS = [
	"ImoutoTreatsOniichan1",
	"ImoutoTreatsOniichan2",
	"ImoutoTreatsOniichan3",
	"ImoutoComfort",
	"NightRaid",
	"Soliloquy"
];

let _galleryHooked = false;
function hookGallery(){
	if (!window.DrillUp || !DrillUp.g_SGaA_entries) return;
	const E = DrillUp.g_SGaA_entries;

	// 1) 解除所有已登记占位条目的隐藏屏蔽（兼容 1.5.0/1.5.1 的 ImoutoTreatsOniichan1 及后续版本新增占位）
	if (Array.isArray(DrillUp.g_SGaA_currentlyUnavailableList)) {
		for (let i = DrillUp.g_SGaA_currentlyUnavailableList.length - 1; i >= 0; i--) {
			const hk = DrillUp.g_SGaA_currentlyUnavailableList[i];
			if (HIDDEN_GALLERY_KEYS.includes(hk) || E[hk]) {
				DrillUp.g_SGaA_currentlyUnavailableList.splice(i, 1);
			}
		}
	}
	if (E.NightRaid && E.NightRaid.pic === "placeholder") {
		E.NightRaid.pic = "[NSFW]NightRaid";
	}

	// 2) 为全部自定义场景与同源别名绑定画廊回想函数
	for (const [key, def] of Object.entries(SJ.custom)) {
		if (def.gallery && E[def.gallery] && !E[def.gallery].recall) {
			E[def.gallery].recall = () => window.RecallStage.start(key);
		}
	}
	for (const [gkey, a] of Object.entries(SJ.aliases)) {
		if (E[gkey] && !E[gkey].recall) {
			E[gkey].recall = () => window.RecallStage.start(a.to);
		}
	}

	if (!_galleryHooked) {
		_galleryHooked = true;
		try { window.ShiroinGallery && ShiroinGallery.rebuild && ShiroinGallery.rebuild(); } catch (e) {}
	}

	// 3) 原生画廊在 viewer 模式下只为 video 词条显示右上角回想按钮；这里补齐带 recall 的静态 CG 词条
	const SceneCls = window.Scene_Drill_SGaA;
	if (SceneCls && SceneCls.prototype && !SceneCls.prototype._sjStaticRecallPatched) {
		SceneCls.prototype._sjStaticRecallPatched = true;
		const SAFE_GALLERY_KEYS = new Set([
			"ImoutoUpClose", "rubCheeks", "brushingTeeth", "brushingTeeth2",
			"ImoutoDozingOff", "ImoutoGobblingUp", "ImoutoCooksByHerself",
			"PromiseToSeeTheSea", "ImoutoLecture", "competeForToilet",
			"carryImoutoBackToRoom", "drinkElixirRubrum", "drinkCola",
			"200", "201", "202", "203", "204", "206", "207", "208"
		]);
		const _origSceneUpdate = SceneCls.prototype.update;
		SceneCls.prototype.update = function(){
			_origSceneUpdate.apply(this, arguments);
			if (!SJ.streamSafe && !this._sjHadStreamBlur) return;
			this._sjHadStreamBlur = !!SJ.streamSafe;
			const walk = (node, depth) => {
				if (!node || !node.children || depth > 5) return;
				for (const ch of node.children) {
					if (ch && ch._data && ch._art) {
						const entry = ch._data.entry;
						const catKey = ch._data.key;
						const isSafe = entry
							? SAFE_GALLERY_KEYS.has(String(entry.key))
							: (catKey === "placeholder" || catKey === "Polaroid");
						if (SJ.streamSafe && !isSafe) {
							if (!ch._sjBlurFilter && window.PIXI && PIXI.filters && PIXI.filters.BlurFilter) {
								ch._sjBlurFilter = new PIXI.filters.BlurFilter(28, 6);
								ch._sjTextBlur = new PIXI.filters.BlurFilter(12, 4);
							}
							if (ch._sjBlurFilter && (!ch._art.filters || !ch._art.filters.includes(ch._sjBlurFilter))) {
								ch._art.filters = [ch._sjBlurFilter];
							}
							if (ch.children[1] && ch._sjTextBlur) {
								ch.children[1].filters = [ch._sjTextBlur];
							}
						} else if (ch._sjBlurFilter) {
							ch._art.filters = null;
							if (ch.children[1]) ch.children[1].filters = null;
						}
					}
					walk(ch, depth + 1);
				}
			};
			walk(this, 0);
		};
		const _origUpdateBtn = SceneCls.prototype.drill_updateListRecallButton;
		SceneCls.prototype.drill_updateListRecallButton = function(){
			if (this._mode === "viewer" && !this._viewerVideo) {
				const button = this._sprite_listRecallButton;
				const entry = this._viewerEntry;
				const model = window.ShiroinGallery && ShiroinGallery.model;
				const hasRecall = entry && DrillUp.drill_SGaA_getRecallScriptByData && DrillUp.drill_SGaA_getRecallScriptByData(entry);
				if (button && entry && model && !model.locked(entry) && hasRecall && button.bitmap && button.bitmap.isReady()) {
					button.visible = true;
					const w = button.bitmap.width, h = button.bitmap.height;
					const x = DrillUp.g_SGaA_recallBtn_x ?? 1760;
					const y = DrillUp.g_SGaA_recallBtn_y ?? 50;
					button.position.set(x + w / 2, y + h / 2);
					const pt = this.point();
					const hover = pt.x >= button.x - w / 2 && pt.x <= button.x + w / 2 && pt.y >= button.y - h / 2 && pt.y <= button.y + h / 2;
					this._drill_SGaA_listRecallHover = hover;
					button.scale.set(button.scale.x + ((hover ? 1.12 : 1) - button.scale.x) * 0.4);
					button.opacity = hover ? 255 : (DrillUp.g_SGaA_recallBtn_normalOpacity ?? 150);
					if (hover && (TouchInput.isTriggered() || Input.isTriggered("ok")) && !this._confirmPending && !this._ignoreViewerPress) {
						SoundManager.playOk();
						this._ignoreViewerPress = true;
						this.drill_SGaA_tryStartRecall(entry);
					}
					return;
				}
			}
			return _origUpdateBtn.apply(this, arguments);
		};
	}
}

//------------------------------------------------------------------------------
// 自制回想安全拦截（防自动存档覆写、收尾拦截、滤镜与全局状态清理）
//------------------------------------------------------------------------------
// 严防事件内部（如 Map21/E7 叫哥哥起床）在回想沙盒中调用 autosave 覆写玩家 0 号自动存档
if (typeof Game_Map !== "undefined" && Game_Map.prototype.autosave) {
	const _origMapAutosave = Game_Map.prototype.autosave;
	Game_Map.prototype.autosave = function(){
		if (window.RecallStage && RecallStage.isActive()) return;
		return _origMapAutosave.apply(this, arguments);
	};
}
if (typeof Scene_Map !== "undefined") {
	if (Scene_Map.prototype.requestAutosave) {
		const _origReqAutosave = Scene_Map.prototype.requestAutosave;
		Scene_Map.prototype.requestAutosave = function(){
			if (window.RecallStage && RecallStage.isActive()) return;
			return _origReqAutosave.apply(this, arguments);
		};
	}
	const _origUpdateSaveWin = Scene_Map.prototype.updateSaveWindow;
	Scene_Map.prototype.updateSaveWindow = function(){
		if (window.RecallStage && RecallStage.isActive()) return;
		if (typeof _origUpdateSaveWin === "function") return _origUpdateSaveWin.apply(this, arguments);
	};
}

// 场所移动 -> 自动结束自制回想
const _cmd201 = Game_Interpreter.prototype.command201;
Game_Interpreter.prototype.command201 = function(params){
	const RS = window.RecallStage;
	if (RS && RS.isActive() && SJ.isCustomKey(RS._activeKey)) {
		if (!RS._finishing) RS.finish(this);
		return true;
	}
	return _cmd201.call(this, params);
};

// 公共事件 9（一天经过+变化，如夜袭选“睡觉”、熬夜抓包结束） -> 自动结束自制回想
const _cmd117 = Game_Interpreter.prototype.command117;
Game_Interpreter.prototype.command117 = function(params){
	const RS = window.RecallStage;
	if (RS && RS.isActive() && SJ.isCustomKey(RS._activeKey) && params && params[0] === 9) {
		if (!RS._finishing) RS.finish(this);
		return true;
	}
	return _cmd117.call(this, params);
};

// 序章初醒(SJ_UPCLOSE)部分分支通过开启事件17独立开关A收尾 -> 自动结束回想
const _setSelfSw = Game_SelfSwitches.prototype.setValue;
Game_SelfSwitches.prototype.setValue = function(key, value){
	_setSelfSw.apply(this, arguments);
	const RS = window.RecallStage;
	if (RS && RS.isActive() && RS._activeKey === "SJ_UPCLOSE" && value === true && Array.isArray(key) && Number(key[1]) === 17 && key[2] === "A") {
		if (!RS._finishing) RS.finish(null);
	}
};

// 妹妹下厨炸厨房差分钩子（仅在回想沙盒 SJ_MIO_COOK_FAIL 激活时生效）
const _origCheckCraft = Game_Map.prototype.checkCraftingFormula;
if (typeof _origCheckCraft === "function") {
	Game_Map.prototype.checkCraftingFormula = function(){
		const res = _origCheckCraft.apply(this, arguments);
		const RS = window.RecallStage;
		if (_forceCookingFail && RS && RS.isActive() && RS._activeKey === "SJ_MIO_COOK_FAIL" && res && typeof res === "object") {
			res.type = "failing";
		}
		return res;
	};
}

function cleanupStageState(){
	_forceCookingFail = false;
	try { AudioManager.setUnderwaterVoiceEffect && AudioManager.setUnderwaterVoiceEffect(false); } catch (e) {}
	try { AudioManager.stopVoice && AudioManager.stopVoice(null, null); } catch (e) {}
	for (let ch = 0; ch <= 7; ch++) {
		try { AudioManager.stopVoice && AudioManager.stopVoice(null, ch); } catch (e) {}
	}
	if (_savedFontFace !== null && window.DrillUp) {
		DrillUp.g_DFF_fontFace = _savedFontFace;
		_savedFontFace = null;
	}
	if (window.ctb) {
		try { window.ctb.useTurnPlayer = true; } catch (e) {}
	}
	if (window.$gameTemp) {
		$gameTemp._disableFastForward = false;
		$gameTemp._wakeUpWithImouto = null;
		$gameTemp._isImoutoJigo = null;
		$gameTemp._wokenUpByImouto = null;
		$gameTemp._catchUpWithOniiChan = null;
		$gameTemp._triggerImoutoTreatsOniichanEvent = null;
		$gameTemp._nightRaidPoseChanging = false;
		$gameTemp._nightRaidExitState = null;
		if (Array.isArray($gameTemp._drill_PDr_pictureTank)) $gameTemp._drill_PDr_pictureTank.length = 0;
		$gameTemp._drill_PDr_needRestatistics_data = true;
	}
	try { window.$gameMap && $gameMap.clearAllFilters && $gameMap.clearAllFilters(); } catch (e) {}
	setTimeout(() => {
		if (!window.RecallStage || !RecallStage.isActive()) {
			try { AudioManager.stopVoice && AudioManager.stopVoice(null, null); } catch (e) {}
		}
	}, 1000);
}

// 防止回想舞台还原后 $gameTemp._drill_PDr_pictureTank 残留跨世界图片导致拖拽控制器空指针崩溃
if (typeof Game_Picture !== "undefined" && Game_Picture.prototype.drill_PDr_canDrag && !Game_Picture.prototype._sjPdrSafe) {
	Game_Picture.prototype._sjPdrSafe = true;
	const _ensureDragCtrl = function(pic){
		if (pic._drill_PDr_switchData === undefined) return false;
		const ctrl = pic.drill_PDr_getDragController && pic.drill_PDr_getDragController();
		if (!ctrl) {
			pic._drill_PDr_switchData = undefined;
			if (window.$gameTemp) $gameTemp._drill_PDr_needRestatistics_data = true;
			return false;
		}
		return true;
	};
	const _origCanDrag = Game_Picture.prototype.drill_PDr_canDrag;
	Game_Picture.prototype.drill_PDr_canDrag = function(){
		if (!_ensureDragCtrl(this)) return false;
		return _origCanDrag.apply(this, arguments);
	};
	if (Game_Picture.prototype.drill_PDr_isDraging) {
		const _origIsDrag = Game_Picture.prototype.drill_PDr_isDraging;
		Game_Picture.prototype.drill_PDr_isDraging = function(){
			if (!_ensureDragCtrl(this)) return false;
			return _origIsDrag.apply(this, arguments);
		};
	}
	if (Game_Picture.prototype.drill_PDr_getDraggingXOffset_Private) {
		const _origXOff = Game_Picture.prototype.drill_PDr_getDraggingXOffset_Private;
		Game_Picture.prototype.drill_PDr_getDraggingXOffset_Private = function(){
			if (!_ensureDragCtrl(this)) return 0;
			return _origXOff.apply(this, arguments);
		};
	}
	if (Game_Picture.prototype.drill_PDr_getDraggingYOffset_Private) {
		const _origYOff = Game_Picture.prototype.drill_PDr_getDraggingYOffset_Private;
		Game_Picture.prototype.drill_PDr_getDraggingYOffset_Private = function(){
			if (!_ensureDragCtrl(this)) return 0;
			return _origYOff.apply(this, arguments);
		};
	}
}

if (window.RecallStage && !RecallStage._sjRestorePatched) {
	RecallStage._sjRestorePatched = true;
	const _origRestore = RecallStage._restoreNow;
	RecallStage._restoreNow = function(){
		cleanupStageState();
		return _origRestore.apply(this, arguments);
	};
}

//------------------------------------------------------------------------------
// 场景列表与名称解析
//------------------------------------------------------------------------------
const OFFICIAL_META = {
	"430": "浴室·浴室镜前羞耻后背位",
	"431": "浴室·帮哥哥洗肉棒口交",
	"432": "浴室·涂满沐浴露素股",
	"433": "客厅·发现自慰与趴桌教育",
	"434": "客厅·看恐怖录像带被吓哭骑乘位",
	"435": "洗面所·门缝偷看妹妹洗澡",
	"436": "洗面所·懵懂妹妹侧视角手交",
	"437": "洗面所·妹妹帮忙手交自慰",
	"438": "浴室·新婚三问先洗澡站立背后位",
	"439": "餐厅·新婚三问先吃妹妹餐桌本番",
	"440": "厕所·除蟑螂约定口交",
	"441": "厕所·发情妹妹主动口交",
	"466": "浴室·帮妹妹洗澡仰头看自慰口内射精"
};

const _mapCache = {};
function loadMapJson(mapId){
	if (_mapCache[mapId]) return _mapCache[mapId];
	if (window.$dataSpawnMapList && $dataSpawnMapList[mapId]) return (_mapCache[mapId] = Promise.resolve($dataSpawnMapList[mapId]));
	const name = "data/Map" + String(mapId).padStart(3, "0") + ".json";
	return (_mapCache[mapId] = fetch(name).then(r => r.json()).catch(() => null));
}
function sourceOf(entry){
	if (entry && entry.sjSrc) return entry.sjSrc;
	const src = String(typeof entry === "function" ? entry : (entry && entry.setup) || "");
	const m = /spawnEventQJ\(\s*(\d+)\s*,\s*(\d+)/.exec(src);
	if (m) return [ Number(m[1]), Number(m[2]) ];
	if (entry && Array.isArray(entry.maps) && entry.maps.length) return [ Number(entry.maps[0]), 0 ];
	return null;
}

SJ.list = function(){
	registerExperimental();
	const RS = window.RecallStage;
	return RS ? Object.keys(RS.stageSetupMap) : [];
};

SJ.describe = async function(){
	registerExperimental();
	const RS = window.RecallStage;
	const lang = SJ.getLang();
	const ui = SJ.ui();
	const gl = window.ConfigManager ? Number(ConfigManager.language) : 0;
	const isOtherOfficialLocale = (_langPref === "auto") && ![0, 1, 2].includes(gl);
	const out = [];
	for (const key of SJ.list()) {
		const entry = RS.stageSetupMap[key];
		const def = SJ.custom[key];
		if (def) {
			const loc = SCENE_I18N[lang] && SCENE_I18N[lang][key];
			let badge = loc ? loc[0] : (def.badge || key);
			let evName = loc ? loc[1] : def.label;
			let mapName = loc ? loc[2] : def.where;
			// If user is on Traditional Chinese (12) or another official locale (KR/RU/ES/FR/VN/PT/etc.),
			// prepend the official in-game localized gallery card title when available!
			if (isOtherOfficialLocale && def.gallery && /^\d+$/.test(String(def.gallery))) {
				const offTitle = getOfficialItemTitle(def.gallery);
				if (offTitle && !evName.startsWith(offTitle)) {
					evName = (gl === 12) ? `${offTitle} · ${evName}` : `${offTitle} (${evName})`;
				}
			}
			const jaT = SCENE_I18N.ja[key] || [];
			const enT = SCENE_I18N.en[key] || [];
			const searchAll = `${key} ${def.badge} ${def.label} ${def.where} ${jaT.join(" ")} ${enT.join(" ")}`;
			out.push({
				key,
				badge,
				rawBadge: def.badge || key,
				cat: def.cat || "daily",
				evName,
				rawName: def.label,
				mapName,
				searchAll,
				experimental: true
			});
			continue;
		}
		const src = sourceOf(entry);
		const metaDict = OFFICIAL_META_I18N[lang] || OFFICIAL_META_I18N.zh;
		let mapName = metaDict[key] || OFFICIAL_META[key] || "";
		let evName = getOfficialItemTitle(key);
		if (!evName && src) {
			const map = await loadMapJson(src[0]);
			evName = (map && map.events && map.events[src[1]] && map.events[src[1]].name) || "";
		}
		if (!mapName && src) {
			mapName = (window.$dataMapInfos && $dataMapInfos[src[0]] && $dataMapInfos[src[0]].name) || ("Map" + src[0]);
		}
		const searchAll = `${key} ${evName} ${mapName} ${OFFICIAL_META_I18N.zh[key] || ""} ${OFFICIAL_META_I18N.ja[key] || ""} ${OFFICIAL_META_I18N.en[key] || ""}`;
		out.push({ key, badge: key, rawBadge: key, cat: "official", mapName, evName, rawName: evName, searchAll, experimental: false });
	}
	for (const [gkey, a] of Object.entries(SJ.aliases)) {
		const al = (ALIAS_I18N[gkey] && ALIAS_I18N[gkey][lang]) || a;
		const offTitle = getOfficialItemTitle(gkey);
		const baseTitle = (_langPref === "auto" && offTitle && lang !== "zh") ? offTitle : al.label;
		const searchAll = `${gkey} ${a.label} ${a.hint} ${(ALIAS_I18N[gkey]?.ja?.label) || ""} ${(ALIAS_I18N[gkey]?.en?.label) || ""}`;
		out.push({
			key: gkey,
			badge: gkey,
			rawBadge: gkey,
			cat: a.cat || "h_main",
			evName: baseTitle + ui.aliasSuffix,
			rawName: a.label,
			mapName: al.hint,
			searchAll,
			experimental: true,
			isAlias: true
		});
	}
	return out;
};

//------------------------------------------------------------------------------
// 播放 / 退出 / 画廊 96/96 全收集解锁
//------------------------------------------------------------------------------
SJ.canPlay = function(){
	const ui = SJ.ui();
	const RS = window.RecallStage;
	if (!RS) return ui.toastNoRS;
	if (RS.isActive()) return ui.toastInRecall;
	if (!(SceneManager._scene instanceof Scene_Map)) return ui.toastNeedMap;
	if (!$gameMap || $gameMap.mapId() <= 0) return ui.toastBadMap;
	if (SceneManager.isSceneChanging()) return ui.toastChanging;
	return "";
};

SJ.play = function(key){
	registerExperimental();
	key = String(key);
	const lang = SJ.getLang();
	const ui = SJ.ui();
	if (SJ.aliases[key]) {
		const al = (ALIAS_I18N[key] && ALIAS_I18N[key][lang]) || SJ.aliases[key];
		SJ.toast(al.hint);
		key = SJ.aliases[key].to;
	}
	const why = SJ.canPlay();
	if (why) { SJ.toast(why); return false; }
	if (!SJ.list().includes(key)) { SJ.toast(ui.toastNoKey(key)); return false; }
	Input.clear(); TouchInput.clear();
	const ok = window.RecallStage.start(key);
	if (!ok) SJ.toast(ui.toastStartFail);
	return ok;
};

SJ.forceExit = function(){
	const ui = SJ.ui();
	const RS = window.RecallStage;
	if (!RS || !RS.isActive()) { SJ.toast(ui.toastNotInRecall); return false; }
	if (RS._finishing) { SJ.toast(ui.toastExiting); return false; }
	cleanupStageState();
	return RS.finish($gameMap && $gameMap._interpreter);
};

SJ.unlockGallery = function(silent){
	const ui = SJ.ui();
	if (!window.ShiroinGallery || !window.DrillUp || !DrillUp.g_SGaA_entries) {
		if (!silent) SJ.toast(ui.toastNoGal);
		return 0;
	}
	if (!$gameSystem) {
		if (!silent) SJ.toast(ui.toastNeedMap);
		return 0;
	}
	hookGallery();
	const totalGal = Object.keys(DrillUp.g_SGaA_entries).length;
	let n = 0;
	for (const [key, entry] of Object.entries(DrillUp.g_SGaA_entries)) {
		try {
			if (entry.category === "Polaroid") ShiroinGallery.unlock(key, true);
			else ShiroinGallery.showFully(key);
			n++;
		} catch (e) { console.warn("[SceneJump] unlock", key, e); }
	}
	try { ShiroinGallery.rebuild && ShiroinGallery.rebuild(); } catch (e) {}
	if (!silent) {
		SJ.toast(SJ.streamSafe ? ui.toastUnlockSafe(n, totalGal) : ui.toastUnlock(n, totalGal));
	}
	return n;
};

SJ.openGallery = function(){
	if (!(SceneManager._scene instanceof Scene_Map)) { SJ.toast(SJ.ui().toastNeedMap); return; }
	hookGallery();
	if (window.DrillUp && DrillUp.drill_SGaA_openCategory) DrillUp.drill_SGaA_openCategory("placeholder");
	else if (window.ShiroinGallery) ShiroinGallery.open();
};

//------------------------------------------------------------------------------
// 传送保护：拦截 MTool 空地图传送或误入模板地图
//------------------------------------------------------------------------------
const _reserveTransfer = Game_Player.prototype.reserveTransfer;
Game_Player.prototype.reserveTransfer = function(mapId, x, y, d, fadeType){
	const id = Number(mapId);
	const RS = window.RecallStage;
	const ui = SJ.ui();
	let msg = "";
	if (!(id > 0) || !window.$dataMapInfos || !$dataMapInfos[id]) {
		msg = ui.toastBlockMap0(mapId);
	} else if (SJ.blockedMaps[id]) {
		msg = ui.toastBlockMap1;
	} else if (RS && id === RS.stageMapId && !RS.isActive()) {
		msg = ui.toastBlockStage;
	}
	if (msg) {
		console.warn("[SceneJump] Transfer blocked ->", mapId, msg);
		SJ.toast(msg);
		return;
	}
	if (RS && RS.isActive() && SJ.isCustomKey(RS._activeKey) && id !== RS.stageMapId) {
		if (!RS._finishing) RS.finish(null);
		return;
	}
	return _reserveTransfer.apply(this, arguments);
};

//------------------------------------------------------------------------------
// MioStagePass v3.0 扩展工作台：日常养成 / 深渊护肝 / 纯净百宝箱 / 随时存读档 & 个性化设置
//------------------------------------------------------------------------------
const V3_I18N = {
	zh: {
		nav: {
			scenes: (n) => `🎭 剧情舞台 (${n})`,
			home: "🏠 日常与状态台",
			abyss: "⚔️ 深渊护肝助手",
			items: "🎒 纯净百宝箱",
			settings: "⚙️ 存读档与设置"
		},
		needMapBox: "请先读取存档或开始新游戏进入地图后，再使用此实时工作台。",
		inRecallNote: "● 当前处于临时回想沙盒内：此处对属性或背包的改动在退出回想后会自动还原，不会写入原存档。",
		// Home tab
		secHearts: "妹妹心之容器与核心好感（实时同步画面心形 UI）",
		redHeart: "❤️ 红心等级 (好感上限)",
		redGauge: "💗 当前红心好感槽",
		purpleHeart: "💜 紫心等级 (色气度)",
		goldHeart: "💛 金心等级 (零花钱贿赂)",
		whiteHeart: "🤍 白心等级 (亲密充盈)",
		blackHeart: "🖤 黑心等级 (黑化值·可清零)",
		btnMaxHearts: "✨ 一键满红心+满紫心+清黑心",
		secStats: "日常互动状态与特殊 Buff",
		sisMood: "😊 妹妹当前心情 (0-100)",
		broLust: "🔥 哥哥兴奋度/性欲 (0-120)",
		broGuilt: "👁️ 罪恶感/警戒度 (0-100)",
		stEstrus: "💓 妹妹发情状态",
		stJoy: "🎵 愉悦 (双倍好感获取)",
		stSens: "✨ 敏感 (双倍紫心获取)",
		secTimeWeather: "时间与天气控制器（免刷天数直接切换）",
		curTime: (d, h, m) => `当前时间：第 ${d} 天  ${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}`,
		tMorning: "🌅 清晨 07:30",
		tNoon: "☀️ 白天 13:00",
		tEvening: "🌇 傍晚 18:00",
		tNight: "🌙 深夜 23:00",
		tFreezeOn: "⏸️ 时间冻结：已开启",
		tFreezeOff: "▶️ 时间冻结：关闭",
		wSunny: "☀️ 普通晴天",
		wHot: "🔥 猛暑炎热天 (泳池/吹风扇)",
		wCloudy: "☁️ 阴天",
		wRainy: "🌧️ 雨天 (刷新深渊草丛)",
		secZako: "官方秘籍「杂鱼 (ZAKO)」标记检测与净化",
		zakoCleanState: "✅ 当前存档状态纯净：无任何「杂鱼」惩罚标记",
		zakoDirtyState: "⚠️ 检测到「杂鱼」标记（影响存读档语音与妹妹评价）",
		btnCleanZako: "🧼 一键彻底洗白「杂鱼」标记（保留全部已获装备）",
		toastZakoCleaned: "已彻底清除全部 4 处杂鱼标记（_isZAKO / 开关447 / 状态16 / 职业3）！",
		// Abyss tab
		secAbyssCore: "深渊实时动作战斗护肝开关（退出游戏自动重置，不留存档隐患）",
		godOn: "🛡️ 锁血无敌：已开启",
		godOff: "🛡️ 锁血无敌：关闭",
		godDesc: "免疫一切怪物弹幕、接触伤害与地形杀扣血",
		noclipOn: "👻 穿墙脱困：已开启",
		noclipOff: "👻 穿墙脱困：关闭",
		noclipDesc: "无视墙壁与障碍碰撞，防止深渊卡地形",
		secSpeed: "全局游戏倍速与角色移速",
		gameSpeedLbl: "⚡ 全局运行倍速",
		moveSpeedLbl: "🏃 角色移动速度",
		msDefault: "默认",
		msFast: "疾跑 (5)",
		msUltra: "极速 (6)",
		secAbyssAct: "快捷恢复与深渊安全撤离",
		btnFullHeal: "💖 一键满血满状态 + 清负面诅咒 & 技能冷却",
		btnGlowCurse: "🌈 趣味开关：切换「恶魔发光诅咒」(浴室搞笑剧情前置)",
		btnSafeHome: "🏠 深渊随时安全结算回家（保留全部战利品）",
		toastHealed: "已回满全部生命值，并清除所有负面异常状态与技能冷却！",
		toastNotAbyss: "当前不在深渊探索地图中，无需撤离",
		toastGoingHome: "正在安全回收铁砧并携带战利品返回家中玄关…",
		// Items tab
		secGold: "零花钱与料理物资补给（100% 纯净零杂鱼标记）",
		curGold: (g) => `当前持有金钱：${g.toLocaleString()} G`,
		btnGold10k: "+10,000 G",
		btnGold100k: "+100,000 G",
		btnGoldZero: "清零金钱 (0 G · 测扭蛋破产剧情)",
		btnAllKeyItems: "🎁 一键补齐全部关键剧情/互动礼物道具",
		btnAllIngredients: "🥩 一键补满全料理食材 (各 +10)",
		btnAllMaterials: "💎 天上之石碎片×10 + 魔力小凝胶×50",
		secKeyList: "核心剧情道具、服装与天气娃娃（点击单项直接 +1）",
		secArtifacts: "官方秘籍限定 6 大隐藏神器（无杂鱼标纯净发放 · 已解除穿戴职业限制）",
		btnAllArtifacts: "👑 一键纯净解锁全部 6 件隐藏神器",
		toastAdded: (nm, n) => `已纯净发放：${nm} ×${n}`,
		toastPackDone: "已纯净补齐该组全部物资（零杂鱼标记）！",
		// Settings tab
		secSaveLoad: "突破地点限制 · 随时随地存读档",
		btnOpenSave: "💾 立即打开存档界面 (Save)",
		btnOpenLoad: "📂 立即打开读档界面 (Load)",
		saveBlockedRecall: "回想沙盒运行期间禁止手动存档（防止临时沙盒数据覆盖正常存档）！",
		secHotkey: "自定义面板呼出快捷键",
		curHotkey: (s) => `当前呼出热键：${s}`,
		btnRecHotkey: "⌨️ 点击录制新快捷键…",
		btnRecWaiting: "请按下任意按键组合 (按 Esc 取消)…",
		btnResetHotkey: "恢复默认 (F10 / Ctrl+J)",
		secFab: "触屏 / 鼠标悬浮胶囊按钮设置",
		fabModeLbl: "显示模式",
		fabAuto: "自动 (仅触屏端)",
		fabAlways: "始终显示 (PC可用)",
		fabHide: "隐藏",
		fabSizeLbl: "按钮尺寸",
		fabOpacLbl: "不透明度",
		btnResetFabPos: "重置悬浮球位置"
	},
	ja: {
		nav: {
			scenes: (n) => `🎭 回想ステージ (${n})`,
			home: "🏠 日常・ステータス調整",
			abyss: "⚔️ 深淵周回アシスト",
			items: "🎒 クリーンアイテム箱",
			settings: "⚙️ セーブ＆設定"
		},
		needMapBox: "先にセーブをロードするかニューゲームでマップに入ってから使用してください。",
		inRecallNote: "● 現在一時的な回想サンドボックス内のため、ここでの数値・所持品変更は回想終了後に元の状態へ戻ります。",
		secHearts: "妹のハート容器＆好感度（画面ハートUIリアルタイム同期）",
		redHeart: "❤️ 赤ハート段階 (好感上限)",
		redGauge: "💗 現在の好感度ゲージ",
		purpleHeart: "💜 紫ハート段階 (えっち度)",
		goldHeart: "💛 金ハート段階 (お小遣い買収)",
		whiteHeart: "🤍 白ハート段階 (満たされ度)",
		blackHeart: "🖤 黒ハート段階 (闇落ち値・0リセット可)",
		btnMaxHearts: "✨ 赤＆紫ハート最大＋黒ハート消去",
		secStats: "日常コンディション＆特殊バフ",
		sisMood: "😊 妹の機嫌 (0-100)",
		broLust: "🔥 兄の興奮度/性欲 (0-120)",
		broGuilt: "👁️ 罪悪感/警戒値 (0-100)",
		stEstrus: "💓 妹の発情状態",
		stJoy: "🎵 ご機嫌 (好感度上昇2倍)",
		stSens: "✨ 敏感 (紫ハート上昇2倍)",
		secTimeWeather: "時間＆天気コントローラー（日数経過不要で即切替）",
		curTime: (d, h, m) => `現在時刻：${d}日目  ${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}`,
		tMorning: "🌅 朝 07:30",
		tNoon: "☀️ 昼 13:00",
		tEvening: "🌇 夕方 18:00",
		tNight: "🌙 深夜 23:00",
		tFreezeOn: "⏸️ 時間停止：ON",
		tFreezeOff: "▶️ 時間停止：OFF",
		wSunny: "☀️ 晴れ",
		wHot: "🔥 猛暑日 (プール/扇風機イベント用)",
		wCloudy: "☁️ 曇り",
		wRainy: "🌧️ 雨 (深淵の草むら・採取復活)",
		secZako: "公式チートの「雑魚 (ZAKO)」フラグ検知＆クリーン消去",
		zakoCleanState: "✅ 現在のセーブはクリーンです（「雑魚」フラグなし）",
		zakoDirtyState: "⚠️ 「雑魚」フラグを検知しました（セーブボイスや妹の評価に影響）",
		btnCleanZako: "🧼 「雑魚」フラグを完全消去（所持装備はすべて維持）",
		toastZakoCleaned: "全4箇所の雑魚フラグ（_isZAKO / スイッチ447 / ステート16 / 職業3）を完全消去しました！",
		secAbyssCore: "深淵アクション戦闘アシスト（ゲーム終了で自動リセット・セーブ非汚染）",
		godOn: "🛡️ 無敵モード：ON",
		godOff: "🛡️ 無敵モード：OFF",
		godDesc: "敵の弾幕・接触ダメージ・落下即死をすべて無効化",
		noclipOn: "👻 壁抜け (No-Clip)：ON",
		noclipOff: "👻 壁抜け (No-Clip)：OFF",
		noclipDesc: "壁や障害物をすり抜けてスタックを防止",
		secSpeed: "ゲーム倍速＆移動速度",
		gameSpeedLbl: "⚡ ゲーム全体倍速",
		moveSpeedLbl: "🏃 キャラ移動速度",
		msDefault: "標準",
		msFast: "高速 (5)",
		msUltra: "超高速 (6)",
		secAbyssAct: "ワンクリック全回復＆深淵からの安全帰還",
		btnFullHeal: "💖 HP全回復 ＋ 全デバフ・呪い・スキルCD解除",
		btnGlowCurse: "🌈 お遊び切替：「悪魔の発光呪い」(お風呂ギャグイベント用)",
		btnSafeHome: "🏠 深淵から戦利品を持って今すぐ安全帰宅",
		toastHealed: "HPを全回復し、すべての状態異常とスキルクールダウンを解除しました！",
		toastNotAbyss: "現在は深淵マップではないため帰還処理は不要です",
		toastGoingHome: "金床を回収し、戦利品を持ったまま玄関へ安全に帰還します…",
		secGold: "所持金＆食材補給（100%クリーン・雑魚フラグ一切なし）",
		curGold: (g) => `現在の所持金：${g.toLocaleString()} G`,
		btnGold10k: "+10,000 G",
		btnGold100k: "+100,000 G",
		btnGoldZero: "所持金 0 G (ガチャ破産イベント用)",
		btnAllKeyItems: "🎁 主要イベント・プレゼントアイテム一括入手",
		btnAllIngredients: "🥩 全料理食材を一括補充 (各 +10)",
		btnAllMaterials: "💎 天上の石の欠片×10 ＋ 魔力小ジェル×50",
		secKeyList: "重要イベントアイテム・衣装・てるてる坊主（クリックで +1）",
		secArtifacts: "公式チート限定 6 大アーティファクト（雑魚フラグなし入手・装備制限解除済）",
		btnAllArtifacts: "👑 全 6 種アーティファクトをクリーン一括解放",
		toastAdded: (nm, n) => `クリーン入手：${nm} ×${n}`,
		toastPackDone: "選択したアイテムセットを雑魚フラグなしで補充しました！",
		secSaveLoad: "場所制限なし・どこでもセーブ＆ロード",
		btnOpenSave: "💾 今すぐセーブ画面を開く",
		btnOpenLoad: "📂 今すぐロード画面を開く",
		saveBlockedRecall: "回想サンドボックス再生中は通常セーブの上書き防止のためセーブできません！",
		secHotkey: "パネル呼び出しショートカットキー設定",
		curHotkey: (s) => `現在のキー：${s}`,
		btnRecHotkey: "⌨️ 新しいキーを登録…",
		btnRecWaiting: "任意のキーを押してください (Escでキャンセル)…",
		btnResetHotkey: "初期設定に戻す (F10 / Ctrl+J)",
		secFab: "フローティングボタン（スマホ/マウス用）設定",
		fabModeLbl: "表示モード",
		fabAuto: "自動 (モバイルのみ)",
		fabAlways: "常に表示 (PCでも表示)",
		fabHide: "非表示",
		fabSizeLbl: "サイズ",
		fabOpacLbl: "不透明度",
		btnResetFabPos: "ボタン位置をリセット"
	},
	en: {
		nav: {
			scenes: (n) => `🎭 Scene Stage (${n})`,
			home: "🏠 Home & Stats",
			abyss: "⚔️ Abyss QoL",
			items: "🎒 Clean Item Box",
			settings: "⚙️ Save & Settings"
		},
		needMapBox: "Please load a save or start a New Game to enter a map before using live tools.",
		inRecallNote: "● Currently inside temporary RecallStage sandbox: stat/item edits here will auto-revert when you exit the recall.",
		secHearts: "Sister Heart Containers & Affection (Syncs Live HUD)",
		redHeart: "❤️ Red Hearts (Affection Lv)",
		redGauge: "💗 Current Affection Gauge",
		purpleHeart: "💜 Purple Hearts (Lewd Lv)",
		goldHeart: "💛 Gold Hearts (Bribery Lv)",
		whiteHeart: "🤍 White Hearts (Fulfillment)",
		blackHeart: "🖤 Black Hearts (Darkening · Resettable)",
		btnMaxHearts: "✨ Max Red & Purple Hearts + Clear Black Hearts",
		secStats: "Daily Condition & Special Buffs",
		sisMood: "😊 Sister Mood (0-100)",
		broLust: "🔥 Brother Arousal (0-120)",
		broGuilt: "👁️ Guilt / Alertness (0-100)",
		stEstrus: "💓 Sister In-Heat State",
		stJoy: "🎵 Joyful (2× Affection Gain)",
		stSens: "✨ Sensitive (2× Purple Gain)",
		secTimeWeather: "Time & Weather Controller (No Day-Grinding Needed)",
		curTime: (d, h, m) => `Current Time: Day ${d}  ${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}`,
		tMorning: "🌅 Morning 07:30",
		tNoon: "☀️ Noon 13:00",
		tEvening: "🌇 Evening 18:00",
		tNight: "🌙 Late Night 23:00",
		tFreezeOn: "⏸️ Freeze Time: ON",
		tFreezeOff: "▶️ Freeze Time: OFF",
		wSunny: "☀️ Sunny",
		wHot: "🔥 Heatwave (Unlocks Pool / Fan)",
		wCloudy: "☁️ Cloudy",
		wRainy: "🌧️ Rainy (Respawns Abyss Grass)",
		secZako: "Official Cheat 'ZAKO' Penalty Detector & Cleanser",
		zakoCleanState: "✅ Current Save is Clean: Zero 'ZAKO' Cheater Flags",
		zakoDirtyState: "⚠️ 'ZAKO' Penalty Detected (alters save voices & sister dialogue)",
		btnCleanZako: "🧼 Cleanse All 'ZAKO' Flags (Keeps All Equipped Gear)",
		toastZakoCleaned: "Cleansed all 4 ZAKO flags (_isZAKO / Switch 447 / State 16 / Class 3)!",
		secAbyssCore: "Abyss Action-Combat QoL Toggles (Session-only, never pollutes saves)",
		godOn: "🛡️ God Mode: ON",
		godOff: "🛡️ God Mode: OFF",
		godDesc: "Blocks all enemy projectiles, contact damage & pitfall deaths",
		noclipOn: "👻 No-Clip (Walk Through Walls): ON",
		noclipOff: "👻 No-Clip (Walk Through Walls): OFF",
		noclipDesc: "Bypass walls and obstacles to escape terrain soft-locks",
		secSpeed: "Global Game Speed & Movement Speed",
		gameSpeedLbl: "⚡ Game Speed Multiplier",
		moveSpeedLbl: "🏃 Move Speed Override",
		msDefault: "Default",
		msFast: "Fast (5)",
		msUltra: "Ultra (6)",
		secAbyssAct: "Instant Recovery & Safe Abyss Extraction",
		btnFullHeal: "💖 Full Heal + Cure All Curses/Debuffs & Reset Cooldowns",
		btnGlowCurse: "🌈 Fun Toggle: 'Devil Glowing Curse' (For #486 Bath Comedy)",
		btnSafeHome: "🏠 Safe Return Home from Abyss (Keep All Loot)",
		toastHealed: "Fully restored HP, cured all negative states, and cleared skill cooldowns!",
		toastNotAbyss: "Not currently inside an Abyss map",
		toastGoingHome: "Recovering anvil and safely returning home with all loot…",
		secGold: "Gold & Cooking Supplies (100% Clean · Zero ZAKO Flag)",
		curGold: (g) => `Current Gold: ${g.toLocaleString()} G`,
		btnGold10k: "+10,000 G",
		btnGold100k: "+100,000 G",
		btnGoldZero: "Set 0 G (Trigger Gacha Bankrupt Event)",
		btnAllKeyItems: "🎁 Grant All Key Story & Gift Items",
		btnAllIngredients: "🥩 Restock All Cooking Ingredients (+10 each)",
		btnAllMaterials: "💎 Celestial Shards ×10 + Mana Gel ×50",
		secKeyList: "Key Story Items, Outfits & Weather Dolls (Click to +1)",
		secArtifacts: "6 Secret Cheat Artifacts (Clean Unlock · ZAKO Class Lock Removed)",
		btnAllArtifacts: "👑 Clean-Unlock All 6 Secret Artifacts",
		toastAdded: (nm, n) => `Cleanly granted: ${nm} ×${n}`,
		toastPackDone: "Cleanly granted item pack (Zero ZAKO flag)!",
		secSaveLoad: "Anywhere Save & Load (Bypass Desk Restriction)",
		btnOpenSave: "💾 Open Save Menu Now",
		btnOpenLoad: "📂 Open Load Menu Now",
		saveBlockedRecall: "Manual saving is blocked during RecallStage to protect your real save slots!",
		secHotkey: "Custom Panel Hotkey",
		curHotkey: (s) => `Active Hotkeys: ${s}`,
		btnRecHotkey: "⌨️ Record New Hotkey…",
		btnRecWaiting: "Press any key combination (Esc to cancel)…",
		btnResetHotkey: "Reset Default (F10 / Ctrl+J)",
		secFab: "Floating Capsule Button Settings (Touch & Mouse)",
		fabModeLbl: "Visibility",
		fabAuto: "Auto (Mobile Only)",
		fabAlways: "Always Show (PC & Mobile)",
		fabHide: "Hidden",
		fabSizeLbl: "Button Scale",
		fabOpacLbl: "Opacity",
		btnResetFabPos: "Reset Floating Button Position"
	}
};

function v3ui(){ return V3_I18N[SJ.getLang()] || V3_I18N.zh; }

//------------------------------------------------------------------------------
// v3.0 底层 Hook（锁血无敌 / 全局倍速 / 穿墙移速 / 时间冻结 / 神器免杂鱼穿戴）
//------------------------------------------------------------------------------
SJ.godMode = false;
SJ.noClip = false;
SJ.timeFrozen = false;
SJ.gameSpeed = 1;
SJ.moveSpeedOverride = 0;
let _speedCarry = 0;

const SECRET_ARTIFACT_IDS = [295, 296, 297, 298, 299, 300];
const ARTIFACT_FALLBACK_NAMES = {
	zh: { 295:"妖精女王的晶翼", 296:"万宝槌", 297:"Mio的急救箱", 298:"金手指", 299:"绝对领域", 300:"爱神荡漾" },
	ja: { 295:"妖精女王の晶翼", 296:"打出の小槌", 297:"澪の救急箱", 298:"ゴールデンフィンガー", 299:"絶対領域", 300:"愛神のときめき" },
	en: { 295:"Fairy Queen Wings", 296:"Lucky Mallet", 297:"Mio's First-Aid Kit", 298:"Golden Finger", 299:"Absolute Territory", 300:"Cupid's Ripple" }
};

function unlockArtifactEquipRestriction(){
	if (!window.$dataArmors) return;
	for (const id of SECRET_ARTIFACT_IDS) {
		if ($dataArmors[id] && $dataArmors[id].atypeId === 3) {
			$dataArmors[id].atypeId = 1; // 允许普通冒险者哥哥(Class 1)直接穿戴，无需变身杂鱼Class 3
		}
	}
}

function getLocalizedArmorName(id){
	const descTank = window.armorsDescription || window.ArmorsDescription;
	if (descTank && descTank[id] && descTank[id].name) {
		const raw = descTank[id].name;
		return resolveHeroineEscape(Array.isArray(raw) ? raw.join("") : raw);
	}
	const fb = (ARTIFACT_FALLBACK_NAMES[SJ.getLang()] || ARTIFACT_FALLBACK_NAMES.zh)[id];
	if (fb) return fb;
	const a = window.$dataArmors && $dataArmors[id];
	return (a && a.name) ? resolveHeroineEscape(a.name) : ("Armor #" + id);
}

function getLocalizedItemName(id, fallbackZh){
	const t = getOfficialItemTitle(id);
	if (t) return t;
	const it = window.$dataItems && $dataItems[id];
	return (it && it.name) ? resolveHeroineEscape(it.name) : (fallbackZh || ("Item #" + id));
}

// 1) 锁血无敌 Hook：拦截主角扣血与死亡公共事件(CE 4)
if (typeof Game_Battler !== "undefined" && Game_Battler.prototype.gainHp && !Game_Battler.prototype._sjGodPatched) {
	Game_Battler.prototype._sjGodPatched = true;
	const _origGainHp = Game_Battler.prototype.gainHp;
	Game_Battler.prototype.gainHp = function(value){
		if (SJ.godMode && !(window.RecallStage && RecallStage.isActive())) {
			const leader = window.$gameParty && $gameParty.leader && $gameParty.leader();
			const act1 = window.$gameActors && $gameActors.actor && $gameActors.actor(1);
			if ((this === leader || this === act1) && value < 0) {
				return;
			}
		}
		return _origGainHp.apply(this, arguments);
	};
}
if (typeof Game_BattlerBase !== "undefined" && Game_BattlerBase.prototype.setHp && !Game_BattlerBase.prototype._sjGodSetHp) {
	Game_BattlerBase.prototype._sjGodSetHp = true;
	const _origSetHp = Game_BattlerBase.prototype.setHp;
	Game_BattlerBase.prototype.setHp = function(hp){
		if (SJ.godMode && !(window.RecallStage && RecallStage.isActive())) {
			const act1 = window.$gameActors && $gameActors.actor && $gameActors.actor(1);
			if (this === act1 && hp < this.mhp) {
				hp = this.mhp;
			}
		}
		return _origSetHp.call(this, hp);
	};
}
if (typeof Game_Temp !== "undefined" && Game_Temp.prototype.reserveCommonEvent && !Game_Temp.prototype._sjGodCe) {
	Game_Temp.prototype._sjGodCe = true;
	const _origResCe = Game_Temp.prototype.reserveCommonEvent;
	Game_Temp.prototype.reserveCommonEvent = function(commonEventId){
		if (SJ.godMode && Number(commonEventId) === 4 && !(window.RecallStage && RecallStage.isActive())) {
			const act1 = window.$gameActors && $gameActors.actor && $gameActors.actor(1);
			if (act1) act1.recoverAll();
			return;
		}
		return _origResCe.apply(this, arguments);
	};
}

// 2) 穿墙 & 移速覆盖 Hook
if (typeof Game_Player !== "undefined" && !Game_Player.prototype._sjMovePatched) {
	Game_Player.prototype._sjMovePatched = true;
	if (Game_Player.prototype.isThrough) {
		const _origThrough = Game_Player.prototype.isThrough;
		Game_Player.prototype.isThrough = function(){
			if (SJ.noClip && !(window.RecallStage && RecallStage.isActive())) return true;
			return _origThrough.apply(this, arguments);
		};
	}
	if (Game_Player.prototype.realMoveSpeed) {
		const _origMoveSpd = Game_Player.prototype.realMoveSpeed;
		Game_Player.prototype.realMoveSpeed = function(){
			if (SJ.moveSpeedOverride > 0 && !(window.RecallStage && RecallStage.isActive())) {
				return SJ.moveSpeedOverride;
			}
			return _origMoveSpd.apply(this, arguments);
		};
	}
}

// 3) 全局倍速 Hook (1.0x ~ 3.0x)
if (typeof SceneManager !== "undefined" && SceneManager.determineRepeatNumber && !SceneManager._sjSpeedPatched) {
	SceneManager._sjSpeedPatched = true;
	const _origRepeat = SceneManager.determineRepeatNumber;
	SceneManager.determineRepeatNumber = function(deltaTime){
		const base = _origRepeat.call(this, deltaTime);
		if (base <= 0) return 0;
		if (SJ.gameSpeed && SJ.gameSpeed > 1) {
			const exact = base * SJ.gameSpeed + _speedCarry;
			const steps = Math.min(6, Math.floor(exact));
			_speedCarry = exact - steps;
			return Math.max(1, steps);
		}
		_speedCarry = 0;
		return base;
	};
}

// 4) 时间流逝冻结 Hook
if (window.chahuiUtil && chahuiUtil.systemTimeProgression && !chahuiUtil._sjFreezePatched) {
	chahuiUtil._sjFreezePatched = true;
	const _origTimeProg = chahuiUtil.systemTimeProgression;
	chahuiUtil.systemTimeProgression = function(time, extra){
		if (SJ.timeFrozen && !(window.RecallStage && RecallStage.isActive())) return;
		return _origTimeProg.apply(this, arguments);
	};
}

//------------------------------------------------------------------------------
// v3.0 业务操作 API（供面板按钮与控制台调用）
//------------------------------------------------------------------------------
SJ.isZakoDetected = function(){
	try {
		const a1 = window.$gameActors && $gameActors.actor(1);
		const ld = window.$gameParty && $gameParty.leader();
		const sw = window.$gameSwitches && $gameSwitches.value(447);
		return !!(sw || (a1 && (a1._isZAKO || a1._classId === 3 || (a1.isStateAffected && a1.isStateAffected(16)))) || (ld && ld._isZAKO));
	} catch (e) { return false; }
};

SJ.cleanseZako = function(silent){
	unlockArtifactEquipRestriction();
	try {
		const a1 = window.$gameActors && $gameActors.actor(1);
		const ld = window.$gameParty && $gameParty.leader();
		if (a1) {
			a1._isZAKO = false;
			if (a1.removeState) a1.removeState(16);
			if (a1._classId === 3 && a1.changeClass) a1.changeClass(1, true);
		}
		if (ld) {
			ld._isZAKO = false;
			if (ld.removeState) ld.removeState(16);
		}
		if (window.$gameSwitches) $gameSwitches.setValue(447, false);
		if (!silent) SJ.toast(v3ui().toastZakoCleaned);
		return true;
	} catch (e) {
		console.warn("[MioStagePass] cleanseZako", e);
		return false;
	}
};

SJ.refreshHeartsHud = function(){
	try {
		if (window.chahuiUtil && typeof chahuiUtil.imoutoHeartContainerInitialization === "function") {
			chahuiUtil.imoutoHeartContainerInitialization();
		}
	} catch (e) {}
};

SJ.setTimeOfDay = function(h, m){
	try {
		if (window.$gameSystem && typeof $gameSystem.set_hour === "function") {
			$gameSystem.set_hour(h);
			$gameSystem.set_minute(m);
		}
		if (window.$gameVariables) {
			$gameVariables.setValue(61, h);
			$gameVariables.setValue(62, m);
		}
	} catch (e) {}
};

SJ.setWeatherMode = function(mode){
	if (!window.$gameVariables || !window.$gameSwitches) return;
	if (mode === "sunny")  { $gameVariables.setValue(60, 0); $gameSwitches.setValue(123, false); }
	if (mode === "hot")    { $gameVariables.setValue(60, 0); $gameSwitches.setValue(123, true); }
	if (mode === "cloudy") { $gameVariables.setValue(60, 1); $gameSwitches.setValue(123, false); }
	if (mode === "rainy")  {
		$gameVariables.setValue(60, 2);
		$gameSwitches.setValue(123, false);
		try {
			const abyss = window.$gameNumberArray && $gameNumberArray.value(99);
			if (Array.isArray(abyss) && abyss.length) window.ShiroinTallGrass?.resetGrowth?.(abyss);
		} catch (e) {}
	}
};

SJ.fullHealAndCleanse = function(){
	try {
		const a1 = window.$gameActors && $gameActors.actor(1);
		if (a1) {
			const hadZako = a1.isStateAffected && a1.isStateAffected(16);
			a1.recoverAll();
			const negStates = [5,6,7,8,9,11,13,17,55,58,60,64,65,69,86,106];
			for (const sid of negStates) { if (a1.removeState) a1.removeState(sid); }
			if (hadZako && a1.addState) a1.addState(16);
		}
		if (window.$gameSystem && typeof $gameSystem.removeGameTimeEvent === "function") {
			$gameSystem.removeGameTimeEvent("armor57");
		}
		SJ.toast(v3ui().toastHealed);
	} catch (e) {}
};

SJ.safeReturnFromAbyss = function(){
	const inAbyss = !!(window.$dataMap && $dataMap.note && String($dataMap.note).includes("<深渊>"));
	if (!inAbyss || (window.RecallStage && RecallStage.isActive())) {
		SJ.toast(v3ui().toastNotAbyss);
		return false;
	}
	SJ.close();
	SJ.toast(v3ui().toastGoingHome);
	if (window.$gameTemp) $gameTemp.reserveCommonEvent(90);
	return true;
};

SJ.hasSecretArtifact = function(baseId){
	unlockArtifactEquipRestriction();
	try {
		if (window.DataManager && Array.isArray(DataManager._independentArmors)) {
			if (DataManager._independentArmors.some(a => a && a.baseItemId === baseId)) return true;
		}
		return !!(window.$gameParty && window.$dataArmors && $dataArmors[baseId] && $gameParty.hasItem($dataArmors[baseId], true));
	} catch (e) { return false; }
};

SJ.grantSecretArtifact = function(baseId, silent){
	unlockArtifactEquipRestriction();
	if (!window.$gameParty || !window.$dataArmors || !$dataArmors[baseId]) return false;
	if (!SJ.hasSecretArtifact(baseId)) {
		$gameParty.gainItem($dataArmors[baseId], 1, false);
	}
	if (!silent) SJ.toast(v3ui().toastAdded(getLocalizedArmorName(baseId), 1));
	return true;
};

const KEY_SUPPLY_LIST = [
	{ kind: "item", id: 197, fb: "红髓液" },
	{ kind: "item", id: 199, fb: "妹妹的任意券" },
	{ kind: "item", id: 22,  fb: "夏日套装" },
	{ kind: "item", id: 15,  fb: "JoyStation V" },
	{ kind: "item", id: 19,  fb: "电风扇" },
	{ kind: "item", id: 18,  fb: "橡胶鸭" },
	{ kind: "item", id: 198, fb: "妹妹的T恤" },
	{ kind: "armor", id: 149, fb: "护士服" },
	{ kind: "armor", id: 150, fb: "特典T恤" },
	{ kind: "item", id: 188, fb: "恐怖录像带" },
	{ kind: "item", id: 189, fb: "成人录像带" },
	{ kind: "item", id: 190, fb: "百合同人本" },
	{ kind: "item", id: 193, fb: "触手假阳具" },
	{ kind: "item", id: 30,  fb: "粉色金平糖" },
	{ kind: "item", id: 33,  fb: "感度软Q水馒头" },
	{ kind: "item", id: 35,  fb: "大瓶逆流可乐" },
	{ kind: "item", id: 25,  fb: "草莓味牛奶" },
	{ kind: "item", id: 184, fb: "13合1洗发水" },
	{ kind: "armor", id: 125, fb: "炎天娃娃" },
	{ kind: "armor", id: 126, fb: "晴天娃娃" },
	{ kind: "armor", id: 128, fb: "雨天娃娃" }
];

//------------------------------------------------------------------------------
// 快捷键自定义 & 悬浮球外观持久化
//------------------------------------------------------------------------------
const DEFAULT_HOTKEYS = [ { key: "F10" }, { key: "j", ctrl: true } ];
function loadSavedHotkeys(){
	try {
		const raw = JSON.parse(localStorage.getItem("sj_custom_hotkeys") || "null");
		if (Array.isArray(raw) && raw.length) return raw;
	} catch (e) {}
	return DEFAULT_HOTKEYS.map(x => ({ ...x }));
}
SJ.hotkeys = loadSavedHotkeys();

function formatHotkeys(){
	return SJ.hotkeys.map(h => {
		const parts = [];
		if (h.ctrl) parts.push("Ctrl");
		if (h.alt) parts.push("Alt");
		if (h.shift) parts.push("Shift");
		parts.push(h.key.length === 1 ? h.key.toUpperCase() : h.key);
		return parts.join("+");
	}).join(" / ");
}

let _fabCfg = { mode: "auto", scale: 1, opacity: 0.82 };
try {
	const savedFab = JSON.parse(localStorage.getItem("sj_fab_cfg") || "null");
	if (savedFab && typeof savedFab === "object") _fabCfg = { ..._fabCfg, ...savedFab };
} catch (e) {}

function saveFabCfg(){
	try { localStorage.setItem("sj_fab_cfg", JSON.stringify(_fabCfg)); } catch (e) {}
	SJ.syncMobileButton();
}

//------------------------------------------------------------------------------
// UI（独立 DOM 浮层，支持 5 大工作台 + 6 大剧情分类 + 跨语种检索）
//------------------------------------------------------------------------------
const CSS = `
#sj-overlay{position:fixed;inset:0;z-index:99999;background:rgba(10,8,20,.78);display:flex;align-items:center;justify-content:center;font-family:"Microsoft YaHei","PingFang SC","Yu Gothic UI","Segoe UI",sans-serif}
#sj-panel{width:min(1000px,95vw);max-height:90vh;display:flex;flex-direction:column;background:#1d1830;color:#eee;border:1px solid #7565b5;border-radius:14px;padding:15px 20px;box-shadow:0 14px 48px rgba(0,0,0,.72)}
#sj-panel h2{margin:0 0 4px;font-size:19.5px;color:#ffb6d5;display:flex;align-items:baseline;justify-content:space-between}
#sj-panel .sj-sub{font-size:12px;color:#b5b0cc;margin-bottom:8px;line-height:1.42}
#sj-panel .sj-nav{display:flex;gap:7px;flex-wrap:wrap;margin-bottom:10px;padding-bottom:9px;border-bottom:1px solid rgba(130,112,198,.32)}
#sj-panel .sj-nav-btn{padding:6px 13px;font-size:13.5px;font-weight:bold;border-radius:10px;background:#251f3d;border:1px solid #56488a;color:#cfc9e8}
#sj-panel .sj-nav-btn.active{background:linear-gradient(135deg,#7652ad,#9c5b98);border-color:#ffd27a;color:#fff;box-shadow:0 3px 12px rgba(156,91,152,.38)}
#sj-panel .sj-row{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:9px;align-items:center}
#sj-panel button{cursor:pointer;border:1px solid #6d5fa8;background:#2b2445;color:#eee;border-radius:8px;padding:6px 12px;font-size:13px;transition:background .15s,border-color .15s}
#sj-panel button:hover{background:#463a73}
#sj-panel button.sj-on{background:#25614a;border-color:#68f2b8;color:#ebfff6;font-weight:bold}
#sj-panel button.sj-gold{background:#4f3c22;border-color:#ffd27a;color:#ffeab8;font-weight:bold}
#sj-panel button.sj-warn{background:#592638;border-color:#ff8fa8;color:#ffe6ec;font-weight:bold}
#sj-panel .sj-tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:9px}
#sj-panel .sj-tab{padding:4.5px 11px;font-size:12.5px;border-radius:999px;background:#241e3b;border-color:#534685;color:#ccc}
#sj-panel .sj-tab.active{background:#6d4c9c;border-color:#ffb6d5;color:#fff;font-weight:bold}
#sj-search{flex:1;min-width:210px;background:#141022;color:#fff;border:1px solid #6d5fa8;border-radius:8px;padding:6px 12px;font-size:13px;outline:none}
#sj-search:focus{border-color:#ffb6d5}
#sj-body{overflow-y:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;padding-right:4px;flex:1}
#sj-panel .sj-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(275px,1fr));gap:8px}
#sj-panel .sj-item{text-align:left;line-height:1.35;padding:8px 11px;touch-action:manipulation}
#sj-panel .sj-item b{color:#ffd27a;margin-right:4px}
#sj-panel .sj-item small{color:#a8a2c4;display:block;margin-top:2px;font-size:12px}
#sj-panel .sj-exp{border-color:#b86da4}
#sj-panel .sj-safe-on{background:#245c46;border-color:#5ef2b4;color:#eafff5;font-weight:bold}
#sj-panel .sj-masked{filter:blur(5.5px);opacity:.72;user-select:none;display:inline-block}
.sj-sec{background:#241e3a;border:1px solid rgba(130,112,198,.4);border-radius:11px;padding:12px 14px;margin-bottom:10px}
.sj-sec h3{margin:0 0 9px;font-size:14px;color:#ffd27a;display:flex;align-items:center;justify-content:space-between}
.sj-stat-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(285px,1fr));gap:8px}
.sj-stat{background:#19142b;border:1px solid rgba(110,95,168,.38);border-radius:8px;padding:7px 10px;display:flex;align-items:center;justify-content:space-between;gap:8px}
.sj-stat .lbl{font-size:12.5px;color:#ddd}
.sj-stat .ctl{display:flex;align-items:center;gap:5px}
.sj-stat .val{min-width:34px;text-align:center;font-weight:bold;color:#ffb6d5;font-size:13.5px}
.sj-stat button{padding:3px 9px;font-size:12px}
.sj-btn-wrap{display:flex;gap:7px;flex-wrap:wrap;align-items:center}
.sj-supply-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(215px,1fr));gap:7px}
.sj-supply-btn{display:flex;align-items:center;justify-content:space-between;text-align:left;padding:7px 10px}
.sj-supply-btn em{font-style:normal;color:#ffd27a;font-size:12px;margin-left:6px}
.sj-note-banner{background:rgba(120,76,30,.36);border:1px solid #ffd27a;color:#ffe6b3;border-radius:8px;padding:7px 11px;font-size:12px;margin-bottom:9px}
#sj-toast{position:fixed;left:50%;top:24px;transform:translateX(-50%);z-index:100000;background:rgba(30,24,48,.96);color:#fff;border:1px solid #ffb6d5;border-radius:10px;padding:10px 16px;font:14.5px "Microsoft YaHei",sans-serif;max-width:82vw;transition:opacity .4s;pointer-events:none}
#sj-fab{position:fixed;right:14px;top:52px;z-index:99990;background:rgba(35,26,62,.82);color:#ffb6d5;border:1px solid rgba(255,182,213,.75);border-radius:999px;padding:6px 13px;font:bold 13px "Microsoft YaHei",sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.45);user-select:none;touch-action:none;cursor:pointer;backdrop-filter:blur(4px);transform-origin:top right}
@media (max-height:560px){
	#sj-panel{max-height:95vh;padding:9px 13px}
	#sj-panel h2{font-size:15.5px;margin-bottom:2px}
	#sj-panel .sj-sub{display:none}
	#sj-panel .sj-nav{margin-bottom:6px;padding-bottom:6px;gap:5px}
	#sj-panel .sj-nav-btn{padding:4px 9px;font-size:12px}
	#sj-panel .sj-row{margin-bottom:6px;gap:5px}
	#sj-panel button{padding:4px 8px;font-size:11.5px}
	#sj-panel .sj-tabs{margin-bottom:6px;gap:4px}
	#sj-panel .sj-grid{grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:6px}
}
`;

const SENSITIVE_RE = /口交|本番|肉棒|自慰|射精|颜射|中出|内射|骑乘|后庭|乳交|胖次|内裤|内衣|偷窥|偷看|色色|色诱|发情|夜袭|成人录像|假阳具|触手|百合|同人本|欧派|摸胸|揉胸|裸|脱衣|脱下|脱睡衣|开腿|洗澡水|下体|嘘嘘|小便|恶作剧|小黄本|掐脖|口腔H|死库水|走光|透视|羞耻|フェラ|オナニー|パイズリ|騎乗位|アナル|中出し|パンツ|下着|覗き|えっち|発情|夜這い|ディルド|同人誌|おっぱい|胸|脱衣|おしっこ|イタズラ|薄い本|スク水|羞恥|OralH|PantyH|ShowPanty|PeeWatch|Blowjob|Masturbat|Cum|Creampie|Anal|Cowgirl|Paizuri|Panties|Panty|Undress|Seduction|Night Raid|Naughty|Adult Video|Tentacle|Dildo|Doujin|Lewd|Pee|Grope|Strip|Swimsuit/i;
try { SJ.streamSafe = localStorage.getItem("sj_stream_safe") === "1"; } catch (e) { SJ.streamSafe = false; }
SJ.setStreamSafe = function(v){
	SJ.streamSafe = !!v;
	try { localStorage.setItem("sj_stream_safe", SJ.streamSafe ? "1" : "0"); } catch (e) {}
	if (window.DrillUp && DrillUp.g_SGaA_categories && DrillUp.g_SGaA_categories.placeholder) {
		DrillUp.g_SGaA_categories.placeholder.cover = SJ.streamSafe ? "ImoutoCooksByHerself" : "";
	}
	return SJ.streamSafe;
};
function isItemSensitive(it){
	if (it.cat === "h_main" || it.cat === "official" || it.cat === "ecchi") return true;
	return SENSITIVE_RE.test(`${it.rawBadge || ""} ${it.badge || ""} ${it.rawName || ""} ${it.evName || ""} ${it.mapName || ""}`);
}
function maskLen(s, maxN){
	const n = Math.max(4, Math.min(maxN || 12, String(s || "").length));
	return "▓".repeat(n);
}
function ensureCss(){
	if (document.getElementById("sj-css")) return;
	const s = document.createElement("style"); s.id = "sj-css"; s.textContent = CSS; document.head.appendChild(s);
}
let _toastTimer = 0;
SJ.toast = function(text){
	ensureCss();
	let t = document.getElementById("sj-toast");
	if (!t) { t = document.createElement("div"); t.id = "sj-toast"; document.body.appendChild(t); }
	t.textContent = text; t.style.opacity = "1";
	clearTimeout(_toastTimer);
	_toastTimer = setTimeout(() => { t.style.opacity = "0"; }, 3800);
};
function stopAll(e){ e.stopPropagation(); }
SJ.isOpen = function(){ return !!document.getElementById("sj-overlay"); };
SJ.close = function(){
	_recordingHotkey = false;
	const o = document.getElementById("sj-overlay");
	if (o) o.remove();
	if (window.Input) Input.clear();
	if (window.TouchInput) TouchInput.clear();
};

let _curWorkspace = "scenes"; // scenes | home | abyss | items | settings
let _curCat = "all";
let _curQuery = "";
let _recordingHotkey = false;

function hasLiveMapData(){
	return !!(window.$gameVariables && window.$gameSwitches && window.$gameParty && window.$gameActors && window.SceneManager && (SceneManager._scene instanceof Scene_Map));
}

SJ.open = async function(initialTab){
	if (initialTab && ["scenes","home","abyss","items","settings"].includes(initialTab)) {
		_curWorkspace = initialTab;
	}
	if (SJ.isOpen()) return;
	ensureCss();
	unlockArtifactEquipRestriction();

	const o = document.createElement("div"); o.id = "sj-overlay";
	for (const ev of ["mousedown","mouseup","mousemove","pointerdown","pointerup","touchstart","touchend","touchmove","wheel","contextmenu","dblclick"]) {
		o.addEventListener(ev, stopAll, { passive: ev.startsWith("touch") || ev === "wheel" ? true : undefined });
	}
	o.addEventListener("click", e => { e.stopPropagation(); if (e.target === o) SJ.close(); });
	const p = document.createElement("div"); p.id = "sj-panel"; o.appendChild(p);
	const RS = window.RecallStage;
	const totalGal = (window.DrillUp && DrillUp.g_SGaA_entries) ? Object.keys(DrillUp.g_SGaA_entries).length : 96;
	p.innerHTML = `
		<h2><span id="sj-title"></span><small id="sj-close-hint" style="font-size:12px;color:#9a92b8"></small></h2>
		<div class="sj-sub" id="sj-sub"></div>
		<div class="sj-row" id="sj-top-row">
			<button data-act="unlock" id="sj-btn-unlock"></button>
			<button data-act="gallery" id="sj-btn-gallery"></button>
			<button data-act="exit" id="sj-btn-exit"></button>
			<button data-act="safe" id="sj-safe-btn"></button>
			<button data-act="lang" id="sj-lang-btn"></button>
			<input id="sj-search" type="text" />
			<button data-act="close" id="sj-btn-close"></button>
		</div>
		<div class="sj-nav" id="sj-nav"></div>
		<div class="sj-tabs" id="sj-tabs"></div>
		<div id="sj-body"></div>`;

	const safeBtn = p.querySelector("#sj-safe-btn");
	const langBtn = p.querySelector("#sj-lang-btn");
	const searchInput = p.querySelector("#sj-search");
	const navEl = p.querySelector("#sj-nav");
	const tabsEl = p.querySelector("#sj-tabs");
	const bodyEl = p.querySelector("#sj-body");

	p.querySelector('[data-act="unlock"]').onclick = () => SJ.unlockGallery(false);
	p.querySelector('[data-act="gallery"]').onclick = () => { SJ.close(); SJ.openGallery(); };
	p.querySelector('[data-act="exit"]').onclick = () => { SJ.close(); SJ.forceExit(); };
	p.querySelector('[data-act="close"]').onclick = () => SJ.close();
	searchInput.value = _curQuery;
	document.body.appendChild(o);

	let items = [];
	async function reloadItems(){
		try { items = await SJ.describe(); } catch (e) { console.warn("[MioStagePass] describe", e); }
	}
	await reloadItems();
	if (!document.getElementById("sj-overlay")) return;

	function syncChromeText(){
		const ui = SJ.ui();
		const closeHint = isMobileEnv() ? ui.closeMob : `${formatHotkeys()} / Esc`;
		p.querySelector("#sj-title").textContent = ui.title;
		p.querySelector("#sj-close-hint").textContent = `MioStagePass v${SJ.version} · ${closeHint}`;
		p.querySelector("#sj-sub").innerHTML = escapeHtml(ui.sub) + (RS && RS.isActive() ? `<br><b style='color:#ff8a8a'>${escapeHtml(ui.activeWarn)}</b>` : "");
		p.querySelector("#sj-btn-unlock").textContent = ui.btnUnlock(totalGal);
		p.querySelector("#sj-btn-gallery").textContent = ui.btnGallery;
		p.querySelector("#sj-btn-exit").textContent = ui.btnExit;
		p.querySelector("#sj-btn-close").textContent = ui.btnClose;
		safeBtn.textContent = SJ.streamSafe ? ui.btnSafeOn : ui.btnSafeOff;
		safeBtn.className = SJ.streamSafe ? "sj-safe-on" : "";
		langBtn.textContent = ui.btnLang(_langPref);
		searchInput.placeholder = SJ.streamSafe ? ui.searchPhSafe : ui.searchPh;
		searchInput.style.display = (_curWorkspace === "scenes") ? "" : "none";
		tabsEl.style.display = (_curWorkspace === "scenes") ? "" : "none";
		const fab = document.getElementById("sj-fab");
		if (fab) fab.textContent = ui.fab;
	}

	function renderNav(){
		const t3 = v3ui();
		navEl.innerHTML = "";
		for (const id of ["scenes", "home", "abyss", "items", "settings"]) {
			const b = document.createElement("button");
			b.className = "sj-nav-btn" + (_curWorkspace === id ? " active" : "");
			b.dataset.ws = id;
			b.textContent = id === "scenes" ? t3.nav.scenes(items.length || 102) : t3.nav[id];
			b.onclick = () => { const changed = _curWorkspace !== id; _curWorkspace = id; _recordingHotkey = false; syncChromeText(); render(); if (changed) bodyEl.scrollTop = 0; };
			navEl.appendChild(b);
		}
	}

	function makeStepper(label, curVal, minV, maxV, step, onChange){
		const row = document.createElement("div");
		row.className = "sj-stat";
		row.innerHTML = `<span class="lbl">${escapeHtml(label)}</span><div class="ctl"><button data-d="-1">−</button><span class="val">${curVal}</span><button data-d="1">+</button></div>`;
		row.querySelector('[data-d="-1"]').onclick = () => { onChange(Math.max(minV, curVal - step)); render(); };
		row.querySelector('[data-d="1"]').onclick = () => { onChange(Math.min(maxV, curVal + step)); render(); };
		return row;
	}

	function renderScenesWorkspace(){
		const ui = SJ.ui();
		const q = _curQuery.trim().toLowerCase();
		const filtered = items.filter(it => {
			if (_curCat !== "all" && it.cat !== _curCat) return false;
			if (!q) return true;
			if (SJ.streamSafe && isItemSensitive(it)) {
				return String(it.badge || "").toLowerCase().includes(q);
			}
			const hay = `${it.searchAll || ""} ${it.badge} ${it.evName || ""} ${it.mapName || ""}`.toLowerCase();
			return hay.includes(q);
		});

		tabsEl.innerHTML = "";
		for (const c of SJ.categories) {
			const cnt = c.id === "all" ? items.length : items.filter(i => i.cat === c.id).length;
			const tb = document.createElement("button");
			tb.className = "sj-tab" + (_curCat === c.id ? " active" : "");
			const dict = SJ.streamSafe ? ui.safeCats : ui.cats;
			const lbl = (dict && dict[c.id]) || c.label;
			tb.textContent = `${lbl} (${cnt})`;
			tb.onclick = () => { _curCat = c.id; render(); };
			tabsEl.appendChild(tb);
		}

		const gridEl = document.createElement("div");
		gridEl.className = "sj-grid";
		gridEl.id = "sj-grid";
		if (!filtered.length) {
			gridEl.innerHTML = `<div style="color:#aaa;padding:16px 4px">${escapeHtml(ui.empty)}</div>`;
		} else {
			let spIdx = 1;
			for (const it of filtered) {
				const b = document.createElement("button");
				b.className = "sj-item" + (it.experimental ? " sj-exp" : "");
				if (SJ.streamSafe && isItemSensitive(it)) {
					const rawBadge = String(it.badge || "");
					const safeBadge = (SENSITIVE_RE.test(rawBadge) || SENSITIVE_RE.test(String(it.rawBadge || "")))
						? ("SP" + String(spIdx++).padStart(2, "0"))
						: rawBadge;
					b.innerHTML = `<b>[${escapeHtml(safeBadge)}]</b><span class="sj-masked">${maskLen(it.evName, 11)}</span><small><span class="sj-masked">${maskLen(it.mapName, 9)}</span></small>`;
				} else {
					b.innerHTML = `<b>[${escapeHtml(it.badge)}]</b>${escapeHtml(it.evName || "")}<small>${escapeHtml(it.mapName || "")}</small>`;
				}
				b.onclick = () => { SJ.close(); setTimeout(() => SJ.play(it.key), 50); };
				gridEl.appendChild(b);
			}
		}
		bodyEl.innerHTML = "";
		bodyEl.appendChild(gridEl);
	}

	function renderHomeWorkspace(){
		const t3 = v3ui();
		bodyEl.innerHTML = "";
		if (!hasLiveMapData()) {
			bodyEl.innerHTML = `<div class="sj-sec" style="text-align:center;padding:28px;color:#ccc">${escapeHtml(t3.needMapBox)}</div>`;
			return;
		}
		if (RS && RS.isActive()) {
			const nb = document.createElement("div");
			nb.className = "sj-note-banner";
			nb.textContent = t3.inRecallNote;
			bodyEl.appendChild(nb);
		}

		// 1. Hearts section
		const secH = document.createElement("div");
		secH.className = "sj-sec";
		const redLv = Math.min(7, Math.max(0, Number($gameVariables.value(15)) || 0));
		const redMaxG = 100 + redLv * 100;
		const redG = Math.max(0, Number($gameVariables.value(17)) || 0);
		const purLv = Math.min(7, Math.max(0, Number($gameVariables.value(18)) || 0));
		const sv = window.$gameSelfVariables;
		const goldLv = sv ? Math.min(7, Math.max(0, Number(sv.value([1, 2, "briberyLevel"])) || 0)) : 0;
		const whiteRaw = sv ? (Number(sv.value([1, 2, "chitsuNaiRyo"])) || 0) : 0;
		const whiteLv = Math.min(7, Math.round(whiteRaw / 15));
		const blackLv = sv ? Math.min(7, Math.max(0, Math.floor(Number(sv.value([1, 2, "darkeningLevel"])) || 0))) : 0;

		const hHead = document.createElement("h3");
		hHead.innerHTML = `<span>${escapeHtml(t3.secHearts)}</span>`;
		const maxBtn = document.createElement("button");
		maxBtn.className = "sj-gold";
		maxBtn.textContent = t3.btnMaxHearts;
		maxBtn.onclick = () => {
			$gameVariables.setValue(15, 7);
			$gameVariables.setValue(18, 7);
			try { $gameParty.leader()?.learnSkill(6); } catch (e) {}
			if (sv) {
				sv.setValue([1, 2, "darkeningLevel"], 0);
				sv.setValue([1, 2, "blackHeart"], 0);
			}
			SJ.refreshHeartsHud();
			render();
		};
		hHead.appendChild(maxBtn);
		secH.appendChild(hHead);

		const hg = document.createElement("div");
		hg.className = "sj-stat-grid";
		hg.appendChild(makeStepper(t3.redHeart, redLv, 0, 7, 1, v => {
			$gameVariables.setValue(15, v);
			if (($gameVariables.value(18) || 0) > v) $gameVariables.setValue(18, v);
			SJ.refreshHeartsHud();
		}));
		hg.appendChild(makeStepper(t3.redGauge, redG, 0, redMaxG, 25, v => {
			$gameVariables.setValue(17, v);
			SJ.refreshHeartsHud();
		}));
		hg.appendChild(makeStepper(t3.purpleHeart, purLv, 0, 7, 1, v => {
			if (($gameVariables.value(15) || 0) < v) $gameVariables.setValue(15, v);
			$gameVariables.setValue(18, v);
			if (v > 0) { try { $gameParty.leader()?.learnSkill(6); } catch (e) {} }
			SJ.refreshHeartsHud();
		}));
		const goldThresholds = [0, 500, 1500, 3500, 7500, 15500, 31500, 63500];
		hg.appendChild(makeStepper(t3.goldHeart, goldLv, 0, 7, 1, v => {
			if (sv) {
				sv.setValue([1, 2, "briberyAmount"], goldThresholds[v] || 0);
				sv.setValue([1, 2, "briberyLevel"], v);
				sv.setValue([1, 2, "goldenHeart"], v);
			}
			SJ.refreshHeartsHud();
		}));
		hg.appendChild(makeStepper(t3.whiteHeart, whiteLv, 0, 7, 1, v => {
			if (sv) {
				sv.setValue([1, 2, "chitsuNaiRyo"], v * 15);
				sv.setValue([1, 2, "whiteHeart"], v);
			}
			SJ.refreshHeartsHud();
		}));
		hg.appendChild(makeStepper(t3.blackHeart, blackLv, 0, 7, 1, v => {
			if (sv) {
				sv.setValue([1, 2, "darkeningLevel"], v);
				sv.setValue([1, 2, "blackHeart"], v);
			}
			SJ.refreshHeartsHud();
		}));
		secH.appendChild(hg);
		bodyEl.appendChild(secH);

		// 2. Daily Stats & Sister Buff States
		const secS = document.createElement("div");
		secS.className = "sj-sec";
		secS.innerHTML = `<h3>${escapeHtml(t3.secStats)}</h3>`;
		const sg = document.createElement("div");
		sg.className = "sj-stat-grid";
		sg.appendChild(makeStepper(t3.sisMood, Math.max(0, Number($gameVariables.value(20)) || 0), 0, 100, 10, v => $gameVariables.setValue(20, v)));
		sg.appendChild(makeStepper(t3.broLust, Math.max(0, Number($gameVariables.value(25)) || 0), 0, 120, 15, v => $gameVariables.setValue(25, v)));
		sg.appendChild(makeStepper(t3.broGuilt, Math.max(0, Number($gameVariables.value(26)) || 0), 0, 100, 10, v => $gameVariables.setValue(26, v)));
		secS.appendChild(sg);

		const sis = $gameActors.actor(2);
		if (sis) {
			const buffRow = document.createElement("div");
			buffRow.className = "sj-btn-wrap";
			buffRow.style.marginTop = "8px";
			for (const [sid, lbl] of [[35, t3.stEstrus], [44, t3.stJoy], [47, t3.stSens]]) {
				const on = !!(sis.isStateAffected && sis.isStateAffected(sid));
				const b = document.createElement("button");
				b.className = on ? "sj-on" : "";
				b.textContent = `${lbl} (${on ? "ON" : "OFF"})`;
				b.onclick = () => {
					if (on) sis.removeState(sid); else sis.addState(sid);
					render();
				};
				buffRow.appendChild(b);
			}
			secS.appendChild(buffRow);
		}
		bodyEl.appendChild(secS);

		// 3. Time & Weather section
		const secTW = document.createElement("div");
		secTW.className = "sj-sec";
		const day = (window.$gameSystem && typeof $gameSystem.day === "function") ? $gameSystem.day() : ($gameVariables.value(63) || 1);
		const hr = (window.$gameSystem && typeof $gameSystem.hour === "function") ? $gameSystem.hour() : ($gameVariables.value(61) || 8);
		const mn = (window.$gameSystem && typeof $gameSystem.minute === "function") ? $gameSystem.minute() : ($gameVariables.value(62) || 0);
		secTW.innerHTML = `<h3><span>${escapeHtml(t3.secTimeWeather)}</span><span style="color:#ffb6d5;font-size:13px">${escapeHtml(t3.curTime(day, hr, mn))}</span></h3>`;
		const twWrap = document.createElement("div");
		twWrap.className = "sj-btn-wrap";
		for (const [lbl, h, m] of [[t3.tMorning, 7, 30], [t3.tNoon, 13, 0], [t3.tEvening, 18, 0], [t3.tNight, 23, 0]]) {
			const b = document.createElement("button");
			b.textContent = lbl;
			b.onclick = () => { SJ.setTimeOfDay(h, m); render(); };
			twWrap.appendChild(b);
		}
		const bMinusH = document.createElement("button"); bMinusH.textContent = "−1h";
		bMinusH.onclick = () => { SJ.setTimeOfDay((hr + 23) % 24, mn); render(); };
		const bPlusH = document.createElement("button"); bPlusH.textContent = "+1h";
		bPlusH.onclick = () => { SJ.setTimeOfDay((hr + 1) % 24, mn); render(); };
		const bFreeze = document.createElement("button");
		bFreeze.className = SJ.timeFrozen ? "sj-on" : "";
		bFreeze.textContent = SJ.timeFrozen ? t3.tFreezeOn : t3.tFreezeOff;
		bFreeze.onclick = () => { SJ.timeFrozen = !SJ.timeFrozen; render(); };
		twWrap.append(bMinusH, bPlusH, bFreeze);
		secTW.appendChild(twWrap);

		const wWrap = document.createElement("div");
		wWrap.className = "sj-btn-wrap";
		wWrap.style.marginTop = "8px";
		const wVal = Number($gameVariables.value(60)) || 0;
		const isHot = !!$gameSwitches.value(123);
		const curW = (wVal === 0 && isHot) ? "hot" : (wVal === 1 ? "cloudy" : (wVal === 2 ? "rainy" : "sunny"));
		for (const [wid, wlbl] of [["sunny", t3.wSunny], ["hot", t3.wHot], ["cloudy", t3.wCloudy], ["rainy", t3.wRainy]]) {
			const b = document.createElement("button");
			b.className = (curW === wid) ? "sj-on" : "";
			b.textContent = wlbl;
			b.onclick = () => { SJ.setWeatherMode(wid); render(); };
			wWrap.appendChild(b);
		}
		secTW.appendChild(wWrap);
		bodyEl.appendChild(secTW);

		// 4. ZAKO Cleanser section
		const secZ = document.createElement("div");
		secZ.className = "sj-sec";
		const dirty = SJ.isZakoDetected();
		secZ.innerHTML = `<h3><span>${escapeHtml(t3.secZako)}</span><span style="color:${dirty ? '#ff8fa8' : '#68f2b8'}">${escapeHtml(dirty ? t3.zakoDirtyState : t3.zakoCleanState)}</span></h3>`;
		const zBtn = document.createElement("button");
		zBtn.className = dirty ? "sj-warn" : "sj-on";
		zBtn.textContent = t3.btnCleanZako;
		zBtn.onclick = () => { SJ.cleanseZako(false); render(); };
		secZ.appendChild(zBtn);
		bodyEl.appendChild(secZ);
	}

	function renderAbyssWorkspace(){
		const t3 = v3ui();
		bodyEl.innerHTML = "";
		if (!hasLiveMapData()) {
			bodyEl.innerHTML = `<div class="sj-sec" style="text-align:center;padding:28px;color:#ccc">${escapeHtml(t3.needMapBox)}</div>`;
			return;
		}

		// 1. God Mode & No-Clip
		const secA = document.createElement("div");
		secA.className = "sj-sec";
		secA.innerHTML = `<h3>${escapeHtml(t3.secAbyssCore)}</h3>`;
		const row1 = document.createElement("div");
		row1.className = "sj-stat-grid";

		const mkToggleCard = (on, onTxt, offTxt, desc, fn) => {
			const card = document.createElement("div");
			card.className = "sj-stat";
			card.style.padding = "10px 12px";
			card.innerHTML = `<div><div style="font-weight:bold;font-size:13.5px;color:#fff">${escapeHtml(on ? onTxt : offTxt)}</div><div style="font-size:11.5px;color:#aaa;margin-top:3px">${escapeHtml(desc)}</div></div>`;
			const b = document.createElement("button");
			b.className = on ? "sj-on" : "";
			b.textContent = on ? "ON" : "OFF";
			b.onclick = () => { fn(); render(); };
			card.appendChild(b);
			return card;
		};
		row1.appendChild(mkToggleCard(SJ.godMode, t3.godOn, t3.godOff, t3.godDesc, () => {
			SJ.godMode = !SJ.godMode;
			if (SJ.godMode) { try { $gameActors.actor(1)?.recoverAll(); } catch (e) {} }
		}));
		row1.appendChild(mkToggleCard(SJ.noClip, t3.noclipOn, t3.noclipOff, t3.noclipDesc, () => {
			SJ.noClip = !SJ.noClip;
		}));
		secA.appendChild(row1);
		bodyEl.appendChild(secA);

		// 2. Game Speed & Move Speed
		const secSp = document.createElement("div");
		secSp.className = "sj-sec";
		secSp.innerHTML = `<h3>${escapeHtml(t3.secSpeed)}</h3>`;
		const spWrap = document.createElement("div");
		spWrap.className = "sj-btn-wrap";
		const spLbl = document.createElement("span");
		spLbl.style.cssText = "font-size:13px;color:#ccc;margin-right:4px";
		spLbl.textContent = t3.gameSpeedLbl + ":";
		spWrap.appendChild(spLbl);
		for (const mul of [1, 1.5, 2, 3]) {
			const b = document.createElement("button");
			b.className = (SJ.gameSpeed === mul) ? "sj-on" : "";
			b.textContent = `${mul}x`;
			b.onclick = () => { SJ.gameSpeed = mul; render(); };
			spWrap.appendChild(b);
		}
		const mvLbl = document.createElement("span");
		mvLbl.style.cssText = "font-size:13px;color:#ccc;margin:0 4px 0 16px";
		mvLbl.textContent = t3.moveSpeedLbl + ":";
		spWrap.appendChild(mvLbl);
		for (const [ms, mlbl] of [[0, t3.msDefault], [5, t3.msFast], [6, t3.msUltra]]) {
			const b = document.createElement("button");
			b.className = (SJ.moveSpeedOverride === ms) ? "sj-on" : "";
			b.textContent = mlbl;
			b.onclick = () => { SJ.moveSpeedOverride = ms; render(); };
			spWrap.appendChild(b);
		}
		secSp.appendChild(spWrap);
		bodyEl.appendChild(secSp);

		// 3. Recovery & Safe Abyss Return
		const secAct = document.createElement("div");
		secAct.className = "sj-sec";
		secAct.innerHTML = `<h3>${escapeHtml(t3.secAbyssAct)}</h3>`;
		const actWrap = document.createElement("div");
		actWrap.className = "sj-btn-wrap";

		const bHeal = document.createElement("button");
		bHeal.className = "sj-on";
		bHeal.textContent = t3.btnFullHeal;
		bHeal.onclick = () => { SJ.fullHealAndCleanse(); render(); };

		const a1 = $gameActors.actor(1);
		const hasGlow = !!(a1 && a1.isStateAffected && a1.isStateAffected(13));
		const bGlow = document.createElement("button");
		bGlow.className = hasGlow ? "sj-gold" : "";
		bGlow.textContent = `${t3.btnGlowCurse} (${hasGlow ? "ON" : "OFF"})`;
		bGlow.onclick = () => {
			if (a1) { if (hasGlow) a1.removeState(13); else a1.addState(13); }
			render();
		};

		const bHome = document.createElement("button");
		bHome.className = "sj-gold";
		bHome.textContent = t3.btnSafeHome;
		bHome.onclick = () => SJ.safeReturnFromAbyss();

		actWrap.append(bHeal, bHome, bGlow);
		secAct.appendChild(actWrap);
		bodyEl.appendChild(secAct);
	}

	function renderItemsWorkspace(){
		const t3 = v3ui();
		bodyEl.innerHTML = "";
		if (!hasLiveMapData()) {
			bodyEl.innerHTML = `<div class="sj-sec" style="text-align:center;padding:28px;color:#ccc">${escapeHtml(t3.needMapBox)}</div>`;
			return;
		}
		if (RS && RS.isActive()) {
			const nb = document.createElement("div");
			nb.className = "sj-note-banner";
			nb.textContent = t3.inRecallNote;
			bodyEl.appendChild(nb);
		}

		// 1. Gold & Bulk Packs
		const secG = document.createElement("div");
		secG.className = "sj-sec";
		secG.innerHTML = `<h3><span>${escapeHtml(t3.secGold)}</span><span style="color:#ffd27a">${escapeHtml(t3.curGold($gameParty.gold()))}</span></h3>`;
		const gWrap = document.createElement("div");
		gWrap.className = "sj-btn-wrap";

		const mkBtn = (txt, cls, fn) => {
			const b = document.createElement("button");
			if (cls) b.className = cls;
			b.textContent = txt;
			b.onclick = () => { fn(); render(); };
			return b;
		};
		gWrap.appendChild(mkBtn(t3.btnGold10k, "sj-gold", () => $gameParty.gainGold(10000)));
		gWrap.appendChild(mkBtn(t3.btnGold100k, "sj-gold", () => $gameParty.gainGold(100000)));
		gWrap.appendChild(mkBtn(t3.btnGoldZero, "", () => $gameParty.loseGold($gameParty.gold())));
		gWrap.appendChild(mkBtn(t3.btnAllKeyItems, "sj-on", () => {
			for (const entry of KEY_SUPPLY_LIST) {
				const obj = entry.kind === "armor" ? ($dataArmors && $dataArmors[entry.id]) : ($dataItems && $dataItems[entry.id]);
				if (obj && !$gameParty.hasItem(obj, true)) $gameParty.gainItem(obj, 1, false);
			}
			SJ.toast(t3.toastPackDone);
		}));
		gWrap.appendChild(mkBtn(t3.btnAllIngredients, "", () => {
			if (window.$dataItems) {
				for (let iid = 86; iid <= 175; iid++) {
					const it = $dataItems[iid];
					if (it && it.itypeId === 2 && it.name && iid !== 139) {
						$gameParty.gainItem(it, 10);
					}
				}
			}
			SJ.toast(t3.toastPackDone);
		}));
		gWrap.appendChild(mkBtn(t3.btnAllMaterials, "", () => {
			if ($dataItems[20]) $gameParty.gainItem($dataItems[20], 10);
			if ($dataItems[312]) $gameParty.gainItem($dataItems[312], 50);
			SJ.toast(t3.toastPackDone);
		}));
		secG.appendChild(gWrap);
		bodyEl.appendChild(secG);

		// 2. Individual Key Story Items & Outfits
		const secK = document.createElement("div");
		secK.className = "sj-sec";
		secK.innerHTML = `<h3>${escapeHtml(t3.secKeyList)}</h3>`;
		const kGrid = document.createElement("div");
		kGrid.className = "sj-supply-grid";
		for (const entry of KEY_SUPPLY_LIST) {
			const isArm = entry.kind === "armor";
			const obj = isArm ? ($dataArmors && $dataArmors[entry.id]) : ($dataItems && $dataItems[entry.id]);
			if (!obj) continue;
			const nm = isArm ? getLocalizedArmorName(entry.id) : getLocalizedItemName(entry.id, entry.fb);
			let cnt = $gameParty.numItems(obj);
			if (isArm && cnt === 0 && window.DataManager && Array.isArray(DataManager._independentArmors)) {
				cnt = DataManager._independentArmors.filter(a => a && a.baseItemId === entry.id && $gameParty.hasItem(a, true)).length;
			}
			const b = document.createElement("button");
			b.className = "sj-supply-btn";
			const isMask = SJ.streamSafe && SENSITIVE_RE.test(nm);
			b.innerHTML = isMask
				? `<span class="sj-masked">${escapeHtml(maskLen(nm, 8))}</span><em>×${cnt}</em>`
				: `<span>${escapeHtml(nm)}</span><em>×${cnt}</em>`;
			b.onclick = () => {
				$gameParty.gainItem(obj, 1, false);
				SJ.toast(t3.toastAdded(nm, 1));
				render();
			};
			kGrid.appendChild(b);
		}
		secK.appendChild(kGrid);
		bodyEl.appendChild(secK);

		// 3. 6 Secret Official-Cheat Artifacts (Zero ZAKO!)
		const secArt = document.createElement("div");
		secArt.className = "sj-sec";
		const artHead = document.createElement("h3");
		artHead.innerHTML = `<span>${escapeHtml(t3.secArtifacts)}</span>`;
		const allArtBtn = document.createElement("button");
		allArtBtn.className = "sj-gold";
		allArtBtn.textContent = t3.btnAllArtifacts;
		allArtBtn.onclick = () => {
			for (const aid of SECRET_ARTIFACT_IDS) SJ.grantSecretArtifact(aid, true);
			SJ.toast(t3.toastPackDone);
			render();
		};
		artHead.appendChild(allArtBtn);
		secArt.appendChild(artHead);

		const aGrid = document.createElement("div");
		aGrid.className = "sj-supply-grid";
		for (const aid of SECRET_ARTIFACT_IDS) {
			const owned = SJ.hasSecretArtifact(aid);
			const nm = getLocalizedArmorName(aid);
			const b = document.createElement("button");
			b.className = "sj-supply-btn" + (owned ? " sj-on" : "");
			b.innerHTML = `<span>👑 ${escapeHtml(nm)}</span><em>${owned ? "✓" : "+1"}</em>`;
			b.onclick = () => { SJ.grantSecretArtifact(aid, false); render(); };
			aGrid.appendChild(b);
		}
		secArt.appendChild(aGrid);
		bodyEl.appendChild(secArt);
	}

	function renderSettingsWorkspace(){
		const t3 = v3ui();
		bodyEl.innerHTML = "";

		// 1. Anywhere Save & Load
		const secSL = document.createElement("div");
		secSL.className = "sj-sec";
		secSL.innerHTML = `<h3>${escapeHtml(t3.secSaveLoad)}</h3>`;
		const slWrap = document.createElement("div");
		slWrap.className = "sj-btn-wrap";

		const bSave = document.createElement("button");
		bSave.className = "sj-on";
		bSave.textContent = t3.btnOpenSave;
		bSave.onclick = () => {
			if (!hasLiveMapData()) { SJ.toast(SJ.ui().toastNeedMap); return; }
			if (RS && RS.isActive()) { SJ.toast(t3.saveBlockedRecall); return; }
			SJ.close();
			if (window.Scene_Save) SceneManager.push(Scene_Save);
		};
		const bLoad = document.createElement("button");
		bLoad.className = "sj-gold";
		bLoad.textContent = t3.btnOpenLoad;
		bLoad.onclick = () => {
			if (RS && RS.isActive()) { SJ.toast(SJ.ui().toastInRecall); return; }
			SJ.close();
			if (window.Scene_Load) SceneManager.push(Scene_Load);
		};
		slWrap.append(bSave, bLoad);
		secSL.appendChild(slWrap);
		bodyEl.appendChild(secSL);

		// 2. Custom Hotkey Recorder
		const secHK = document.createElement("div");
		secHK.className = "sj-sec";
		secHK.innerHTML = `<h3><span>${escapeHtml(t3.secHotkey)}</span><span style="color:#ffb6d5">${escapeHtml(t3.curHotkey(formatHotkeys()))}</span></h3>`;
		const hkWrap = document.createElement("div");
		hkWrap.className = "sj-btn-wrap";

		const bRec = document.createElement("button");
		bRec.className = _recordingHotkey ? "sj-warn" : "";
		bRec.textContent = _recordingHotkey ? t3.btnRecWaiting : t3.btnRecHotkey;
		bRec.onclick = () => { _recordingHotkey = !_recordingHotkey; syncChromeText(); render(); };

		const bResetHK = document.createElement("button");
		bResetHK.textContent = t3.btnResetHotkey;
		bResetHK.onclick = () => {
			_recordingHotkey = false;
			SJ.hotkeys = DEFAULT_HOTKEYS.map(x => ({ ...x }));
			try { localStorage.removeItem("sj_custom_hotkeys"); } catch (e) {}
			syncChromeText();
			render();
		};
		hkWrap.append(bRec, bResetHK);
		secHK.appendChild(hkWrap);
		bodyEl.appendChild(secHK);

		// 3. Floating Capsule Settings
		const secFab = document.createElement("div");
		secFab.className = "sj-sec";
		secFab.innerHTML = `<h3>${escapeHtml(t3.secFab)}</h3>`;
		const fWrap = document.createElement("div");
		fWrap.className = "sj-btn-wrap";

		const addGroup = (title, opts, cur, onPick) => {
			const sp = document.createElement("span");
			sp.style.cssText = "font-size:12.5px;color:#bbb;margin-right:3px";
			sp.textContent = title + ":";
			fWrap.appendChild(sp);
			for (const [val, lbl] of opts) {
				const b = document.createElement("button");
				b.className = (cur === val) ? "sj-on" : "";
				b.textContent = lbl;
				b.onclick = () => { onPick(val); saveFabCfg(); render(); };
				fWrap.appendChild(b);
			}
		};
		addGroup(t3.fabModeLbl, [["auto", t3.fabAuto], ["always", t3.fabAlways], ["hide", t3.fabHide]], _fabCfg.mode, v => _fabCfg.mode = v);
		addGroup(t3.fabSizeLbl, [[0.85, "85%"], [1, "100%"], [1.2, "120%"]], _fabCfg.scale, v => _fabCfg.scale = v);
		addGroup(t3.fabOpacLbl, [[0.45, "45%"], [0.82, "80%"], [0.96, "96%"]], _fabCfg.opacity, v => _fabCfg.opacity = v);

		const bResetFab = document.createElement("button");
		bResetFab.textContent = t3.btnResetFabPos;
		bResetFab.onclick = () => {
			try { localStorage.removeItem("sj_fab_pos"); } catch (e) {}
			const fab = document.getElementById("sj-fab");
			if (fab) fab.remove();
			SJ.syncMobileButton();
		};
		fWrap.appendChild(bResetFab);
		secFab.appendChild(fWrap);
		bodyEl.appendChild(secFab);
	}

	function render(){
		renderNav();
		if (_curWorkspace === "scenes") renderScenesWorkspace();
		else if (_curWorkspace === "home") renderHomeWorkspace();
		else if (_curWorkspace === "abyss") renderAbyssWorkspace();
		else if (_curWorkspace === "items") renderItemsWorkspace();
		else if (_curWorkspace === "settings") renderSettingsWorkspace();
	}

	safeBtn.onclick = () => { SJ.setStreamSafe(!SJ.streamSafe); syncChromeText(); render(); };
	langBtn.onclick = async () => { SJ.cycleLang(); syncChromeText(); await reloadItems(); render(); };
	searchInput.oninput = () => { _curQuery = searchInput.value; render(); };

	// Expose live re-render hook for hotkey recorder
	o._rerender = () => { syncChromeText(); render(); };
	syncChromeText();
	render();
};

function escapeHtml(s){ return String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c])); }

function matchHotkey(e){
	return SJ.hotkeys.some(h =>
		(e.key === h.key || String(e.key).toLowerCase() === String(h.key).toLowerCase()) &&
		!!h.ctrl === !!e.ctrlKey &&
		!!h.alt === !!e.altKey &&
		!!h.shift === !!e.shiftKey
	);
}
document.addEventListener("keydown", e => {
	if (_recordingHotkey && SJ.isOpen()) {
		e.preventDefault(); e.stopImmediatePropagation();
		if (["Control", "Shift", "Alt", "Meta"].includes(e.key)) return;
		if (e.key === "Escape") {
			_recordingHotkey = false;
		} else {
			SJ.hotkeys = [{ key: e.key, ctrl: !!e.ctrlKey, alt: !!e.altKey, shift: !!e.shiftKey }];
			try { localStorage.setItem("sj_custom_hotkeys", JSON.stringify(SJ.hotkeys)); } catch (_) {}
			_recordingHotkey = false;
		}
		const ov = document.getElementById("sj-overlay");
		if (ov && ov._rerender) ov._rerender();
		return;
	}
	if (matchHotkey(e)) {
		e.preventDefault(); e.stopImmediatePropagation();
		if (SJ.isOpen()) SJ.close(); else SJ.open();
		return;
	}
	if (SJ.isOpen()) {
		if (e.key === "Escape") { e.preventDefault(); SJ.close(); }
		e.stopImmediatePropagation();
	}
}, true);
document.addEventListener("keyup", e => { if (SJ.isOpen() || matchHotkey(e)) e.stopImmediatePropagation(); }, true);

//------------------------------------------------------------------------------
// 安卓 / 移动端 / 桌面可选悬浮胶囊 + 三指轻触手势
//------------------------------------------------------------------------------
function isMobileEnv(){
	try {
		if (window.Utils && typeof Utils.isMobileDevice === "function" && Utils.isMobileDevice()) return true;
	} catch (e) {}
	return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "");
}

document.addEventListener("touchstart", e => {
	if (e.touches && e.touches.length >= 3) {
		e.preventDefault(); e.stopImmediatePropagation();
		if (SJ.isOpen()) SJ.close(); else SJ.open();
	}
}, { capture: true, passive: false });

SJ.installMobileButton = function(){
	let fab = document.getElementById("sj-fab");
	if (!fab) {
		ensureCss();
		fab = document.createElement("div");
		fab.id = "sj-fab";
		fab.textContent = SJ.ui().fab;
		try {
			const savedPos = JSON.parse(localStorage.getItem("sj_fab_pos") || "null");
			if (savedPos && Number.isFinite(savedPos.x) && Number.isFinite(savedPos.y)) {
				fab.style.right = "auto";
				fab.style.left = Math.max(4, Math.min(window.innerWidth - 90, savedPos.x)) + "px";
				fab.style.top = Math.max(4, Math.min(window.innerHeight - 36, savedPos.y)) + "px";
			}
		} catch (e) {}

		let dragging = false, moved = false, sx = 0, sy = 0, ox = 0, oy = 0;
		fab.addEventListener("pointerdown", e => {
			e.stopPropagation(); e.preventDefault();
			dragging = true; moved = false;
			const r = fab.getBoundingClientRect();
			sx = e.clientX; sy = e.clientY; ox = r.left; oy = r.top;
			try { fab.setPointerCapture(e.pointerId); } catch (_) {}
		});
		fab.addEventListener("pointermove", e => {
			if (!dragging) return;
			e.stopPropagation(); e.preventDefault();
			const dx = e.clientX - sx, dy = e.clientY - sy;
			if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved = true;
			if (moved) {
				const nx = Math.max(4, Math.min(window.innerWidth - fab.offsetWidth - 4, ox + dx));
				const ny = Math.max(4, Math.min(window.innerHeight - fab.offsetHeight - 4, oy + dy));
				fab.style.right = "auto";
				fab.style.left = nx + "px";
				fab.style.top = ny + "px";
			}
		});
		fab.addEventListener("pointerup", e => {
			if (!dragging) return;
			e.stopPropagation(); e.preventDefault();
			dragging = false;
			if (moved) {
				try {
					const r = fab.getBoundingClientRect();
					localStorage.setItem("sj_fab_pos", JSON.stringify({ x: Math.round(r.left), y: Math.round(r.top) }));
				} catch (_) {}
			} else {
				if (SJ.isOpen()) SJ.close(); else SJ.open();
			}
		});
		for (const ev of ["mousedown","mouseup","touchstart","touchend","touchmove","click"]) {
			fab.addEventListener(ev, stopAll, { passive: ev.startsWith("touch") ? true : undefined });
		}
		document.body.appendChild(fab);
	}
	fab.style.transform = `scale(${_fabCfg.scale || 1})`;
	fab.style.opacity = String(_fabCfg.opacity || 0.82);
	fab.textContent = SJ.ui().fab;
	return fab;
};

SJ.syncMobileButton = function(){
	const shouldShow = (_fabCfg.mode === "always") || (_fabCfg.mode === "auto" && isMobileEnv());
	if (shouldShow) {
		if (document.body) SJ.installMobileButton();
	} else {
		const fab = document.getElementById("sj-fab");
		if (fab) fab.remove();
	}
};

if (document.body) SJ.syncMobileButton();
else window.addEventListener("DOMContentLoaded", () => SJ.syncMobileButton());

registerExperimental();
unlockArtifactEquipRestriction();
console.log("[MioStagePass] v" + SJ.version + " loaded: 102 Sandbox Scenes + Home/Abyss/Items/Save QoL Suite ready.");
}

// 同时兼容 plugins.js 同步加载与 index.html 延迟挂载（后者在安卓端可免受游戏内在线热更新覆盖 plugins.js）
if (typeof Game_Player !== "undefined" && typeof Game_Interpreter !== "undefined" && window.RecallStage) {
	bootSceneJump();
} else {
	const _sjBootTimer = setInterval(() => {
		if (typeof Game_Player !== "undefined" && typeof Game_Interpreter !== "undefined" && window.RecallStage) {
			clearInterval(_sjBootTimer);
			bootSceneJump();
		}
	}, 80);
}
})();
