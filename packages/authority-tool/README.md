# Authority Tools（VS Code 扩展）

`authority-tools@0.2.12` — VS Code 文件与 JSON 处理工具集，包含由 `authority-ui` 构建的 Webview 界面。

- 发布者：`wangzhen`
- 最低 VS Code 版本：`^1.120.0`
- 所属 workspace：[authority-tools-workspace](../../README.md)

## 使用方式

选择 JSON 文件，然后执行 **Auto Authority** 命令；也可在编辑器或资源管理器右键菜单中使用其他工具。

| 命令 | 命令 ID | 入口 |
|---|---|---|
| Auto Authority | `aweimin.webview.authority` | 编辑器右键 / 资源管理器右键，打开 Webview |
| JSON Sort | `aweimin.webview.jsonsort` | File Tool 子菜单，按 key 排序 JSON（LF 换行） |
| File Check | `aweimin.webview.filecheck` | File Tool 子菜单，检查文件 |
| Prettier Format | `aweimin.webview.format` | 资源管理器右键，格式化目标项目文件 |

## 开发

在 workspace 根目录执行：

```bash
pnpm install
pnpm --filter authority-tools compile      # Rsbuild 开发构建，输出 dist/extension.js
pnpm --filter authority-tools watch        # 监听构建
pnpm --filter authority-tools lint         # ESLint
pnpm --filter authority-tools compile-tests
pnpm --filter authority-tools test         # 集成测试（下载/启动 VS Code）
```

构建配置见 `rsbuild.config.mjs`：以 `target: "node"`、`module: false` 输出 CommonJS，生产模式压缩 JS，将 `vscode` 外部化为 `commonjs vscode`，并保留 `dist/webview/` 预构建资源（`cleanDistPath: false`）。

## Webview 同步与打包

`dist/webview/` 由 `scripts/sync-webview.mjs` 从相邻的 `authority-ui` 构建产物同步而来：

```bash
pnpm --filter authority-tools sync:webview # 构建 UI 并覆盖 dist/webview/，写 webview-version.json
pnpm --filter authority-tools package     # 同步 webview + 生产模式编译扩展
```

`vscode:prepublish` 会在发布前自动执行 `package`。版本追溯信息位于 `dist/webview/webview-version.json`（含 UI 版本、提交号、是否含未提交改动与同步时间）。

支持环境变量：`AUTHORITY_UI_DIR` 指定 UI 目录，`SKIP_WEBVIEW_SYNC=1` 跳过同步。

## 主要源码

- `src/extension.ts`：命令注册、Webview 面板与消息通信
- `src/route.ts`：Webview 请求路由
- `src/operator.ts` / `src/file.ts` / `src/checkFile.ts` / `src/formatCmd.ts` / `src/jsonSort.ts`：文件处理逻辑
- `src/DataType.ts`：消息与请求类型定义
- `src/test/`：Mocha + `@vscode/test-electron` 集成测试
