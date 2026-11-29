# v3.1.6

V3.1.6 针对 Web 主工作台与离线桌面端修复了全宽居中与大屏自适应问题，并系统性清理了界面中大量冗余的小字说明文本，让 Bauhaus 控件结构本身直接表达功能语义。

## 核心改动

### 1. 全宽居中与窗口自适应修复
- **修复工作台右侧空洞与左下角偏移**：彻底覆盖旧版 CSS 中遗留的 `.workspace-grid { align-items: start; }` 与 `.footer { max-width: 72ch; }` 限制，使碎片卡（`#fragmentCard`）、目标输入区（`#inputCard`）、预算条、`#targetGrid` 3×2 矩阵与页脚 `.footer` 100% 铺满主面板全宽并严格居中。
- **2K / 4K 超宽屏与最大化桌面窗口适配**：Web 端在 `>= 2100px` 视口下自动扩展至 `min(92vw, 1960px)`；桌面端 `.desktop-solver > .container` 自适应填满工作区全宽，消除最大化窗口后的边缘空留。

### 2. 清理冗余小字，用 UI 结构表达功能
- **Band 1 职业 / 异域 / 套装区**：将职业筛选下拉与件数徽标并入「职业约束」标题行，消除冗余的二级标签行；隐藏异域与套装区多行说明性段落及冗余确认文字（`#inventorySolveOptionHint` 保留于悬停提示）。
- **Band 2 预算条与模组区**：移除目标区大段文字说明（`.target-mode-hint` / `.upgrade-target-hint` / `#onlyPlus5TuningHint`）；将预算匹配状态（`#targetSumDisplay`）重构为单行紧凑型 Bauhaus 状态条（需求 → 预算 / 差值 / 一键自动匹配）。
- **Band 3 & Band 4**：搜索深度说明收纳为下拉悬浮提示，顶部副标题与 Bungie 装备区常态长段提示已静默收口（仅在实际阻断或告警时展示原因）。

### 3. 版本升级
- 全仓库版本号同步升级至 **3.1.6**，并同步更新 Windows NSIS 桌面版安装器构建。
