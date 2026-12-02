import { ARCHETYPE_LABELS, getTerm } from "./core/terminology.mjs";

const LANGUAGE_STORAGE_KEY = "d2_armor_page_language_v1";
const LANGUAGE_META = Object.freeze({
  "zh-chs": { htmlLang: "zh-CN" },
  "zh-cht": { htmlLang: "zh-Hant" },
  en: { htmlLang: "en" },
});

const STAT_KEYS = Object.freeze(["health", "melee", "grenade", "super", "class", "weapons"]);
const STAT_COLORS = Object.freeze({
  health: "#ff6b6b",
  melee: "#5dbaf5",
  grenade: "#5dfc9e",
  super: "#ffe566",
  class: "#c97df5",
  weapons: "#f4b53d",
});

const COPY = Object.freeze({
  "zh-chs": {
    documentTitle: "命运2 T5配装求解器",
    description: "命运2 Armor 3.0 六维属性配装求解器：在线零安装使用，或下载完全离线、数据不出本机的版本。",
    skipToContent: "跳到主要内容",
    brandHome: "命运2 T5配装求解器首页",
    brandName: "命运2 配装求解器",
    headerNavLabel: "页面导航",
    guideLink: "使用说明",
    friendSiteName: "Destiny 2 中文资料台",
    languageLabel: "网页语言",
    freeNotice: "本工具完全免费",
    fraudNotice: "如果你付费购买，说明你被骗了。",
    heroTitle: "六维属性整数求解，零废料构造完美配装",
    heroLead: `将 Armor 3.0 六维目标、碎片、${getTerm("tuningMod", "zh-chs")}与${getTerm("armorSetBonus", "zh-chs")}统一建模。全部计算在浏览器或本机完成，零账号、零上传。`,
    routeTitle: "选择使用方式",
    onlineLabel: "推荐 / 在线",
    onlineTitle: "在线使用",
    onlineState: "零安装",
    onlineBrief: "Bungie OAuth 实时同步与游戏内直装，或导入 DIM CSV。",
    openApp: "进入在线求解器",
    openDevelopmentApp: "进入开发测试版",
    offlineLabel: "隐私 / 本地",
    offlineTitle: "下载离线版",
    offlineState: "无服务器",
    offlineBrief: "Windows 安装包 · 零外部 CDN · 数据 100% 留在本机。",
    downloadRelease: "下载 Windows 离线安装包",
    actionsBuild: "Actions 抢先构建",
    capabilitiesLabel: "核心能力",
    capabilityOne: "导入 DIM CSV 或通过 Bungie 登录读取库存",
    capabilityTwo: `计算 5 件护甲、${getTerm("armorSetBonus", "zh-chs")}约束与${getTerm("tuningMod", "zh-chs")}`,
    capabilityThree: "明确显示可达性、属性缺口与待刷装备",
    demoTitle: "S29 真实流派矩阵",
    demoSource: "需求源自 Starside",
    demoTabsLabel: "S29 流派预设",
    presetCuirass: "陨星胸甲",
    presetCuirassSub: "泰坦 · 电弧 · 突袭/地牢",
    presetRelativism: "棱镜光剑猎",
    presetRelativismSub: "猎人 · 棱镜 · 宗师/终极",
    presetAssembler: "光焰之井汇编器战靴",
    presetAssemblerSub: "术士 · 烈日 · 突袭/地牢",
    presetRadiant: "光辉跳舞机",
    presetRadiantSub: "猎人 · 棱镜 · 突袭/地牢",
    statsLabel: "六维属性",
    statHealth: getTerm("health", "zh-chs"),
    statMelee: getTerm("melee", "zh-chs"),
    statGrenade: getTerm("grenade", "zh-chs"),
    statSuper: getTerm("super", "zh-chs"),
    statClass: getTerm("class", "zh-chs"),
    statWeapons: getTerm("weapons", "zh-chs"),
    demoPiecesTitle: "五件护甲实算分配",
    demoPiecesLabel: "五件护甲示例",
    demoOpenLink: "进入工作台求解",
    matrixTitle: "在线使用与本地离线对照",
    matrixDescription: "在线版与离线版运行同一套 Solver V3.1 引擎与 Armor 3.0 规则，按使用环境选择入口。",
    matrixOnlineTitle: "在线网页版",
    matrixOfflineTitle: "Windows 离线桌面版",
    specInventory: "库存来源",
    specEquip: "游戏内应用",
    specBoundary: "数据边界",
    specSetup: "启动方式",
    specNetwork: "网络与 CDN",
    specRequirement: "运行要求",
    specSteps: "三步启用",
    specOnlineInventory: "Bungie OAuth 同步 + DIM CSV",
    specOnlineEquip: "支持预检并直装，或导出 DIM",
    specOnlineBoundary: "仅在当前浏览器本地运算，不上传方案",
    specOnlineSetup: "现代浏览器直接打开，零安装即用",
    specOfflineInventory: "DIM CSV 本地导入，不提供 Bungie 登录",
    specOfflineNetwork: "无需服务器与外部 CDN，100% 离线运行",
    specOfflineRequirement: "Windows 10/11 x64，需已安装 WebView2",
    stepDownload: "下载 Windows 安装包",
    stepInstall: "双击运行安装程序",
    stepLaunch: "从开始菜单启动",
    previewTitle: "最新 V3.1 真实应用界面",
    previewDescription: "支持从零求解、优化现有配装、可达范围、刷取清单、方案保存与 DIM / Bungie 直装。",
    shotTabsLabel: "界面视图切换",
    shotResult: "求解结果",
    shotInput: "条件输入",
    screenshotAlt: "命运2 T5配装求解器的真实 V3.1 应用界面",
    screenshotCaption: "真实 V3.1 工作台截屏",
    trustGridTitle: "可信，来自可验证的边界",
    privacyTitle: "数据留在浏览器",
    privacyDescription: "目标属性、DIM 清单与保存方案不发送到项目服务器；离线版运行时完全不依赖服务器。",
    staticTitle: "没有后端账户",
    staticDescription: "应用是静态浏览器程序。在线登录由 Bungie OAuth 完成，项目不建立自己的账号系统。",
    openTitle: "源码与构建公开",
    openDescription: "源代码、Release 与每次推送的 Actions 构建记录都可在 GitHub 检查。",
    footerProduct: "命运2 T5配装求解器",
    footerMaintainer: "维护者 MIGO-OvO",
    footerOriginal: "致谢原版作者 liheng-Huang",
    footerGroup: "反馈群 1104108070",
    languageChanged: "网页语言已切换为简体中文",
  },
  "zh-cht": {
    documentTitle: "天命2 T5配裝求解器",
    description: "天命2 Armor 3.0 六維數值配裝求解器：線上免安裝使用，或下載完全離線、資料不離開本機的版本。",
    skipToContent: "跳至主要內容",
    brandHome: "天命2 T5配裝求解器首頁",
    brandName: "天命2 配裝求解器",
    headerNavLabel: "頁面導覽",
    guideLink: "使用說明",
    friendSiteName: "Destiny 2 中文資料台",
    languageLabel: "網頁語言",
    freeNotice: "本工具完全免費",
    fraudNotice: "如果你付費購買，代表你受騙了。",
    heroTitle: "六維數值整數求解，零廢料建構完美配裝",
    heroLead: `將 Armor 3.0 六維目標、碎片、${getTerm("tuningMod", "zh-cht")}與${getTerm("armorSetBonus", "zh-cht")}統一建模。運算於瀏覽器或本機完成，零帳號、零上傳。`,
    routeTitle: "選擇使用方式",
    onlineLabel: "推薦 / 線上",
    onlineTitle: "線上使用",
    onlineState: "免安裝",
    onlineBrief: "Bungie OAuth 即時同步與遊戲內直接裝備，或匯入 DIM CSV。",
    openApp: "進入線上求解器",
    openDevelopmentApp: "進入開發測試版",
    offlineLabel: "隱私 / 本機",
    offlineTitle: "下載離線版",
    offlineState: "無伺服器",
    offlineBrief: "Windows 安裝檔 · 零外部 CDN · 資料 100% 留在本機。",
    downloadRelease: "下載 Windows 離線安裝檔",
    actionsBuild: "Actions 搶先建置",
    capabilitiesLabel: "核心能力",
    capabilityOne: "匯入 DIM CSV 或透過 Bungie 登入讀取庫存",
    capabilityTwo: `計算 5 件防具、${getTerm("armorSetBonus", "zh-cht")}限制與${getTerm("tuningMod", "zh-cht")}`,
    capabilityThree: "清楚顯示可達性、數值缺口與待取得裝備",
    demoTitle: "S29 真實流派矩陣",
    demoSource: "需求源自 Starside",
    demoTabsLabel: "S29 流派預設",
    presetCuirass: "隕星胸甲",
    presetCuirassSub: "泰坦 · 電弧 · 掠奪/地城",
    presetRelativism: "稜鏡光劍獵",
    presetRelativismSub: "獵人 · 稜鏡 · 宗師/終極",
    presetAssembler: "光焰之井組裝者戰靴",
    presetAssemblerSub: "術士 · 烈日 · 掠奪/地城",
    presetRadiant: "光輝舞靴",
    presetRadiantSub: "獵人 · 稜鏡 · 掠奪/地城",
    statsLabel: "六維數值",
    statHealth: getTerm("health", "zh-cht"),
    statMelee: getTerm("melee", "zh-cht"),
    statGrenade: getTerm("grenade", "zh-cht"),
    statSuper: getTerm("super", "zh-cht"),
    statClass: getTerm("class", "zh-cht"),
    statWeapons: getTerm("weapons", "zh-cht"),
    demoPiecesTitle: "五件防具實算分配",
    demoPiecesLabel: "五件防具範例",
    demoOpenLink: "進入工作台求解",
    matrixTitle: "線上使用與本機離線對照",
    matrixDescription: "線上版與離線版執行同一套 Solver V3.1 引擎與 Armor 3.0 規則，依使用環境選擇入口。",
    matrixOnlineTitle: "線上網頁版",
    matrixOfflineTitle: "Windows 離線桌面版",
    specInventory: "庫存來源",
    specEquip: "遊戲內套用",
    specBoundary: "資料邊界",
    specSetup: "啟動方式",
    specNetwork: "網路與 CDN",
    specRequirement: "執行需求",
    specSteps: "三步啟用",
    specOnlineInventory: "Bungie OAuth 同步 + DIM CSV",
    specOnlineEquip: "支援預檢並直接裝備，或匯出 DIM",
    specOnlineBoundary: "僅在目前瀏覽器本機運算，不上傳配裝",
    specOnlineSetup: "現代瀏覽器直接開啟，免安裝即用",
    specOfflineInventory: "DIM CSV 本機匯入，不提供 Bungie 登入",
    specOfflineNetwork: "無需伺服器與外部 CDN，100% 離線執行",
    specOfflineRequirement: "Windows 10/11 x64，需已安裝 WebView2",
    stepDownload: "下載 Windows 安裝檔",
    stepInstall: "雙擊執行安裝程式",
    stepLaunch: "從開始功能表啟動",
    previewTitle: "最新 V3.1 真實應用介面",
    previewDescription: "支援從零求解、優化現有配裝、可達範圍、農裝清單、方案儲存與 DIM / Bungie 直裝。",
    shotTabsLabel: "介面檢視切換",
    shotResult: "求解結果",
    shotInput: "條件輸入",
    screenshotAlt: "天命2 T5配裝求解器的真實 V3.1 應用介面",
    screenshotCaption: "真實 V3.1 工作台截圖",
    trustGridTitle: "可信，來自可驗證的邊界",
    privacyTitle: "資料留在瀏覽器",
    privacyDescription: "目標數值、DIM 清單與已儲存配裝不會傳送到專案伺服器；離線版執行時完全不依賴伺服器。",
    staticTitle: "沒有後端帳號",
    staticDescription: "應用程式是靜態瀏覽器程式。線上登入由 Bungie OAuth 完成，專案不建立自己的帳號系統。",
    openTitle: "原始碼與建置公開",
    openDescription: "原始碼、Release 與每次推送的 Actions 建置紀錄都可在 GitHub 查驗。",
    footerProduct: "天命2 T5配裝求解器",
    footerMaintainer: "維護者 MIGO-OvO",
    footerOriginal: "感謝原版作者 liheng-Huang",
    footerGroup: "回饋群 1104108070",
    languageChanged: "網頁語言已切換為繁體中文",
  },
  en: {
    documentTitle: "Destiny 2 T5 Armor Solver",
    description: "A Destiny 2 Armor 3.0 loadout solver. Use it online with no setup, or download a fully offline build that keeps data on your device.",
    skipToContent: "Skip to main content",
    brandHome: "Destiny 2 T5 Armor Solver home",
    brandName: "Destiny 2 Armor Solver",
    headerNavLabel: "Site navigation",
    guideLink: "User guide",
    friendSiteName: "Destiny 2 Chinese Database",
    languageLabel: "Page language",
    freeNotice: "This tool is completely free",
    fraudNotice: "If you paid for it, you were scammed.",
    heroTitle: "Exact armor stat solving, engineered with zero wasted points",
    heroLead: "Model Armor 3.0 stat targets, Fragments, Tuning Mods, and Armor Set Bonuses together. Everything computes locally with no account or uploads.",
    routeTitle: "Choose how to use it",
    onlineLabel: "Recommended / Online",
    onlineTitle: "Use online",
    onlineState: "No setup",
    onlineBrief: "Bungie OAuth live sync and direct equip, or local DIM CSV import.",
    openApp: "Open the online solver",
    openDevelopmentApp: "Open development preview",
    offlineLabel: "Private / Local",
    offlineTitle: "Download offline",
    offlineState: "No server",
    offlineBrief: "Windows installer · zero CDN · data stays 100% on your PC.",
    downloadRelease: "Download Windows installer",
    actionsBuild: "Actions preview build",
    capabilitiesLabel: "Core capabilities",
    capabilityOne: "Import a DIM CSV or read inventory through Bungie login",
    capabilityTwo: "Solve five armor pieces, Armor Set Bonus constraints, and Tuning Mods",
    capabilityThree: "See reachability, stat shortfalls, and what remains to farm",
    demoTitle: "S29 meta build matrix",
    demoSource: "Targets via Starside",
    demoTabsLabel: "S29 build presets",
    presetCuirass: "Cuirass of the Falling Star",
    presetCuirassSub: "Titan · Arc · Raid / Dungeon",
    presetRelativism: "Prismatic Relativism",
    presetRelativismSub: "Hunter · Prismatic · GM / Ultimate",
    presetAssembler: "Boots of the Assembler",
    presetAssemblerSub: "Warlock · Solar · Raid / Dungeon",
    presetRadiant: "Radiant Dance Machines",
    presetRadiantSub: "Hunter · Prismatic · Raid / Dungeon",
    statsLabel: "Armor stats",
    statHealth: getTerm("health", "en"),
    statMelee: getTerm("melee", "en"),
    statGrenade: getTerm("grenade", "en"),
    statSuper: getTerm("super", "en"),
    statClass: getTerm("class", "en"),
    statWeapons: getTerm("weapons", "en"),
    demoPiecesTitle: "V3.1 armor breakdown",
    demoPiecesLabel: "Sample loadout breakdown",
    demoOpenLink: "Open workbench",
    matrixTitle: "Online vs. local offline at a glance",
    matrixDescription: "Both builds run the same Solver V3.1 engine and Armor 3.0 rules. Choose the entry that matches your environment.",
    matrixOnlineTitle: "Online web app",
    matrixOfflineTitle: "Windows offline desktop",
    specInventory: "Inventory source",
    specEquip: "Apply in-game",
    specBoundary: "Data boundary",
    specSetup: "Startup",
    specNetwork: "Network & CDN",
    specRequirement: "Requirements",
    specSteps: "Three-step setup",
    specOnlineInventory: "Bungie OAuth sync + DIM CSV",
    specOnlineEquip: "Preflight & direct equip, or DIM export",
    specOnlineBoundary: "Computed locally in this browser; never uploaded",
    specOnlineSetup: "Open in any modern browser with zero setup",
    specOfflineInventory: "Local DIM CSV import (no Bungie sign-in)",
    specOfflineNetwork: "No server or external CDN; runs 100% offline",
    specOfflineRequirement: "Windows 10/11 x64 with WebView2 installed",
    stepDownload: "Download the Windows installer",
    stepInstall: "Run the installer",
    stepLaunch: "Launch it from the Start menu",
    previewTitle: "Latest V3.1 app interface",
    previewDescription: "Supports building from scratch, existing loadout upgrades, reachability bounds, farming plans, saved loadouts, and DIM / Bungie equip.",
    shotTabsLabel: "Workbench screenshot view",
    shotResult: "Solved results",
    shotInput: "Target inputs",
    screenshotAlt: "V3.1 workbench interface in Destiny 2 T5 Armor Solver",
    screenshotCaption: "Actual V3.1 workbench capture",
    trustGridTitle: "Trust through verifiable boundaries",
    privacyTitle: "Data stays in the browser",
    privacyDescription: "Targets, DIM inventory, and saved loadouts are not sent to a project server. The offline build runs without any server dependency.",
    staticTitle: "No backend account",
    staticDescription: "This is a static browser app. Online login goes through Bungie OAuth; the project does not create its own account system.",
    openTitle: "Open source and builds",
    openDescription: "Source, Releases, and Actions build records for every push can be inspected on GitHub.",
    footerProduct: "Destiny 2 T5 Armor Solver",
    footerMaintainer: "Maintained by MIGO-OvO",
    footerOriginal: "Original author credit: liheng-Huang",
    footerGroup: "Feedback group 1104108070",
    languageChanged: "Page language changed to English",
  },
});

