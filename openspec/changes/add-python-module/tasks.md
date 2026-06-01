## 1. API 端点

- [x] 1.1 新增 `/api/python/version` 端点，执行 `python3 --version`（stderr 重定向到 stdout）
- [x] 1.2 新增 `/api/python/which` 端点，执行 `which python3`
- [x] 1.3 新增 `/api/pyenv/versions` 端点，执行 `pyenv versions`，解析输出过滤 `*` 标记
- [x] 1.4 新增 `/api/pipx/list` 端点，执行 `pipx list --short`，按行分割返回包名列表
- [x] 1.5 修改 `/api/zprofile` 端点，新增 pyenv 行检测逻辑，映射到 `zprofile:pyenv`
- [x] 1.6 在 `vite.config.ts` 中注册 4 个新路由

## 2. 前端 API Client & Hook

- [x] 2.1 在 `client.ts` 中新增 4 个 API 调用函数
- [x] 2.2 在 `useFileContent.ts` 中新增 4 个 API 的并行调用，结果写入 liveData map

## 3. 模块数据文件

- [x] 3.1 创建 `data/python.json`，包含所有字段定义（manager, packageManager, installMethod, configFile, zprofileConfig, pythonVersion, pythonPath, pyenvVersions, pipxPackages, commands, notes）

## 4. 集成验证

- [x] 4.1 启动开发服务器，验证 Python 模块在侧边栏正确显示（10 个模块，含 python）
- [x] 4.2 验证所有实时字段正确查询并展示系统数据（python:version, python:which, pyenv:versions, pipx:list 均正常）
- [x] 4.3 验证 zprofile pyenv 配置正确展示（检测到 2 行 pyenv 配置）
- [x] 4.4 验证现有模块不受影响（9 个原有模块正常，共 10 个）
