# Contributing to dsh-token-fit

感谢你对 `dsh-token-fit` 的关注与贡献！

## 开发环境要求

- Node.js `>= 20`
- npm `>= 10`

## 开发流程

1. Fork 并克隆仓库，安装依赖：
   ```bash
   npm install
   ```
2. 修改代码后运行完整校验：
   ```bash
   npm run verify
   ```
3. 提交 PR 前请确保：
   - TypeScript 严格模式 (`npm run typecheck`) 无报错
   - Host 与 Client 构建 (`npm run build`) 成功，且 `dist/client.js` 不引入 Node 内置模块
   - 单元测试与契约测试 (`npm test`) 全部通过

## 如何新增一种运动模式

1. 在 `src/core/types.ts` 中将新模式 ID 加入 `ExerciseModeId` 联合类型。
2. 在 `src/core/exercises.ts` 的 `MODES` 与 `MODE_ORDER` 中补充：
   - 坐姿 (`seated`) 与站姿 (`standing`) 两套文案、动作说明与谱面生成函数 `buildChart`
   - 5 档段位称号 `ranks`
   - 防窥伪装主题 (`stealthTitle`、`stealthIcon`、`stealthLegend`)
3. 在 `src/client/components/StickmanFigure.tsx` 中补充该模式在坐姿/站姿下的 SVG 动效。
4. 在 `tests/exercises.test.mjs` 中补充谱面与命令解析覆盖测试。