const SLOT_LABELS = Object.freeze({
  "zh-chs": ["头盔", "臂铠", "胸甲", "腿甲", "职业物品"],
  "zh-cht": ["頭盔", "臂鎧", "胸甲", "腿甲", "職業物品"],
  en: ["Helmet", "Gauntlets", "Chest", "Legs", "Class Item"],
});

const TERTIARY_PREFIX = Object.freeze({ "zh-chs": "第三属性", "zh-cht": "第三數值", en: "Tertiary" });

// 100% Real Starside S29 Meta Builds × Real Solver V3.1 Verified Multiples-of-5 Solutions
const DEMO_PRESETS = Object.freeze({
  cuirass: {
    status: "RULE_FEASIBLE_PROVEN",
    titleKey: "presetCuirass",
    stats: { health: 75, melee: 25, grenade: 25, super: 150, class: 25, weapons: 200 },
    targets: { health: "0+", melee: "~", grenade: "~", super: "150+", class: "~", weapons: "200" },
    meta: {
      "zh-chs": "总属性 500 · 陨星胸甲（胸甲） · 玻璃拱顶 4 件",
      "zh-cht": "總數值 500 · 隕星胸甲（胸甲） · 玻璃拱頂 4 件",
      en: "500 total · Cuirass (Chest) · Vault of Glass 4pc",
    },
    ruleNote: {
      "zh-chs": "需求：超能 ≥ 150 · 武器 = 200（Solver V3.1 实算，全 5 倍数）",
      "zh-cht": "需求：超能力 ≥ 150 · 武器 = 200（Solver V3.1 實算，全 5 倍數）",
      en: "Rule: Super ≥ 150 · Weapons = 200 (Solver V3.1 verified, multiples of 5)",
    },
    pieces: [
      { archetype: "Powerhouse", tertiary: "health", tuning: ["super", "health"], modStat: "weapons" },
      { archetype: "Powerhouse", tertiary: "health", tuning: ["super", "health"], modStat: "weapons" },
      { exoticName: { "zh-chs": "陨星胸甲", "zh-cht": "隕星胸甲", en: "Cuirass" }, tertiary: "health", tuning: ["super", "health"], modStat: "weapons" },
      { archetype: "Powerhouse", tertiary: "health", tuning: ["super", "health"], modStat: "weapons" },
      { archetype: "Powerhouse", tertiary: "health", tuning: ["super", "health"], modStat: "weapons" },
    ],
  },
  relativism: {
    status: "RULE_FEASIBLE_PROVEN",
    titleKey: "presetRelativism",
    stats: { health: 0, melee: 80, grenade: 80, super: 70, class: 80, weapons: 190 },
    targets: { health: "0+", melee: "80+", grenade: "80+", super: "70+", class: "80+", weapons: "150+" },
    meta: {
      "zh-chs": "总属性 500 · 相对主义（至纯光能+曲腹蛛） · 圣贤 2 + 双重王冠 2",
      "zh-cht": "總數值 500 · 相對主義（至純光能+曲腹蛛） · 聖賢 2 + 雙重王冠 2",
      en: "500 total · Relativism (Inmost + Cyrtarachne) · 2pc + 2pc set",
    },
    ruleNote: {
      "zh-chs": "需求：近/雷/职 ≥ 80 · 超能 ≥ 70 · 武器 ≥ 150（生命 0 零溢出）",
      "zh-cht": "需求：近/雷/職 ≥ 80 · 超能力 ≥ 70 · 武器 ≥ 150（生命 0 零浪費）",
      en: "Rule: Melee/Grenade/Class ≥ 80 · Super ≥ 70 · Weapons ≥ 150 (zero wasted Health)",
    },
    pieces: [
      { archetype: "Paragon", tertiary: "weapons", tuning: ["melee", "health"], modStat: "weapons" },
      { archetype: "Specialist", tertiary: "melee", tuning: ["super", "health"], modStat: "weapons" },
      { archetype: "Specialist", tertiary: "grenade", tuning: ["class", "health"], modStat: "weapons" },
      { archetype: "Gunner", tertiary: "melee", tuning: ["weapons", "health"], modStat: "weapons" },
      { exoticName: { "zh-chs": "相对主义", "zh-cht": "相對主義", en: "Relativism" }, tertiary: "super", tuning: ["weapons", "health"], modStat: "weapons" },
    ],
  },
  assembler: {
    status: "RULE_FEASIBLE_PROVEN",
    titleKey: "presetAssembler",
    stats: { health: 50, melee: 25, grenade: 25, super: 125, class: 70, weapons: 200 },
    targets: { health: "0+", melee: "~", grenade: "~", super: "100+", class: "70–100", weapons: "200" },
    meta: {
      "zh-chs": "总属性 495 · 汇编器战靴（腿甲） · 玻璃拱顶 4 件",
      "zh-cht": "總數值 495 · 組裝者戰靴（腿甲） · 玻璃拱頂 4 件",
      en: "495 total · Boots of the Assembler (Legs) · Vault of Glass 4pc",
    },
    ruleNote: {
      "zh-chs": "需求：超能 ≥ 100 · 职业 70–100 · 武器 = 200（Solver V3.1 实算）",
      "zh-cht": "需求：超能力 ≥ 100 · 職業 70–100 · 武器 = 200（Solver V3.1 實算）",
      en: "Rule: Super ≥ 100 · Class 70–100 · Weapons = 200 (Solver V3.1 verified)",
    },
    pieces: [
      { archetype: "Powerhouse", tertiary: "class", tuning: ["weapons", "health"], modStat: "weapons" },
      { archetype: "Powerhouse", tertiary: "class", tuning: ["weapons", "health"], modStat: "weapons" },
      { archetype: "Powerhouse", tertiary: "health", tuning: ["weapons", "health"], modStat: "weapons" },
      { exoticName: { "zh-chs": "汇编器战靴", "zh-cht": "組裝者戰靴", en: "Assembler" }, tertiary: "class", tuning: ["weapons", "health"], modStat: "health" },
      { archetype: "Powerhouse", tertiary: "health", tuning: ["weapons", "health"], modStat: "health" },
    ],
  },
  radiant: {
    status: "RULE_FEASIBLE_PROVEN",
    titleKey: "presetRadiant",
    stats: { health: 35, melee: 40, grenade: 40, super: 125, class: 55, weapons: 200 },
    targets: { health: "0+", melee: "30–80", grenade: "30–80", super: "100+", class: "50+", weapons: "200" },
    meta: {
      "zh-chs": "总属性 495 · 光辉跳舞机（腿甲） · 玻璃拱顶 4 件",
      "zh-cht": "總數值 495 · 光輝舞靴（腿甲） · 玻璃拱頂 4 件",
      en: "495 total · Radiant Dance Machines (Legs) · Vault of Glass 4pc",
    },
    ruleNote: {
      "zh-chs": "需求：近/雷 30–80 · 超能 ≥ 100 · 职业 ≥ 50 · 武器 = 200",
      "zh-cht": "需求：近/雷 30–80 · 超能力 ≥ 100 · 職業 ≥ 50 · 武器 = 200",
      en: "Rule: Melee/Grenade 30–80 · Super ≥ 100 · Class ≥ 50 · Weapons = 200",
    },
    pieces: [
      { archetype: "Powerhouse", tertiary: "class", tuning: ["weapons", "health"], modStat: "weapons" },
      { archetype: "Powerhouse", tertiary: "melee", tuning: ["weapons", "health"], modStat: "weapons" },
      { archetype: "Powerhouse", tertiary: "grenade", tuning: ["weapons", "health"], modStat: "weapons" },
      { exoticName: { "zh-chs": "光辉跳舞机", "zh-cht": "光輝舞靴", en: "Radiant Dance" }, tertiary: "class", tuning: ["weapons", "health"], modStat: "health" },
      { archetype: "Powerhouse", tertiary: "health", tuning: ["weapons", "health"], modStat: "health" },
    ],
  },
});

