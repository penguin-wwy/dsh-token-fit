# dsh-token-fit

[English](./README.md) | **简体中文**

> **把 Agent 等待思考的碎片时间，变成工位节奏微运动。**  
> [DeepSeek Harness (`dsh`)](https://github.com/deepseek-ai/deepseek-harness) 会话右侧边栏节奏微运动插件 —— 零上下文污染、支持坐姿/站姿热切换、4 种工位运动模式、自适应宿主皮肤与多主题、自动跟随中/英文切换以及极客防窥伪装皮肤。

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-34d399.svg)](./LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20-58a6ff.svg)](https://nodejs.org/)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-Web%20Plugin-6ee7b7.svg)](https://github.com/deepseek-ai/deepseek-harness)

![dsh-token-fit 中文演示](./docs/assets/preview.zh.gif)

---

## 核心特性

- **原生挂载右侧边栏与顶栏**：基于 DeepSeek Harness (`@deepseek-ai/dsh-client-ui-sidebar-right`) 注册专属右侧 Tab（`dsh-token-fit/panel`）与会话顶栏快捷入口（`conversation.session.header.utilities`），不遮挡代码与对话流。
- **零上下文污染**：所有指令、渲染与打卡统计均在插件层与本地完成，绝不向 LLM `messages` 注入任何内容。
- **坐姿 / 站姿双姿态热切换（`P`）**：适配普通工位与升降桌，跟练中途切换姿态不中断计时与节拍，动作说明、下落音符与火柴人 SVG 实时切换。
- **4 种工位微运动模式**：

  | 模式 | 坐姿动作 | 站姿动作 | 专属节拍 / BPM | 防窥皮肤 (`S`) |
  | :--- | :--- | :--- | :---: | :--- |
  | **🎵 提肛 (`kegel`)** | 分段式：3s 热身 → 0.4s 高频快收 → 5s 提拉 | 微收腹 + 核心分段提拉 | 120 | `[SysMon] Heap & GC` |
  | **🦶 提踵 (`calf`)** | 10 连组稳定泵血 + 4s 顶峰保持 | 8 连组控速自重提踵 + 5s 悬停 | 92 / 76 | `[SysMon] I/O Pump` |
  | **🦵 腿部拉伸 (`stretch`)** | 开场踝泵 + 左右腿 8~10s 静态拉伸 | 开场提膝 + 左右腿 8~10s 后勾拉伸 | 60 | `[SysMon] Page Align` |
  | **🧘 肩颈放松 (`neck`)** | 2.5s 慢吸耸肩 + 6s 沉肩收下巴 + 4s 呼气 | 2.5s 慢吸耸肩 + 6s 扩胸后展 + 4s 呼气 | 56 | `[SysMon] CPU Yield` |

- **多主题与原生皮肤毛玻璃融合**：默认「随皮肤」自动继承 DeepSeek Harness 浅色/深色主题与 `skin-center` 自定义壁纸毛玻璃效果（`backdrop-filter`），同时内置 **极光暗**、**清透白**、**霓虹夜** 3 套精选主题。
- **自动跟随中/英文切换**：接入 `@deepseek-ai/dsh-client-locale` 与 `locale/{zh,en}.json`，面板、音符、段位及插件管理元信息随 DSH 语言设置实时切换。
- **Agent 长耗时等待自动伴随**：监听会话运行状态，超过设定阈值自动展开右侧栏开始跟练，任务结束后自动结算并支持连胜打卡统计。
- **工位防窥 & 老板键**：顶部 4 格醒目大卡片快捷切换（主题 / 姿态 / 防窥 / 音效）；按 `S` 秒切蓝色 `SysMon` 监控伪装皮肤与实时折线图；按 `Esc` 触发老板键一键停止并收起侧栏。
- **纯 Web Audio 合成提示音**：默认静音纯视觉跟练，按 `M` 开启零资源依赖的轻提示音。

---

## 快速安装

### 在 DeepSeek Harness 中加载（本地或 Git）

```bash
# 从本地目录安装到 desktop profile（支持 link 热更新）
dsh plugin --profile desktop add link:/path/to/dsh-token-fit
# 或安装到 web profile
dsh plugin --profile web add /path/to/dsh-token-fit

# 或从 Git 仓库安装
dsh plugin --profile desktop add git+https://github.com/penguin-wwy/dsh-token-fit.git
```

重启或刷新 DeepSeek Harness 后，点击会话顶栏的 **🎵 TokenFit** 按钮，或在右侧边栏 Guide 页选择 **「TokenFit 工位微运动」** 即可使用。

### 离线浏览器交互 Demo

无需启动 Harness，直接在浏览器中打开 [`demo/index.html`](./demo/index.html)（英文版为 `demo/index.html?lang=en`）即可完整体验右侧边栏、4 种模式、坐/站姿切换、4 套主题与极客防窥模式。

---

## 快捷键与命令

| 快捷键 | 功能 |
| :--- | :--- |
| `P` | 热切换 **坐姿 / 站姿** |
| `Space` | 暂停 / 继续当前跟练 |
| `S` | 热切换 **极客防窥皮肤（SysMon Telemetry）** |
| `M` | 开关 Web Audio 节拍提示音 |
| `Esc` | **老板键**：立即停止并收起侧栏 |

命令解析器（`parseSlashCommand`）同时支持快捷语法：`/kegel 2m`、`/calf stand 1m`、`/stretch 站`、`/neck sit`、`/stand`、`/sit`。

---

## 配置项（`cordis.patch.yml`）

安装后可在对应 profile 的 `cordis.patch.yml` 中按需覆盖默认配置：

```yaml
- insert:
    - id: dsh-token-fit
      name: dsh-token-fit
      config:
        enabled: true
        autoCompanion: true
        autoTriggerDelaySec: 5
        defaultMode: kegel       # kegel | calf | stretch | neck
        defaultPosture: seated   # seated | standing
        defaultTheme: auto       # auto | aurora | daylight | midnight
        defaultDurationSec: 120
        stealthModeDefault: false
        soundEnabled: false
```

---

## 仓库结构

```text
dsh-token-fit/
├── cordis.patch.yml              # DeepSeek Harness Cordis 插件声明补丁
├── package.json                  # npm 与 DSH 双端插件清单 (dsh.bundle / dsh.client)
├── icon.svg                      # 插件管理页图标
├── locale/                       # 插件管理页多语言元信息 (zh.json / en.json)
├── scripts/build.mjs             # esbuild 构建脚本（输出 ESM Host + __ModuleLoader__ Client）
├── src/
│   ├── index.ts                  # Host (Node / Cordis) 入口
│   ├── core/                     # 框架无关核心逻辑（运动库、多语言、节拍引擎、音效、持久化、配置）
│   └── client/                   # Web Client 入口、右侧边栏 React 面板、火柴人动效与皮肤样式
├── tests/                        # 基于 node:test 的单元测试与 DSH Loader 契约测试
├── demo/index.html               # 零依赖离线浏览器交互 Demo
├── docs/assets/                  # 中/英文演示动图 (preview.zh.gif / preview.en.gif)
└── .github/workflows/ci.yml      # GitHub Actions CI（typecheck + build + test）
```

---

## 本地开发与验证

```bash
npm install
npm run typecheck   # TypeScript 严格类型检查
npm run build       # 构建 dist/index.js、dist/index.d.ts 与 dist/client.js
npm test            # 运行全部单元测试与插件契约测试
npm run verify      # 一键执行 typecheck + build + test
```

## 参与贡献

欢迎提交 Issue 或 PR 新增更多工位微运动模式（如护眼远眺、手腕拉伸等），详见 [CONTRIBUTING.md](./CONTRIBUTING.md)。

## 开源协议

[MIT + NO CLAUDE License (MITNC-1.0)](./LICENSE)（`LicenseRef-MITNC-1.0`）
