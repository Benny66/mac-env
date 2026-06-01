## Context

当前项目有 9 个管理模块，数据通过两种方式获取：
1. **静态 JSON 文件** (`data/*.json`)：服务端读取后返回，占绝大多数
2. **实时 API** (`/api/zprofile`、`/api/hosts`、`/api/go/*`)：服务端执行系统命令或读取系统文件

实时数据通过 `FieldContext` 传递给 `code` 和 `go-env` 字段类型。这种模式（`useFileContent` hook → `FieldContext.Provider` → 字段组件）是本次扩展的基础。

## Goals / Non-Goals

**Goals:**
- 为 6 个模块的静态字段增加实时查询能力
- 新增 `live-text`、`live-list` 字段类型，UI 上区分实时数据与静态数据
- 统一实时数据 API 模式，与现有的 `/api/go/*` 风格一致
- 保留 JSON 文件值作为 fallback
- 实时字段为只读展示（不允许直接编辑，通过外部命令修改后刷新）

**Non-Goals:**
- 不修改 `go-env` 字段类型（已有完善的编辑+保存机制）
- 不改动 `commands`、`notes`、`textarea` 字段类型
- 不改变现有模块的保存功能（PUT /api/modules/:id）
- 不引入 WebSocket 或轮询机制（数据在页面加载时获取一次）

## Decisions

### Decision 1: 新增专用字段类型 `live-text` 和 `live-list`

- **选择**：新增独立的 `live-text`、`live-list` 字段类型
- **替代方案**：在现有 `text`/`list` 类型上加 `live: true` 标志
- **理由**：专用类型可以与编辑型字段在 UI 上有明显的视觉区分（如「实时」标记），且实时字段为只读展示，行为不同。代码上通过 registry 模式注册新组件，无需修改现有字段逻辑

### Decision 2: 独立 API 端点，一个数据源一个端点

- **选择**：`/api/brew/packages`、`/api/brew/installed`、`/api/git-config`、`/api/npm/global`、`/api/shell`、`/api/ssh/keys`、`/api/xcode`
- **替代方案**：通用端点 `/api/live/:source` 带查询参数
- **理由**：与现有 `/api/go/version`、`/api/go/env` 风格一致，每个端点职责单一，错误处理清晰

### Decision 3: 字段值使用指针字符串，JSON 值作 fallback

- **选择**：字段的 `value` 设为指针字符串（如 `"brew:packages"`），服务端解析该指针执行对应命令；JSON 文件中的旧 value 保留在新增的 `fallback` 属性中
- **替代方案**：在组件中硬编码 fallback
- **理由**：数据集中管理，用户可以通过编辑 JSON 文件修改 fallback 值。当命令执行失败（如工具未安装）时用 fallback 展示

### Decision 4: 应用加载时一次性获取所有实时数据

- **选择**：`useFileContent` hook 在 `useEffect` 中并行调用所有实时 API
- **替代方案**：切换到对应模块时才懒加载
- **理由**：与现有模式一致，实现简单。9 个 API 调用都是本地命令，延迟可忽略（<100ms），不需要懒加载的复杂度

### Decision 5: 服务端使用 `execSync` + try-catch 统一错误处理

- **选择**：每个 API 端点用 `execSync` 执行命令，try-catch 捕获错误返回 `{ error, fallback: true }`
- **替代方案**：使用 `child_process.spawn` 异步
- **理由**：命令执行时间极短（都是瞬时命令），`execSync` 代码简洁。错误时返回标记让前端使用 fallback

## Risks / Trade-offs

- **[R] brew/npm 等命令可能不存在** → 服务端捕获异常返回错误，前端展示 fallback 值并标记为「离线」
- **[R] 命令输出格式变化导致解析失败**（如 `brew list --formula` 格式变更）→ fallback 机制兜底，异常不阻塞页面
- **[R] 页面加载时执行 7+ 个系统命令，极端情况可能延迟**→ 所有命令都是瞬时返回的本地查询（无网络），实测延迟可忽略
- **[R] 实时字段只读，用户无法在 UI 中编辑**→ 这是设计意图，实时数据反映系统真实状态，修改应通过命令/配置完成

## Open Questions

- 是否需要「刷新」按钮手动重新查询实时数据？（第一版不做，页面刷新即可）
- 是否需要展示数据的获取时间戳？（第一版不做，保持简洁）
