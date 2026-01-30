# AI 协作规则

本文档为 AI 编码助手提供项目规范和约束，确保代码一致性和质量。

## 基本原则

### 1. 文档规则
- ❌ 若非必要或用户明确要求，不允许额外创建文档
- ✅ 代码注释要清晰，但不要过度注释
- ✅ 重要的架构决策记录在 docs/DEVELOPMENT.md

### 2. 语言规则
- ✅ 用户交流默认使用中文
- ✅ 代码、注释、变量名使用英文
- ✅ bat 脚本输出使用英文（避免乱码）
- ✅ 文档使用中文

### 3. 代码风格
- ✅ 使用 TypeScript，避免 `any`
- ✅ Vue 组件使用 Composition API (`<script setup>`)
- ✅ 组件名 PascalCase，文件名 kebab-case
- ✅ 使用 Tailwind CSS，避免内联样式

## 项目约束

### 技术栈限制
```
框架：Nuxt 3 + Vue 3
UI：Element Plus + Tailwind CSS
数据库：Prisma + SQLite
编辑器：Vditor
PDF：Puppeteer
```

**如果你想要引入其他的框架依赖，必须先向user说明和申请。**

### 文件组织
```
pages/       - 页面组件（Nuxt 自动路由）
components/  - 可复用组件
server/api/  - API 路由
templates/   - 简历模板组件
composables/ - 组合式函数
utils/       - 工具函数
```

### 数据库规则
- ✅ 所有数据库操作使用 Prisma
- ✅ 数据库文件位置：`data/resume.db`
- ✅ Schema 位置：`server/prisma/schema.prisma`
- ❌ 不要直接操作 SQLite 文件

### API 规则
- ✅ API 路由放在 `server/api/`
- ✅ 使用 Nuxt 的 `defineEventHandler`
- ✅ 错误处理使用 `createError`
- ✅ RESTful 命名：`resumes.get.ts`, `resumes.post.ts`

## 编码规范

### Vue 组件
```vue
<template>
  <!-- 使用 Tailwind CSS -->
  <div class="flex items-center gap-4">
    <!-- Element Plus 组件 -->
    <el-button type="primary" @click="handleClick">
      按钮
    </el-button>
  </div>
</template>

<script setup lang="ts">
// 使用 TypeScript
interface Props {
  title: string
}

const props = defineProps<Props>()

// 使用 ref/reactive
const count = ref(0)

// 函数命名：camelCase
const handleClick = () => {
  count.value++
}
</script>
```

### API 路由
```typescript
// server/api/resumes/index.get.ts
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  try {
    const resumes = await prisma.resume.findMany()
    return resumes
  } catch (error) {
    throw createError({
      statusCode: 500,
      message: 'Failed to fetch resumes'
    })
  }
})
```

### 数据库操作
```typescript
// 使用 Prisma Client
const resume = await prisma.resume.create({
  data: {
    title: 'My Resume',
    templateId: '1',
    content: JSON.stringify(data)
  }
})
```

## 开发流程

### 添加新功能
1. 先在 `components/` 创建组件
2. 在 `pages/` 中使用组件
3. 如需 API，在 `server/api/` 添加路由
4. 如需数据库，更新 `schema.prisma` 并迁移

### 修改数据库
```bash
# 1. 编辑 schema.prisma
# 2. 创建迁移
npx prisma migrate dev --name change_name --schema=server/prisma/schema.prisma
# 3. 生成客户端
npx prisma generate --schema=server/prisma/schema.prisma
```

### 测试流程
1. 启动开发服务器：`npm run dev`
2. 手动测试功能
3. 使用 `view-db.bat` 检查数据库
4. 确认无误后提交代码

## 常见任务

### 创建新页面
```bash
# 在 pages/ 创建文件，Nuxt 自动生成路由
touch pages/my-page.vue
# 访问：http://localhost:3000/my-page
```

### 创建新组件
```bash
# 在 components/ 创建文件
touch components/MyComponent.vue
# 在页面中直接使用 <MyComponent />
```

### 创建新 API
```bash
# 在 server/api/ 创建文件
touch server/api/my-endpoint.get.ts
# 访问：http://localhost:3000/api/my-endpoint
```

## 禁止事项

❌ 不要修改 `.nuxt/` 目录（自动生成）
❌ 不要直接修改 `node_modules/`
❌ 不要提交 `data/resume.db` 到 Git（已在 .gitignore）
❌ 不要使用 `any` 类型
❌ 不要创建过多文档文件
❌ 不要引入未经讨论的新依赖

## 优先级

1. **功能正确** > 代码优雅
2. **用户体验** > 技术炫技
3. **简单直接** > 过度设计
4. **可维护性** > 性能优化（除非性能是瓶颈）

## 提交规范

```bash
# 提交信息格式
feat: 添加新功能
fix: 修复 bug
docs: 更新文档
style: 代码格式调整
refactor: 重构代码
test: 添加测试
chore: 构建/工具变动
```

## 需要帮助？

- 查看 [DEVELOPMENT.md](./DEVELOPMENT.md) 了解技术细节
- 查看 [README.md](../README.md) 了解项目概况
- 查看代码中的注释和类型定义
