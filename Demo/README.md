# 简历编辑器

基于 Nuxt 3 的在线简历编辑工具，支持实时预览、多模板、Markdown 编辑、PDF 导出。

## ✨ 核心功能

- 📝 **Markdown 编辑**：支持 Markdown 格式，所见即所得
- 👀 **实时预览**：左右分栏，编辑即时预览
- 🎨 **多种模板**：提供 3 种专业简历模板
- ⚙️ **样式自定义**：字体大小、行高、页边距可调
- 📄 **PDF 导出**：一键导出，预览与导出完全一致
- 💾 **本地存储**：SQLite 数据库，数据安全可靠
- 🔄 **自动保存**：编辑内容自动保存，无需担心丢失

## 快速开始

### 安装

**Windows（推荐）：**
```bash
双击运行 install.bat
```

**命令行：**
```bash
npm install
npx prisma generate --schema=server/prisma/schema.prisma
npx prisma migrate dev --name init --schema=server/prisma/schema.prisma
```

### 启动

**Windows：**
```bash
双击运行 start.bat
```

**命令行：**
```bash
npm run dev
```

访问：http://localhost:3000

## 基本使用

### 1. 创建简历
- 首页点击"创建新简历"
- 选择合适的模板（经典标准版、简约求职版、双列紧凑版）
- 系统自动创建并跳转到编辑页面

### 2. 编辑简历
- **基本信息**：顶部表单填写姓名、职位、联系方式等
- **详细内容**：使用 Markdown 格式编辑教育经历、工作经历、项目经历、专业技能
- **实时预览**：右侧实时显示简历效果
- **布局切换**：点击"切换布局"可将编辑器移至右侧
- **样式设置**：点击"样式设置"调整字体大小、行高、页边距

### 3. 导出 PDF
- 点击顶部"导出 PDF"按钮
- 系统自动生成 PDF 文件并下载
- 导出的 PDF 与预览效果完全一致

### 4. 管理简历
- 首页显示所有简历卡片
- 点击卡片或"编辑"按钮进入编辑页面
- 点击"删除"按钮删除简历（需确认）

## Markdown 语法示例

```markdown
## 工作经历

**字节跳动** | 前端工程师 | 2022.07 - 至今

- 负责公司核心产品的前端开发工作
- 使用 Vue3 + TypeScript 开发企业级应用
- 优化页面性能，首屏加载时间减少 40%

## 项目经历

**电商管理系统** | 2023.01 - 2023.06

- 技术栈：Vue3 + Element Plus + Vite
- 实现了商品管理、订单管理、数据统计等核心功能
- 项目地址：https://github.com/xxx/project
```

## 可用脚本

| 脚本 | 功能 |
|------|------|
| `install.bat` | 安装所有依赖并初始化数据库 |
| `start.bat` | 启动开发服务器 |
| `view-db.bat` | 查看数据库（Prisma Studio） |
| `reset-db.bat` | 重置数据库（⚠️ 删除所有数据） |

## 技术栈

- **前端框架**：Nuxt 3 + Vue 3 + TypeScript
- **UI 组件**：Element Plus + Tailwind CSS
- **数据库**：Prisma + SQLite
- **Markdown**：marked
- **PDF 导出**：Puppeteer

## 项目结构

```
Demo/
├── pages/              # 页面（自动路由）
│   ├── index.vue       # 首页（简历列表）
│   ├── templates.vue   # 模板选择页
│   └── editor/[id].vue # 简历编辑页
├── components/         # Vue 组件
│   └── ResumeTemplate1.vue  # 简历模板组件
├── server/            # 后端 API + 数据库
│   ├── api/           # API 路由
│   └── prisma/        # 数据库配置
├── data/              # 数据库文件（SQLite）
└── docs/              # 技术文档
```

## 数据库

- **位置**：`Demo/data/resume.db`
- **查看**：运行 `view-db.bat` 打开 Prisma Studio
- **备份**：复制 `data/resume.db` 文件即可
- **重置**：运行 `reset-db.bat`（⚠️ 会删除所有数据）

## 常见问题

### Puppeteer 下载慢？
```bash
# Windows PowerShell
$env:PUPPETEER_DOWNLOAD_HOST="https://registry.npmmirror.com/-/binary/chrome-for-testing"
npm install
```

### 端口被占用？
创建 `.env` 文件：
```
PORT=3001
```

### 数据库迁移失败？
```bash
# 删除旧的迁移记录
rmdir /s /q server\prisma\migrations
# 重新初始化
npx prisma migrate dev --name init --schema=server/prisma/schema.prisma
```

## 开发文档

- [开发指南](./docs/DEVELOPMENT.md) - 技术细节、API、数据库模型
- [AI 协作规则](./AGENTS.md) - AI 编码规范和约束

## 环境要求

- Node.js >= 18.0.0
- npm >= 9.0.0

## License

MIT