const languageSelect = document.getElementById("portalLanguage");
const status = document.getElementById("portalStatus");
const description = document.querySelector('meta[name="description"]');
const buildHeadingEl = document.getElementById("demoBuildHeading");
const buildMetaEl = document.getElementById("demoBuildMeta");
const proofCodeEl = document.getElementById("demoProofCode");
const areaStripEl = document.getElementById("demoAreaStrip");
const ruleNoteEl = document.getElementById("demoRuleNote");
const demoPiecesEl = document.getElementById("demoPieces");
const presetTabs = [...document.querySelectorAll(".build-tab[data-preset]")];
const shotTabs = [...document.querySelectorAll(".shot-tab[data-shot]")];
const shotImg = document.getElementById("workbenchShot");
const shotInputRef = document.getElementById("workbenchShotInputRef");
const SHOT_SOURCES = Object.freeze({
  result: shotImg?.getAttribute("src") || "./asset/web-result.png",
  input: shotInputRef?.getAttribute("src") || "./asset/web-input.png",
});

let activeLanguage = "zh-chs";
let activePresetKey = "cuirass";

function normalizeLanguage(language) {
  return Object.hasOwn(LANGUAGE_META, language) ? language : "zh-chs";
}

function readStoredLanguage() {
  try {
    return normalizeLanguage(localStorage.getItem(LANGUAGE_STORAGE_KEY));
  } catch {
    return "zh-chs";
  }
}

