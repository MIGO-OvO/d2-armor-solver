# v3.1.4

V3.1.4 在保持 Solver V3 证明边界、三语本地化及全功能完整性的基础上，完成 Web 主工作台与离线桌面版的 **Bauhaus V3** UI/UX 重构，同步近期算法与库存匹配修复至桌面构建，并为 Windows 桌面端实装自定义 Bauhaus 标题栏及 GitHub Release 自动后台更新机制。

## 主要改动

### 1. Web 与桌面工作台 Bauhaus V3 UI/UX 重构
- **包豪斯暗色架构视觉**：统一采用零圆角（`0px`）几何排版与 `#0c0d10` / `#111215` / `#16181e` / `#1a1d25` 色阶，配合琥珀强调色 `#f4b53d`，仅在主要功能分区间使用细线分隔，减少多边框堆叠造成的视觉疲劳。
- **字号与可读性提升**：主体采用 `16px` 基准字号，中文操作标签、筛选按钮、表格单元及结果元数据统一 `>= 14px`，六维目标采用 `24px–26px` 等宽数字显示。
- **纯原生 SVG 图标体系**：全界面禁用 Emoji 字符图标，操作按钮、窗口控制与状态标识全部采用内联 `<svg>` 矢量图标。
- **3×2 六维目标矩阵与交互优化**：
  - 每个属性格新增触控友好的 `−5` / `+5` 步进按钮（`adjustTargetStat`），区间模式上限框内联同排，切换规则不再导致卡片跳高。
  - 新增实时比例预算条（`#budgetAreaStrip`），直观反映六维目标占总预算的比例与余量。
  - 高级约束折叠条（`#advancedConstraints`）采用醒目的左置琥珀色标栏样式，确保职业、固定异域与套装约束入口一眼可见；删除实验性预设入口，保持工作台专注高效。

### 2. 算法层与近期修复同步（Web & 离线桌面版）
- 桌面端移除了 `solver-bridge.ts` 中将目标卡前置重排的旧逻辑，与 Web 端静态工作台顺序（碎片变化 → 六维目标）及最新 `v3.1.3..develop` 算法与 CSV/Bungie 匹配修复完全同步：
  - 宏观等价匹配与库存插槽候选保留（`8667657` / `863450a`）
  - Bungie 库存与 DIM CSV 导入在求解上的一致性恢复（`b630130` / `dfeb0ab`）
  - 窄屏表头与按钮自适应换行修复（`5b1a057`）

### 3. 本地桌面版：自定义 Bauhaus 标题栏
- 在 `src-tauri/tauri.conf.json` 中关闭系统默认边框（`decorations: false`），并配置窗口拖拽、最小化、最大化/还原与关闭权限。
- 实装 `44px` Bauhaus 自定义标题栏（支持拖动窗口、双击标题栏最大化/还原，提供纯 SVG 最小化、最大化/还原及关闭控件）。

### 4. 本地桌面版：GitHub Release 自动后台更新
- 在保持桌面端 WebView 严格离线 CSP（`connect-src 'self' ipc: http://ipc.localhost`）的前提下，将版本检测与安装包下载完全收口到 Rust 后端：
  - 启动后静默检测 `MIGO-OvO/d2-armor-solver` 最新 GitHub Release 版本并与当前应用版本号（SemVer）比对。
  - 发现新版本后自动在后台流式下载 `d2-armor-solver-windows-x64-setup.exe` 至系统临时目录，并在标题栏轻量进度胶囊展示下载百分比。
  - 若 Release 附带 `SHA256SUMS.txt`，强制完成 SHA-256 校验后再开放状态切换为 **「重启并更新」**，点击后静默拉起安装器完成升级。
  - 同时支持标题栏手动检查更新与跳转 GitHub Release 更新说明，离线环境下静默退回正常离线使用。

## 打包与验证

- `.github/workflows/desktop-windows.yml` 同步生成并上传 `SHA256SUMS.txt`，与 `d2-armor-solver-windows-x64-setup.exe` 一同附着到 GitHub Release。
- 完整通过 `npm run check`、`npm run test:browser`、`npm run test:interaction`、`npm run verify:offline`、`npm run desktop:test`、`cargo test --locked` 与 `npm run desktop:build`。
