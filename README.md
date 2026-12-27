# authority-tools-workspace

VS Code 扩展 **Authority Tools** 与其 Webview 前端 **authority-ui** 的统一 pnpm workspace 仓库。

- 仓库地址：https://github.com/aweimin/authority-tools-workspace
- 包管理器：`pnpm@12.30.1`（Corepack）
- 单一锁文件：`pnpm-lock.yaml`

## 目录结构

```
authority-tools-workspace/
├── package.json                  # 私有根包，统一调度脚本
├── pnpm-workspace.yaml           # packages/* 与全仓库公共配置、安全 overrides
├── .npmrc                        # pnpm store / cache 路径
└── packages/
    ├── authority-tool/           # VS Code 扩展（authority-tools@0.2.12）
    │   ├── src/                  # 扩展源码（TypeScript）
    │   ├── scripts/
    │   │   └── sync-webview.mjs  # 构建并同步 UI 产物到 dist/webview
    │   └── dist/                 # extension.js + webview 资源（随仓库提交）
    └── authority-ui/             # Webview 前端（authority-ui@0.1.0，private）
        ├── src/                  # React + TypeScript 源码
        ├── public/               # HTML 模板与 favicon
        └── build/                # Rsbuild 输出（git 忽略）
```

## 环境要求

- **Node.js >= 24.5**（`@vscode/test-electron@4` 要求；根 `pnpm-workspace.yaml` 启用了 `engineStrict: true`）
- **pnpm 12.30.1**（`packageManager` 已声明，推荐启用 Corepack）
- **VS Code >= 1.120.0**（扩展运行与集成测试环境）

> 若机器上存在低版本 Node（如 22.x）被优先放入 PATH，请将 Node 24.5+ 的路径前置后再执行 `pnpm install`。

## 快速开始

```bash
pnpm install          # 安装并链接整个 workspace
pnpm run build        # 先构建 authority-ui，再编译 authority-tool
pnpm run lint         # 检查两个子包（ESLint 10 + typescript-eslint 8）
pnpm run typecheck    # 检查两个子包（TypeScript 6）
pnpm run test         # 运行 VS Code 扩展集成测试
```

## 常用脚本

| 脚本 | 说明 |
|---|---|
| `pnpm run build` | `authority-ui build` → `authority-tools compile` |
| `pnpm run package` | 通过 `authority-tools package` 同步 webview 并以生产模式打包扩展（等价于 `vscode:prepublish`） |
| `pnpm run sync:webview` | 仅构建 UI 并同步产物到 `packages/authority-tool/dist/webview/` |
| `pnpm run lint` | `pnpm -r lint` |
| `pnpm run typecheck` | `tsc --noEmit`（扩展）+ `typecheck`（UI） |
| `pnpm run test` | 扩展集成测试（`@vscode/test-electron` + Mocha） |

也可以按包单独执行，例如：

```bash
pnpm --filter authority-ui start      # UI 本地开发服务器
pnpm --filter authority-tools compile # 仅编译扩展
```

## Webview 构建与版本同步

扩展运行时加载的是 `packages/authority-tool/dist/webview/`，该目录由 `scripts/sync-webview.mjs` 从 `authority-ui/build/` 自动生成：

1. 在 workspace 中定位 `authority-ui`，自动识别包管理器（pnpm / npm / yarn）并执行 `run build`
2. 清空并复制 `build/` → `dist/webview/`
3. 生成 `dist/webview/webview-version.json`，记录 `source`、`uiVersion`、`uiCommit`、`uiDirty`、`extensionVersion`、`syncedAt`

`pnpm run package` 与 `vscode:prepublish` 自动触发同步。可用环境变量：

- `AUTHORITY_UI_DIR`：指定 UI 项目目录（默认 `packages/authority-ui`）
- `SKIP_WEBVIEW_SYNC=1`：跳过 UI 构建与同步，仅编译扩展

> **目录重命名提示**：pnpm 的 `.pnpm` 虚拟 store 使用绝对路径软链接。若移动或重命名本工作区目录，请执行 `pnpm install --force` 重建链接。

## 依赖与安全

- 两个子包共用 TypeScript 6、ESLint 10、Rsbuild 2、@types/node 26
- `pnpm-workspace.yaml` 中的 `overrides`（`glob`、`minimatch`、`domutils`、`css-what`）统一收口传递依赖漏洞，`pnpm audit` 为 0 漏洞
- 子包说明：[packages/authority-tool/README.md](packages/authority-tool/README.md)、[packages/authority-ui/README.md](packages/authority-ui/README.md)
