## Why

目前 9 个模块中，除 Go 环境和 Hosts 模块的部分字段通过 `FieldContext` + 服务端 API 实时查询外，其余所有字段数据都来自 `data/*.json` 静态文件。这导致 Homebrew 已安装软件包、Git 配置、Node.js 全局包等数据都是手动维护的快照，随时可能过时，用户看到的信息与实际系统状态不一致。

## What Changes

- 新增 `live-text`、`live-list` 字段类型，用于展示实时查询的系统数据，与静态字段在 UI 上区分
- 扩展 `FieldContext` 和 `useFileContent` hook，承载新的实时数据源
- 新增 6 个服务端 API 端点：`/api/brew/*`、`/api/git-config`、`/api/npm/global`、`/api/shell`、`/api/ssh/keys`、`/api/xcode`
- **Homebrew 模块**：`installed` 改为实时检测（`which brew`），`packages` 改为实时查询（`brew list --formula`）
- **Git 模块**：`userName`、`userEmail`、`editor` 改为实时查询（`git config --global`）
- **Node.js 模块**：`globalPackages` 改为实时查询（`npm list -g --depth=0`）
- **Shell 模块**：`shell` 改为实时查询（`echo $SHELL`）
- **SSH 模块**：`keys` 改为实时查询（`ls ~/.ssh/*.pub`）
- **Xcode 模块**：`version` 改为实时查询（`xcode-select -v`），`installed` 改为实时检测（`xcode-select -p`）
- JSON 文件中的字段值保留作为 fallback（命令执行失败时使用）

## Capabilities

### New Capabilities

- `realtime-fields`: 实时字段基础设施 — 新增 live-text/live-list 字段类型、扩展 FieldContext、统一 API 端点模式、fallback 机制。所有需要展示实时系统数据的字段都通过此能力实现。

### Modified Capabilities

<!-- No existing specs to modify -->

## Impact

- **新增 API 端点**：`/api/brew/packages`、`/api/brew/installed`、`/api/git-config`、`/api/npm/global`、`/api/shell`、`/api/ssh/keys`、`/api/xcode`
- **新增前端文件**：`website/src/fields/LiveTextField.tsx`、`website/src/fields/LiveListField.tsx`
- **修改前端文件**：`website/src/fields/FieldContext.ts`、`website/src/hooks/useFileContent.ts`、`website/src/api/client.ts`、`website/src/fields/registry.ts`、`website/src/types.ts`
- **修改服务端文件**：`website/server/api.ts`
- **修改数据文件**：`data/homebrew.json`、`data/git.json`、`data/nodejs.json`、`data/shell.json`、`data/ssh.json`、`data/xcode.json`（字段 type 变更 + value 保留为 fallback）
- 不影响现有模块的保存（PUT /api/modules/:id）功能
