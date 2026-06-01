## Why

当前项目覆盖了 Node.js、Go、Git、Homebrew 等开发环境模块，但缺少 Python 环境模块。Python 是该机器的重要开发语言（pyenv 已通过 Homebrew 安装，pipx 用于全局包管理），需要一个模块来集中管理和查看 Python 环境状态。

## What Changes

- 新增 `data/python.json` 模块配置文件，包含版本管理（pyenv）、包管理（pipx）、安装方式（brew）、环境变量配置（~/.zprofile）
- 新增 4 个实时查询 API 端点：`/api/python/version`、`/api/python/which`、`/api/pyenv/versions`、`/api/pipx/list`
- 模块字段使用现有的 `live-text`、`live-list`、`code`、`commands` 等字段类型，与现有模块风格一致
- 复用 `realtime-fields` 的 FieldContext 机制，无需新增字段类型

## Capabilities

### New Capabilities

- `python-module`: Python 环境模块 — 展示 pyenv 版本管理、pipx 包管理、Python 版本、安装路径，通过实时 API 查询系统状态。

### Modified Capabilities

<!-- No existing specs to modify -->

## Impact

- **新增文件**：`data/python.json`
- **新增 API 端点**：`/api/python/version`、`/api/python/which`、`/api/pyenv/versions`、`/api/pipx/list`
- **修改文件**：`website/server/api.ts`（+4 handlers）、`website/vite.config.ts`（+4 routes）、`website/src/api/client.ts`（+4 functions）、`website/src/hooks/useFileContent.ts`（+4 API calls → liveData mapping）
