# 开发指南

技术细节和开发参考文档。

## 技术栈

### 前端
- **Nuxt 3**: 全栈框架
- **Vue 3**: Composition API
- **TypeScript**: 类型安全
- **Element Plus**: UI 组件
- **Tailwind CSS**: 样式

### 后端
- **Nuxt Server Routes**: API
- **Prisma**: ORM
- **SQLite**: 数据库

### 工具
- **Vditor**: Markdown 编辑器
- **Puppeteer**: PDF 生成
- **VueUse**: Vue 工具库

## 项目结构

```
Demo/
├── pages/                  # 页面（Nuxt 自动路由）
│   ├── index.vue          # 首页 - 简历列表
│   ├── templates.vue      # 模板选择
│   └── editor/[id].vue    # 编辑器
│
├── components/            # Vue 组件
│   ├── ResumeEditor.vue  # 编辑器组件
│   ├── ResumePreview.vue # 预览组件
│   └── TemplateCard.vue  # 模板卡片
│
├── server/               # 后端
│   ├── api/             # API 路由
│   │   └── resumes/
│   │       ├── index.get.ts    # GET /api/resumes
│   │       ├── index.post.ts   # POST /api/resumes
│   │       └── [id].delete.ts  # DELETE /api/resumes/:id
│   └── prisma/
│       └── schema.prisma # 数据库模型
│
├── templates/            # 简历模板
│   ├── Template1.vue
│   └── Template2.vue
│
├── composables/          # 组合式函数
│   ├── useResume.ts     # 简历状态
│   └── usePDF.ts        # PDF 导出
│
├── utils/               # 工具函数
│   └── exportPDF.ts    # PDF 生成
│
└── data/                # 数据库文件
    └── resume.db       # SQLite
```

## 数据库模型

```prisma
model Resume {
  id         String   @id @default(cuid())
  title      String
  templateId String
  content    String   // JSON 字符串
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt
}

model Template {
  id        String   @id @default(cuid())
  name      String
  thumbnail String
  category  String
  component String
  createdAt DateTime @default(now())
}
```

## API 路由

### GET /api/resumes
获取所有简历

**Response:**
```typescript
Resume[]
```

### POST /api/resumes
创建新简历

**Body:**
```typescript
{
  title: string
  templateId: string
  content: string // JSON
}
```

**Response:**
```typescript
Resume
```

### DELETE /api/resumes/:id
删除简历

**Response:**
```typescript
{ success: boolean }
```

## 开发命令

```bash
# 开发
npm run dev              # 启动开发服务器
npm run build            # 构建生产版本
npm run preview          # 预览生产版本

# 数据库
npx prisma studio        # 查看数据库
npx prisma migrate dev   # 创建迁移
npx prisma generate      # 生成客户端
```

## 添加新功能

### 1. 创建组件
```bash
touch components/MyComponent.vue
```

### 2. 创建页面
```bash
touch pages/my-page.vue
# 自动路由：/my-page
```

### 3. 创建 API
```bash
touch server/api/my-endpoint.get.ts
# 自动路由：/api/my-endpoint
```

### 4. 更新数据库
```bash
# 1. 编辑 server/prisma/schema.prisma
# 2. 创建迁移
npx prisma migrate dev --name my_change --schema=server/prisma/schema.prisma
# 3. 生成客户端
npx prisma generate --schema=server/prisma/schema.prisma
```

## 编码规范

详见 [AGENTS.md](./AGENTS.md)

## 开发路线图

### 当前阶段
- [x] 项目框架
- [x] 基础页面
- [x] 数据库模型
- [x] API 路由
- [ ] 编辑器组件
- [ ] 预览组件
- [ ] 模板组件

### 下一阶段
- [ ] Markdown 编辑器
- [ ] PDF 导出
- [ ] 样式自定义
- [ ] 更多模板

### 未来计划
- [ ] AI 优化建议
- [ ] 云端同步
- [ ] 协作功能