function writeStoredLanguage(language) {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // Language still changes for this page when storage is unavailable.
  }
}

function renderDemoPreset() {
  const preset = DEMO_PRESETS[activePresetKey] || DEMO_PRESETS.cuirass;
  const lang = activeLanguage;
  const copy = COPY[lang];
  const totalSum = STAT_KEYS.reduce((acc, key) => acc + preset.stats[key], 0);

  for (const tab of presetTabs) {
    const selected = tab.dataset.preset === activePresetKey;
    tab.classList.toggle("is-active", selected);
    tab.setAttribute("aria-selected", selected ? "true" : "false");
  }

  if (buildHeadingEl) buildHeadingEl.textContent = copy[preset.titleKey];
  if (buildMetaEl) buildMetaEl.textContent = preset.meta[lang];
  if (proofCodeEl) proofCodeEl.textContent = preset.status;
  if (ruleNoteEl) ruleNoteEl.textContent = preset.ruleNote[lang];

  if (areaStripEl) {
    areaStripEl.textContent = "";
    for (const statKey of STAT_KEYS) {
      const val = preset.stats[statKey];
      if (val <= 0) continue;
      const seg = document.createElement("span");
      seg.className = "area-seg";
      seg.style.flexGrow = String(val);
      seg.style.flexBasis = "0";
      seg.style.background = STAT_COLORS[statKey];
      seg.textContent = val >= 50 ? String(val) : "";
      seg.title = `${getTerm(statKey, lang)}: ${val} / ${totalSum}`;
      areaStripEl.append(seg);
    }
  }

  for (const statKey of STAT_KEYS) {
    const cell = document.querySelector(`.stat-cell[data-stat="${statKey}"]`);
    if (!cell) continue;
    const val = preset.stats[statKey];
    const targetEl = cell.querySelector(".stat-cell__target");
    const valEl = cell.querySelector(".stat-cell__val");
    if (targetEl) targetEl.textContent = preset.targets[statKey];
    if (valEl) valEl.textContent = String(val);
    cell.classList.toggle("is-high", val >= 100);
  }

  if (demoPiecesEl) {
    const slots = SLOT_LABELS[lang];
    const tertiaryLabel = TERTIARY_PREFIX[lang];
    demoPiecesEl.textContent = "";
    preset.pieces.forEach((piece, index) => {
      const li = document.createElement("li");
      li.className = piece.exoticName ? "piece-row is-exotic" : "piece-row";

      const top = document.createElement("div");
      top.className = "piece-row__top";
      const name = document.createElement("strong");
      const label = piece.exoticName
        ? piece.exoticName[lang]
        : ARCHETYPE_LABELS[piece.archetype][lang];
      name.textContent = `${slots[index]} · ${label}`;

      const mod = document.createElement("span");
      mod.className = "piece-row__mod";
      mod.textContent = `+10 ${getTerm(piece.modStat, lang)}`;
      top.append(name, mod);

      const meta = document.createElement("div");
      meta.className = "piece-row__meta";
      const [toStat, fromStat] = piece.tuning;
      meta.textContent = `${tertiaryLabel} ${getTerm(piece.tertiary, lang)} · +5 ${getTerm(toStat, lang)} / -5 ${getTerm(fromStat, lang)}`;

      li.append(top, meta);
      demoPiecesEl.append(li);
    });
  }
}

