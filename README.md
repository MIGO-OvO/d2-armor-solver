![Destiny 2 Armor Solver](./asset/d2-armor-brand.svg)

# Destiny 2 Armor Solver

[简体中文](README.md) · [English](README.en.md)

[![Release](https://img.shields.io/github/v/release/MIGO-OvO/d2-armor-solver?sort=semver)](https://github.com/MIGO-OvO/d2-armor-solver/releases/latest)
[![Checks](https://github.com/MIGO-OvO/d2-armor-solver/actions/workflows/validate.yml/badge.svg?branch=main)](https://github.com/MIGO-OvO/d2-armor-solver/actions/workflows/validate.yml)
[![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tauri 2](https://img.shields.io/badge/Tauri-2-24C8D8?logo=tauri&logoColor=white)](https://v2.tauri.app/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

给《命运 2》Armor 3.0 做的 T5 护甲配装计算器。定好六维目标后，它会直接帮你算出该刷什么护甲框架、从现有库存里挑出能凑齐的组合，或者在当前配装上规划替换方案。生命值、近战、手雷、超能、职业、武器六项属性，连同碎片加减、调整模组、属性模组、异域和套装加成，都放在一起算。

完全免费，不需要注册账号。求解全程在本机运行；用在线版时可以登录 Bungie 账号同步库存，也可以直接把配装换到游戏里。

[开始配装](https://migo-ovo.github.io/d2-armor-solver/app/) ·
[使用说明](https://migo-ovo.github.io/d2-armor-solver/guide/) ·
[下载 Windows 版](https://github.com/MIGO-OvO/d2-armor-solver/releases/latest) ·
[项目门户](https://migo-ovo.github.io/d2-armor-solver/)

## 获取方式

| 版本 | 入口 | 库存来源 | 说明 |
| --- | --- | --- | --- |
| 在线稳定版 | [直接打开](https://migo-ovo.github.io/d2-armor-solver/app/) | DIM CSV / Bungie 登录同步 | 打开浏览器就能用 |
| 在线开发版 | [预览 develop](https://migo-ovo.github.io/d2-armor-solver/dev/app/) | DIM CSV / Bungie 登录同步 | 提前体验最新改动 |
| Windows 桌面版 | [下载 x64 安装包](https://github.com/MIGO-OvO/d2-armor-solver/releases/latest/download/d2-armor-solver-windows-x64-setup.exe) | DIM CSV | Windows 10/11 x64，纯离线使用 |
| 浏览器离线包 | [Actions 产物](https://github.com/MIGO-OvO/d2-armor-solver/actions/workflows/deploy-pages.yml) 或本地构建 | DIM CSV | 解压后打开 `index.html` |

Windows 桌面版需要系统预装 WebView2（建议 120 及以上）。安装包未做代码签名，Windows 可能会弹未知发布者提示，请从本仓库 Releases 下载。联网时应用会在后台检查 GitHub Release 新版本，断网时也能正常使用。更多细节见 [桌面版说明](docs/desktop.md)。

浏览器离线 ZIP 可以在 GitHub Actions 构建产物里下载（保留 14 天，需要登录 GitHub），也可以本地运行 `npm run build:offline` 生成。推荐使用 Chrome 或 Edge 打开；Firefox 对 `file://` 本地存储有限制，可能存不住草稿和方案。

## 它能做什么

- 按六维目标从零推导五件护甲框架、调整模组和属性模组，或者导入现有配装、锁住不想换的部位，只算需要替换的几件。
- 导入 DIM 的 Armor CSV，或在在线版登录 Bungie 同步库存。同名异域的多件属性会自动对比；库存凑不齐时，会给出「已有 + 待刷」组合并标出还缺什么。
- 每一维都支持精确、至少、至多、区间规则和优先级；同时把碎片增减、模组预算、异域护甲、异域职业物品双特性，以及 2 件 / 4 件 / 2+2 套装加成一起算进去。
- 提供 Fast、Balanced、Deep 三档搜索深度，计算跑在 Web Worker 里，支持看进度和随时取消。
- 本地保存和管理方案，一键导出 DIM 配装链接；在线版登录 Bungie 后可以直接把方案换到角色身上。
- 界面和 [独立使用说明](https://migo-ovo.github.io/d2-armor-solver/guide/) 都支持简体中文、繁體中文和 English。

## 快速上手

1. 选好职业。可以直接做理论配装，也可以导入 DIM 导出的 Armor CSV，在线版还能登录 Bungie 同步库存。
2. 选「从零配装」或「优化现有配装」。优化现有配装时，可以读取当前穿戴，也可以手动填五件护甲并锁住不想替换的部位。
3. 填好六维目标、优先级和规则（精确、至少、至多或区间），再填上碎片属性变化和模组预算。
4. 按需要设置普通异域、异域职业物品特性和套装要求，选好搜索深度开始计算。
5. 在结果里对比不同方案，看清楚哪些已有、哪些要刷，以及每件护甲该装什么调整模组和属性模组。
6. 保存方案、导出 DIM 链接，或者在在线版直接装备到游戏。

关于游戏内直装：需要在线登录 Bungie 并授予写入权限，且角色在轨道、高塔等社交空间或处于离线状态。直装只换护甲和护甲模组，不碰武器，也不会改分支职业、星相和碎片，所以填入的碎片属性总和要和角色当前配置一致；异域职业物品必须用库存里已有的对应词条。如果中途某一步被 Bungie 接口拒绝，前面已经换上的部分不会自动回滚。

Fast、Balanced、Deep 三档只影响搜索时间和深度，不改变游戏规则。如果搜索达到预算上限提前停止，拿到可行方案不代表没有更优解，没找到也不代表一定无解；数学配装结果和游戏内直装预检在界面里分开展示。算法细节见下文的技术文档。

## 本地开发

需要 Node.js 22.13.0 及以上版本和 npm（CI 使用 Node.js 22）。

```bash
git clone https://github.com/MIGO-OvO/d2-armor-solver.git
cd d2-armor-solver
npm ci
npm run dev
```

打开终端输出的地址：`/` 是门户，`/app/` 是求解器，`/guide/` 是使用说明。本地开发不配 Bungie 环境变量也能跑，只是界面上不显示登录入口。

| 命令 | 用途 |
| --- | --- |
| `npm run build` / `npm run preview` | 构建 `dist/` 或预览生产包 |
| `npm run build:offline` | 构建 `dist-offline/` 离线版 |
| `npm run check` | 跑 ESLint、Node 测试、替换规划回归和生产构建 |
| `npm run test:consistency` | 见证一致性与 V3 差分测试 |
| `npm run test:browser` | 构建并跑浏览器 smoke 与布局回归 |
| `npm run verify:offline` | 构建并验证 `file://` 离线版 |
| `npm run benchmark:v3` / `npm run benchmark:inventory` | V3 与真实规模合成库存性能测试 |
| `npm run desktop:dev` | 启动 Tauri 桌面开发环境 |
| `npm run desktop:test` | 桌面前端构建与浏览器契约测试 |
| `npm run desktop:build` | 构建 Windows x64 NSIS 安装包 |

浏览器测试需要本机装有 Chrome 或 Edge，自动检测不到时可以设置 `CHROME_PATH`。构建 Windows 安装包还需要 Rust stable（MSVC）、Visual Studio C++ Build Tools 和 Windows SDK，产物输出到 `src-tauri/target/x86_64-pc-windows-msvc/release/bundle/nsis/`。

## 项目结构

```text
d2-armor-solver/
├── index.html              # 门户入口
├── app/                    # 求解器页面模板
├── guide/                  # 独立使用说明入口
├── src/
│   ├── app.mjs             # 界面状态与结果编排
│   ├── core/               # 约束、求解、DIM、Bungie、存储与内置数据
│   ├── workers/            # Web Worker 入口
│   └── styles/             # 门户、工作台与指南样式
├── desktop/                # React + TypeScript 桌面壳与界面桥接
├── src-tauri/              # Rust + Tauri 2 配置与安装器
├── asset/                  # 品牌图标与静态资源
├── scripts/                # 构建、数据生成、回归与性能脚本
├── tests/                  # 算法、库存与执行契约测试
├── docs/                   # 架构、审计、基准与发布说明
└── .github/workflows/      # CI 校验、GitHub Pages 与 Windows 发布
```

网页版用原生 JavaScript / HTML / CSS 加 Vite 构建；Windows 桌面版用 Tauri 2 和 React 外壳挂载同一套界面模板和求解器。

## 部署与 Bungie 登录配置

日常开发合入 `develop`，稳定版在 `main`。两个分支 push 时都会触发 [Pages 工作流](.github/workflows/deploy-pages.yml)，把稳定版部署到根路径、开发版部署到 `/dev/`，同时生成保留 14 天的浏览器离线 ZIP 产物。发布 GitHub Release 时，[Windows 工作流](.github/workflows/desktop-windows.yml) 会自动构建并上传 Windows 安装包；[校验工作流](.github/workflows/validate.yml) 负责跑测试、基准和各端检查。

自托管可以直接把 `npm run build` 生成的 `dist/` 放到任意静态空间，也可以在登录 Cloudflare 后运行 `npx wrangler login && npm run deploy` 发布。

如果要启用 Bungie 登录，在构建环境变量（或 GitHub Actions Secrets）里填入 `BUNGIE_API_KEY`、`BUNGIE_OAUTH_CLIENT_ID` 和 `BUNGIE_OAUTH_CLIENT_SECRET`，并在 Bungie 开发者后台登记站点 Origin（只填协议、域名和端口，不带路径）、回调地址（稳定版为 `https://migo-ovo.github.io/d2-armor-solver/app/`，本地为 `http://localhost:5173/app/`），以及 `MoveEquipDestinyItems` 权限。开发版授权通过稳定版回调转发到 `/dev/app/`，离线版和桌面版不注入这些凭证。

注意：当前静态前端会在构建时把 `BUNGIE_OAUTH_CLIENT_SECRET` 打包进浏览器代码，访客可以直接读到。如果自托管环境需要保密 client secret，应把令牌交换放到后端服务里。

## 数据与隐私

- 求解完全在本地进行，不会把目标、CSV 或配装上传到本项目服务器；使用 Bungie 登录、同步或直装时，请求直接发往 Bungie 官方接口。
- 草稿、偏好和已保存方案存在本地存储里。清理浏览器站点数据或桌面应用数据会清空这些内容；同源的稳定版和开发版共享语言与已保存方案，但不同浏览器、不同域名以及桌面版之间不会自动同步。
- 护甲、模组、套装和碎片数据来自 Bungie Manifest，随项目版本更新。

## 文档与版本

- [全部 Release](https://github.com/MIGO-OvO/d2-armor-solver/releases)（[v3.1.8](docs/release-notes-v3.1.8.md) · [v3.1.7](docs/release-notes-v3.1.7.md) · [v3.1.6](docs/release-notes-v3.1.6.md) · [v3.1.5](docs/release-notes-v3.1.5.md) · [v3.1.4](docs/release-notes-v3.1.4.md)）
- [架构说明](docs/architecture.md) · [分阶段搜索](docs/staged-search.md) · [一致性审计](docs/v3-consistency-audit.md) · [桌面版说明](docs/desktop.md)
- [V3.1 优化与测量](docs/solver-v31-optimization.md) · [算法优化说明](docs/algorithm-optimization.zh-CN.md) · [并行库存验证](docs/parallel-inventory-validation.md) · [原始基准数据](docs/benchmarks/solver-v31.json)

## 反馈与贡献

遇到问题请提 [GitHub Issue](https://github.com/MIGO-OvO/d2-armor-solver/issues)。如果是计算结果异常，麻烦附上版本、浏览器和系统、六维目标与规则、异域/套装设置，以及脱敏后的最小 CSV 样本（不要贴 OAuth 令牌）。

提 PR 前请运行 `npm run check` 和 `npm run test:browser`，改动涉及离线或桌面端时补跑对应验证。PR 请以 `develop` 为目标分支。

维护者：[@MIGO-OvO](https://github.com/MIGO-OvO) · QQ 反馈群：1104108070。

## 许可与致谢

代码采用 [MIT License](LICENSE)。感谢 [liheng-Huang](https://github.com/liheng-Huang/d2-armor-solver) 提供原版项目，[Destiny Item Manager](https://destinyitemmanager.com/) 提供 CSV 导出与配装生态，以及 Bungie 提供 Manifest 与游戏数据 API。

Destiny、Destiny 2 相关商标和游戏素材归 Bungie 及相应权利人所有。本项目是社区工具，与 Bungie 或 DIM 没有官方关联。
