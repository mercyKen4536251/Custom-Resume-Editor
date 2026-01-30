<template>
  <div class="min-h-screen bg-gray-50">
    <!-- 顶部导航 -->
    <header class="bg-white shadow-sm sticky top-0 z-10">
      <div class="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <div class="flex items-center gap-4">
          <el-button @click="navigateTo('/')" text>
            <el-icon><ArrowLeft /></el-icon>
            返回
          </el-button>
          <h1 class="text-2xl font-bold">选择模板</h1>
        </div>
      </div>
    </header>

    <!-- 模板列表 -->
    <main class="max-w-7xl mx-auto px-4 py-8">
      <div class="mb-6">
        <p class="text-gray-600">共 {{ templates.length }} 个模板，选择一个开始创建简历</p>
      </div>

      <!-- 加载状态 -->
      <div v-if="loading" class="flex justify-center items-center py-20">
        <el-icon class="is-loading" :size="32"><Loading /></el-icon>
      </div>

      <!-- 模板卡片网格 -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="template in templates" 
          :key="template.id"
          class="bg-white rounded-lg shadow-sm hover:shadow-xl transition-shadow cursor-pointer overflow-hidden group border border-gray-200"
          @click="useTemplate(template.id)"
        >
          <!-- 模板预览图 -->
          <div class="aspect-[3/4] bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
            <div class="w-full h-full flex items-center justify-center p-6">
              <div class="w-full h-full bg-white shadow-lg rounded-sm p-4 text-xs space-y-2 overflow-hidden">
                <!-- 模拟简历内容 -->
                <div class="h-3 bg-gray-800 w-1/2 rounded"></div>
                <div class="h-2 bg-gray-400 w-1/3 rounded"></div>
                <div class="h-px bg-gray-300 my-2"></div>
                <div class="space-y-1">
                  <div class="h-2 bg-gray-300 w-full rounded"></div>
                  <div class="h-2 bg-gray-300 w-5/6 rounded"></div>
                  <div class="h-2 bg-gray-300 w-4/6 rounded"></div>
                </div>
                <div class="h-px bg-gray-300 my-2"></div>
                <div class="space-y-1">
                  <div class="h-2 bg-gray-300 w-full rounded"></div>
                  <div class="h-2 bg-gray-300 w-3/4 rounded"></div>
                </div>
              </div>
            </div>
            <!-- 悬浮效果 -->
            <div class="absolute inset-0 bg-blue-500 bg-opacity-0 group-hover:bg-opacity-5 transition-opacity"></div>
          </div>

          <!-- 模板信息 -->
          <div class="p-4">
            <h3 class="font-semibold text-lg mb-1">{{ template.name }}</h3>
            <p class="text-sm text-gray-500 mb-3">{{ template.category }}</p>
            <el-button type="primary" size="small" class="w-full">
              使用此模板
            </el-button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ArrowLeft, Loading } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

useHead({
  title: '选择模板 - 简历编辑器'
})

const loading = ref(false)

// 模板列表
const templates = ref([
  { 
    id: '1', 
    name: '经典标准版', 
    category: '程序员 / 产品 / 设计通用', 
    component: 'Template1',
    description: '适合各类技术岗位，布局清晰，重点突出'
  },
  { 
    id: '2', 
    name: '简约求职版', 
    category: '通用 / 校招 / 社招', 
    component: 'Template2',
    description: '简洁大方，适合应届生和职场新人'
  },
  { 
    id: '3', 
    name: '双列紧凑版', 
    category: '实习生 / 校招', 
    component: 'Template3',
    description: '信息密度高，适合内容较多的简历'
  },
])

// 使用模板
const useTemplate = async (templateId: string) => {
  loading.value = true
  try {
    // 默认简历内容
    const defaultContent = {
      basicInfo: {
        name: '张三',
        title: '前端工程师',
        phone: '138-0000-0000',
        email: 'zhangsan@example.com',
        location: '北京',
        github: '',
        website: ''
      },
      education: '## 教育经历\n\n**北京大学** | 计算机科学与技术 | 本科 | 2018.09 - 2022.06\n\n- GPA: 3.8/4.0\n- 主修课程：数据结构、算法、操作系统、计算机网络',
      experience: '## 工作经历\n\n**字节跳动** | 前端工程师 | 2022.07 - 至今\n\n- 负责公司核心产品的前端开发工作\n- 使用 Vue3 + TypeScript 开发企业级应用\n- 优化页面性能，首屏加载时间减少 40%',
      projects: '## 项目经历\n\n**电商管理系统** | 2023.01 - 2023.06\n\n- 技术栈：Vue3 + Element Plus + Vite\n- 实现了商品管理、订单管理、数据统计等核心功能\n- 项目地址：https://github.com/xxx/project',
      skills: '## 专业技能\n\n- 熟练掌握 HTML、CSS、JavaScript、TypeScript\n- 熟悉 Vue3、React 等主流前端框架\n- 了解 Node.js、Express、Nest.js 后端开发\n- 熟悉 Git 版本控制和团队协作流程'
    }

    // 创建新简历
    const resume = await $fetch('/api/resumes', {
      method: 'POST',
      body: {
        title: '我的简历',
        templateId,
        content: JSON.stringify(defaultContent)
      }
    })
    
    ElMessage.success('创建成功')
    navigateTo(`/editor/${resume.id}`)
  } catch (error) {
    console.error('创建失败:', error)
    ElMessage.error('创建失败，请重试')
  } finally {
    loading.value = false
  }
}
</script>
