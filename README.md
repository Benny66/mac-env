# Mac 开发环境配置

本仓库记录这台 Mac 的开发环境配置，通过 **[管理站点](http://localhost:5173)** 可视化查看与编辑各模块，所有数据支持实时查询。

```bash
cd website && npm install && npm run dev
```

## 模块概览

| 模块 | 说明 |
|---|---|
| Homebrew | 包管理器，已安装公式实时查询 |
| Python 环境 | pyenv 版本管理 + pipx 全局包管理 |
| Node.js 环境 | nvm 版本管理，全局 npm 包实时查询 |
| Go 环境 | goenv 版本管理，go env 实时查询 |
| Git 配置 | 全局 Git 配置实时查询 |
| SSH 配置 | SSH 密钥列表实时查询 |
| Shell 配置 | 当前 Shell、配置文件管理 |
| Hosts 配置 | `/etc/hosts` 文件实时查看 |
| Xcode CLI | 命令行工具版本与状态实时查询 |
| HSTS 强制跳转 | 浏览器 HSTS 问题解决指南 |

## 技术栈

- **前端**：React 19 + TypeScript + Vite 8
- **后端**：Vite 中间件（Node.js API）
- **数据**：JSON 文件存储 + 系统命令实时查询
