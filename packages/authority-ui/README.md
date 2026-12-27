# authority-ui（Webview 前端）

`authority-ui@0.1.0`（private）— `authority-tools` VS Code 扩展的 Webview 用户界面。

- 构建工具：Rsbuild 2（已从 CRA / webpack 迁移）
- 所属 workspace：[authority-tools-workspace](../../README.md)
- 宿主扩展：[packages/authority-tool](../authority-tool/README.md)

## 技术栈

React 19、TypeScript 6、Ant Design 6、Redux Toolkit / React Redux、React Router、moment / moment-timezone、Sass、SVGR。

## 开发

在 workspace 根目录执行：

```bash
pnpm --filter authority-ui start       # Rsbuild 开发服务器
pnpm --filter authority-ui build       # 构建到 build/
pnpm --filter authority-ui lint        # ESLint 10
pnpm --filter authority-ui lint:fix    # 自动修复
pnpm --filter authority-ui typecheck   # tsc --noEmit
```

`rsbuild.config.ts` 使用 `./public/index.html` 模板、相对资源前缀 `./`，并通过 `~/`  alias 指向 `src/` 及各子目录；`browserslist` 决定编译目标。

## 与扩展的集成

本包不单独发布。扩展打包时，`packages/authority-tool/scripts/sync-webview.mjs` 会执行本包的 `build` 并将 `build/` 同步到 `packages/authority-tool/dist/webview/`，同时写入 `webview-version.json` 记录 UI 版本与提交号。

在根目录运行 `pnpm run sync:webview` 或 `pnpm run package` 即可完成一次完整同步；`AUTHORITY_UI_DIR` 可覆盖 UI 目录位置。

## 主要目录

- `src/`：应用源码与样式（`.scss`）
- `src/env.d.ts`：SCSS / SVG / 图片模块声明
- `public/index.html`、`public/favicon.ico`：HTML 模板与图标
- `build/`：Rsbuild 输出（git 忽略，由同步脚本消费）
