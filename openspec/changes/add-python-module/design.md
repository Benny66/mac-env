## Context

项目已有 9 个模块，其中 `add-realtime-fields` 变更已建立了完整的实时字段基础设施（`live-text`、`live-list` 字段类型 + `FieldContext.liveData` + API 端点模式）。本次变更完全复用该基础设施，只需新增模块数据文件和对应的 API 端点。

Python 环境在开发机上的架构：
- **pyenv**（版本管理）：通过 Homebrew 安装，`pyenv versions` 列出已安装版本
- **pipx**（全局包管理）：通过 Homebrew 安装，`pipx list` 列出已安装的全局工具
- **python**：由 pyenv 管理，`python --version` 和 `which python` 查询当前版本和路径
- **~/.zprofile**：已配置 pyenv 初始化脚本

## Goals / Non-Goals

**Goals:**
- 新增 Python 环境模块，展示 pyenv 版本、pipx 包、Python 版本/路径
- 4 个实时字段通过 `live-text`/`live-list` 展示
- zprofile 中的 pyenv 配置通过 `code` 字段展示（复用现有机制）
- 常用命令通过 `commands` 字段展示

**Non-Goals:**
- 不新增字段类型（复用 `live-text`、`live-list`、`code`、`text`、`commands`、`textarea`）
- 不修改现有模块
- 不引入 pip/conda 等额外的包管理器

## Decisions

### Decision 1: 模块字段设计

| 字段 | 类型 | 指针 | API | 说明 |
|---|---|---|---|---|
| `manager` | text | — | — | pyenv（静态） |
| `packageManager` | text | — | — | pipx（静态） |
| `installMethod` | text | — | — | brew install pyenv pipx（静态） |
| `configFile` | text | — | — | ~/.zprofile（静态） |
| `zprofileConfig` | code | `zprofile:pyenv` | 现有 /api/zprofile | 复用，需补充 pyenv 行解析 |
| `pythonVersion` | live-text | `python:version` | /api/python/version | `python --version` |
| `pythonPath` | live-text | `python:which` | /api/python/which | `which python` |
| `pyenvVersions` | live-list | `pyenv:versions` | /api/pyenv/versions | `pyenv versions` |
| `pipxPackages` | live-list | `pipx:list` | /api/pipx/list | `pipx list --short` |
| `commands` | commands | — | — | 常用命令参考 |
| `notes` | textarea | — | — | 用户备注 |

### Decision 2: API 端点设计

- `/api/python/version` → `execSync('python --version')` → `{ version }`
- `/api/python/which` → `execSync('which python')` → `{ path }`
- `/api/pyenv/versions` → `execSync('pyenv versions')` → 解析输出行，去掉 `*` 标记，返回版本列表
- `/api/pipx/list` → `execSync('pipx list --short')` → 按行分割返回包名列表

### Decision 3: zprofile pyenv 配置解析

复用现有 `/api/zprofile` 端点，在服务端新增 pyenv 行的检测逻辑（检查是否含 `pyenv` 关键字），映射到 `zprofile:pyenv` 指针。Go 模块的 `code` 字段（`zprofile:goenv`）和 Node.js 的（`zprofile:nvm`）已使用此模式。

## Risks / Trade-offs

- **[R] pyenv 或 pipx 未安装** → API 返回 error，前端展示 fallback 值 + 离线标记
- **[R] `pyenv versions` 输出格式包含 `*` 标记当前版本** → 服务端解析时过滤 `*`，只保留版本名
- **[R] pipx list 输出可能包含额外信息（如 package version）** → 使用 `--short` 参数只输出包名
- **[R] python 可能指向系统 Python 而非 pyenv 管理版本** → `which python` 如实展示路径，用户自行判断

## Open Questions

- 是否需要 `pipx` 安装状态检测？（第一版通过 `pipxPackages` 的 live-list 间接体现）