function applyLanguage(language, { announce = false, persist = true } = {}) {
  const normalized = normalizeLanguage(language);
  const copy = COPY[normalized];
  activeLanguage = normalized;

  document.documentElement.lang = LANGUAGE_META[normalized].htmlLang;
  document.title = copy.documentTitle;
  if (description) description.content = copy.description;
  languageSelect.value = normalized;

  for (const element of document.querySelectorAll("[data-i18n]")) {
    const value = copy[element.dataset.i18n];
    if (value !== undefined) element.textContent = value;
  }
  for (const element of document.querySelectorAll("[data-i18n-aria]")) {
    const value = copy[element.dataset.i18nAria];
    if (value !== undefined) element.setAttribute("aria-label", value);
  }
  for (const element of document.querySelectorAll("[data-i18n-alt]")) {
    const value = copy[element.dataset.i18nAlt];
    if (value !== undefined) element.setAttribute("alt", value);
  }

  renderDemoPreset();
  if (persist) writeStoredLanguage(normalized);
  if (announce) status.textContent = copy.languageChanged;
}

languageSelect.addEventListener("change", event => {
  applyLanguage(event.currentTarget.value, { announce: true });
});

for (const tab of presetTabs) {
  tab.addEventListener("click", () => {
    activePresetKey = tab.dataset.preset;
    renderDemoPreset();
  });
  tab.addEventListener("keydown", event => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
    event.preventDefault();
    const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
    const next = presetTabs[(presetTabs.indexOf(tab) + step + presetTabs.length) % presetTabs.length];
    activePresetKey = next.dataset.preset;
    renderDemoPreset();
    next.focus();
  });
}

for (const tab of shotTabs) {
  tab.addEventListener("click", () => {
    const key = tab.dataset.shot;
    if (!shotImg || !SHOT_SOURCES[key]) return;
    shotImg.src = SHOT_SOURCES[key];
    for (const item of shotTabs) {
      const selected = item === tab;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-selected", selected ? "true" : "false");
    }
  });
}

window.addEventListener("storage", event => {
  if (event.key === LANGUAGE_STORAGE_KEY && event.newValue) {
    applyLanguage(event.newValue, { persist: false });
  }
});

applyLanguage(readStoredLanguage(), { persist: false });
