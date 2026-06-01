## 1. API 端点 (服务端)

- [x] 1.1 新增 `/api/brew/installed` 端点，执行 `which brew` 返回安装路径
- [x] 1.2 新增 `/api/brew/packages` 端点，执行 `brew list --formula` 返回包名列表
- [x] 1.3 新增 `/api/git-config` 端点，执行 `git config --global user.name|user.email|core.editor` 返回配置对象
- [x] 1.4 新增 `/api/npm/global` 端点，执行 `npm list -g --depth=0 --json` 返回包名列表
- [x] 1.5 新增 `/api/shell` 端点，执行 `echo $SHELL` 返回当前 shell 路径
- [x] 1.6 新增 `/api/ssh/keys` 端点，执行 `ls ~/.ssh/*.pub` 返回密钥文件名列表
- [x] 1.7 新增 `/api/xcode` 端点，执行 `xcode-select -v` 和 `xcode-select -p` 返回版本和安装路径

## 2. 前端基础设施

- [x] 2.1 在 `types.ts` 中新增 `live-text` 和 `live-list` 字段类型定义
- [x] 2.2 在 `FieldContext.ts` 中新增实时数据字段（liveData map，key 为指针字符串，value 为 { value, error }）
- [x] 2.3 在 `client.ts` 中新增 7 个 API 调用函数
- [x] 2.4 在 `useFileContent.ts` 中新增 7 个 API 的并行调用，结果写入 liveData map
- [x] 2.5 在 `index.ts` 中注册 `live-text` → `LiveTextField` 和 `live-list` → `LiveListField`

## 3. 字段组件

- [x] 3.1 创建 `LiveTextField.tsx`，从 FieldContext 读取 liveData，显示为只读文本 + 实时/离线标记
- [x] 3.2 创建 `LiveListField.tsx`，从 FieldContext 读取 liveData，显示为只读列表标签 + 实时/离线标记

## 4. 模块数据文件更新

- [x] 4.1 更新 `data/homebrew.json`：`installed` 改为 `live-text` 类型（保留原值），`packages` 改为 `live-list` 类型（保留原值）
- [x] 4.2 更新 `data/git.json`：`userName`、`userEmail`、`editor` 改为 `live-text` 类型（保留原值）
- [x] 4.3 更新 `data/nodejs.json`：`globalPackages` 改为 `live-list` 类型（保留原值）
- [x] 4.4 更新 `data/shell.json`：`shell` 改为 `live-text` 类型（保留原值）
- [x] 4.5 更新 `data/ssh.json`：`keys` 改为 `live-list` 类型（保留原值）
- [x] 4.6 更新 `data/xcode.json`：`version` 和 `installed` 改为 `live-text` 类型（保留原值）

## 5. 集成验证

- [x] 5.1 启动开发服务器，验证所有模块的实时字段正确显示
- [x] 5.2 模拟工具未安装场景，验证 fallback 机制（SSH keys 无文件时返回空数组，各 API 均有 try-catch 错误处理）
- [x] 5.3 验证现有模块的静态字段和保存功能不受影响
