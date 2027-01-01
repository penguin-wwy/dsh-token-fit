# dsh-token-fit

[English](./README.md) | **简体中文**

> **在工位无法大睡？那就微运动（token fit），最好的体魄留给下一代更强的模型。**  
> [DeepSeek Harness (`dsh`)](https://github.com/deepseek-ai/deepseek-harness) 原生右侧边栏节奏微运动插件 —— 趁 Agent 烧 Token 思考的每一分钟，悄悄完成 **提肛 / 提踵 / 腿部拉伸 / 肩颈放松**，更自带**一秒瞒天过海的极客监控防窥皮肤**。

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-34d399.svg)](./LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20-58a6ff.svg)](https://nodejs.org/)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-Web%20Plugin-6ee7b7.svg)](https://github.com/deepseek-ai/deepseek-harness)

![dsh-token-fit 中文演示](./docs/assets/preview.zh.gif)

---

## 为什么需要 TokenFit？

因为上班时间在工位上，**你没法真趴下大睡。**

每天你把任务丢给 Agent，它在左边疯狂 `thinking...`、`tool calling...`、`running tests...` 一跑就是两三分钟。你盯着滚动的终端日志干等，不仅白白消耗颈椎、腰椎和下肢循环，等真正能接管一切的超级模型降临那天，结果你先腰突了。

**`dsh-token-fit` 就是为「等待 Agent 的碎片时间」准备的终极工位外挂：**

- **算力在烧，身体在练**：Agent 每次思考超过阈值，右侧边栏自动展开，带你打完一轮 1~3 分钟的微运动，Agent 跑完自动弹出「本次消耗 XX Tokens，同步完成 XX 次提肛/提踵」结算卡。
- **不占画面，零上下文污染**：原生寄生在 DeepSeek Harness 会话右侧边栏，绝不遮挡代码与对话流，也**绝对不往 LLM `messages` 里写一个字**——既不烧额外 Token，也不留任何“摸鱼聊天记录”。
- **真正的长期主义**：卷框架会过时，但盆底肌、小腿泵血、不僵硬的斜方肌，是你可以**100% 跨模型版本携带的硬资产**。

---

## 王牌大招：一键极客防窥（`S`）—— 工位养生，绝不社死

> **在办公室做提肛和拉伸，最大的门槛从来不是体力，而是老板和同事突然路过你的工位。**

别慌。`dsh-token-fit` 内置了堪称“职场影帝级”的 **一键极客防窥伪装系统（Geek Stealth Telemetry）**。只要按一下键盘上的 **`S`**（或点击顶部醒目的「防窥」大按钮），整个右侧边栏会在 **0.01 秒内原地完成硬核伪装**：

![dsh-token-fit 一键极客防窥监控皮肤](./docs/assets/stealth.zh.png)

| 正常养生模式 | 按下 `S` 一键秒切防窥模式 | 路过的老板 / 同事以为你在干嘛 |
| :--- | :--- | :--- |
| 标题：`TokenFit · 隐形提肛` | **`[SysMon] Heap & GC`** | 正在紧盯内存堆与 GC 回收压力 |
| 活力渐变配色 + 动作打卡 | **冷峻极客蓝灰系统遥测面板** | 打开了硬核性能 Profiling 工具 |
| 侧视 + 正视双视角火柴人示范 | **实时跳动的系统遥测折线图（Sparkline）** | 正在分析 CPU/内存抖动波形 |
| 音符：`快收` / `收紧提拉` / `顶峰保持` | **`MINOR_GC` / `FULL_GC_LOCK` / `DMA_HOLD`** | 排查 `gc_pause: 1.1ms` 与 `iops: 6.2k` |
| 提示：`沉肩收下巴，放松斜方肌` | **`CORE_COOL · thermal_throttle: -6°C`** | 在给高负载线程做温控降频监控 |
| 段位：`盆底王者` / `小腿泵血王` | **`L5 COMPACT_MAX`** | 系统内存压缩率达到 L5 级别 |

- **音符节拍完全保留**：虽然画面看起来像一套严肃的底层内核监控，但下落音符的时机、长条保持倒计时、呼吸节奏**一拍不差**——你依然能优雅地跟着 `FULL_GC_LOCK` 做完 5 秒深度提拉，而背后路过的 Tech Lead 只会暗自赞叹：*「这人连等 Agent 的两分钟都在盯系统监控曲线，太敬业了！」*
- **终极保命老板键（`Esc`）**：如果有人直接凑到你屏幕前指指点点？按下 **`Esc`**，一秒停拍、静音并自动收起右侧边栏，现场干净得像什么都没发生过。
- **支持默认防窥启动**：工位背对走廊？在配置里设 `stealthModeDefault: true`，每次打开天生就是 `[SysMon] Telemetry`。

---

## 还有哪些硬核细节？

- **4 种工位微运动，各自拥有真正独立的生理节拍**：告别“所有运动共用一套节奏”的敷衍设计，每种模式都有独立的 BPM、下落速度、动作结构、长条保持倒计时与 Web Audio 音高曲线：

  | 模式 | 坐姿动作 | 站姿动作 | 专属节拍 / BPM | 防窥伪装皮肤 (`S`) |
  | :--- | :--- | :--- | :---: | :--- |
  | **🎵 提肛 (`kegel`)** | 分段进阶：3s 热身 → 0.4s 6连高频脉冲 → 5s 深度提拉 | 站姿微收腹 + 骨盆中立位核心提拉 | **120**（快慢肌交替） | `[SysMon] Heap & GC` |
  | **🦶 提踵 (`calf`)** | 10 连组稳定泵血 + 4s 顶峰静力保持 | 8 连组控速自重提踵 + 5s 最高点悬停 | **92 / 76**（坐快站稳） | `[SysMon] I/O Pump` |
  | **🦵 腿部拉伸 (`stretch`)** | 开场踝泵热身 + 左右腿 8~10s 静态伸腿 | 开场提膝热身 + 左右腿 8~10s 站姿后勾 | **60**（慢速深拉） | `[SysMon] Page Align` |
  | **🧘 肩颈放松 (`neck`)** | 2.5s 慢吸耸肩 + 6s 沉肩收下巴 + 4s 长呼气 | 2.5s 慢吸耸肩 + 6s 扩胸后展 + 4s 长呼气 | **56**（呼吸节拍） | `[SysMon] CPU Yield` |

- **侧视 + 正视双视角火柴人实时示范**：每个动作同时渲染**侧面轮廓 + 正面朝向**两个同步动画视角，坐姿/站姿、耸肩沉肩、左右腿交替拉伸都能一眼看清发力细节。
- **坐姿 / 站姿热切换（`P`）**：普通工位与电动升降桌无缝通吃。跟练中途站起来按一下 `P`，计时与节拍不断档，提示语、谱面节奏和双视角火柴人实时切换。

---

## 快速安装

### 一行直装（推荐）

仓库已包含预构建产物，支持通过 `dsh plugin` 直接从 GitHub 安装（无需本地编译）：

```bash
# Desktop 版（desktop profile）
dsh plugin --profile desktop add github:penguin-wwy/dsh-token-fit

# Web 版（web profile）
dsh plugin --profile web add github:penguin-wwy/dsh-token-fit
```

重启 DeepSeek Harness 后，点击会话顶栏的 **🎵 TokenFit** 按钮，或在右侧边栏 Guide 页选择 **「TokenFit 工位微运动」** 即可开练。

### 从源码安装（二次开发 / 热更新）

> 环境要求：Node.js `>= 20`。

```bash
git clone https://github.com/penguin-wwy/dsh-token-fit.git
cd dsh-token-fit
npm install
npm run build
dsh plugin --profile desktop add "link:$(pwd)"
```

> 后续升级：直接安装用户可重新执行上述 `dsh plugin ... add` 命令；源码链接用户执行 `git pull && npm install && npm run build` 后重启或刷新 DeepSeek Harness 即可。

---

## 快捷键与命令

| 快捷键 | 功能 |
| :--- | :--- |
| `S` | **一键极客防窥**：0.01 秒切换 `SysMon Telemetry` 监控伪装皮肤 |
| `Esc` | **老板键**：一秒停拍、静音并折叠侧边栏 |
| `P` | 热切换 **坐姿 / 站姿** |
| `Space` | 暂停 / 继续当前跟练 |
| `M` | 开关 Web Audio 节拍提示音 |

内置命令解析器（`parseSlashCommand`）同时支持快捷语法：`/kegel 2m`、`/calf stand 1m`、`/stretch 站`、`/neck sit`、`/stand`、`/sit`。

---

## 配置项（`cordis.patch.yml`）

可在对应 profile 的 `cordis.patch.yml` 中按需覆盖默认配置（如果工位背对走廊，强烈建议把 `stealthModeDefault` 设为 `true`）：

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
        stealthModeDefault: false # true = 天生伪装为 [SysMon] Telemetry
        soundEnabled: false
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

欢迎提交 Issue 或 PR 新增更多工位微运动模式（如护眼远眺、手腕拉伸、深呼吸冥想等），详见 [CONTRIBUTING.md](./CONTRIBUTING.md)。

## 开源协议

[MIT + NO CLAUDE License (MITNC-1.0)](./LICENSE)（`LicenseRef-MITNC-1.0`）
