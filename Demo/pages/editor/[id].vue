<template>
  <div class="h-screen flex flex-col bg-gray-50">
    <!-- 顶部工具栏 -->
    <header class="bg-white shadow-sm border-b z-10">
      <div class="px-4 py-3 flex justify-between items-center">
        <div class="flex items-center gap-4">
          <el-button @click="navigateTo('/')" text>
            <el-icon><ArrowLeft /></el-icon>
            返回
          </el-button>
          <el-input 
            v-model="resumeTitle" 
            placeholder="简历标题"
            class="w-64"
            @blur="saveResume"
          />
          <span v-if="saving" class="text-sm text-gray-400 flex items-center gap-1">
            <el-icon class="is-loading"><Loading /></el-icon>
            保存中...
          </span>
          <span v-else-if="lastSaved" class="text-sm text-gray-400">
            {{ lastSaved }}
          </span>
        </div>

        <div class="flex items-center gap-2">
          <!-- 样式设置 -->
          <el-popover placement="bottom" :width="280" trigger="click">
            <template #reference>
              <el-button text>
                <el-icon><Setting /></el-icon>
                样式设置
              </el-button>
            </template>
            <div class="space-y-4">
              <div>
                <label class="text-sm text-gray-600 mb-2 block">字体大小</label>
                <el-slider v-model="styleConfig.fontSize" :min="12" :max="18" :step="1" />
                <span class="text-xs text-gray-500">{{ styleConfig.fontSize }}px</span>
              </div>
              <div>
                <label class="text-sm text-gray-600 mb-2 block">行高</label>
                <el-slider v-model="styleConfig.lineHeight" :min="1.2" :max="2.0" :step="0.1" />
                <span class="text-xs text-gray-500">{{ styleConfig.lineHeight }}</span>
              </div>
              <div>
                <label class="text-sm text-gray-600 mb-2 block">页边距</label>
                <el-slider v-model="styleConfig.padding" :min="20" :max="60" :step="5" />
                <span class="text-xs text-gray-500">{{ styleConfig.padding }}px</span>
              </div>
            </div>
          </el-popover>

          <!-- 布局切换 -->
          <el-button @click="toggleLayout" text>
            <el-icon><Sort /></el-icon>
            {{ isReverse ? '编辑器在右' : '编辑器在左' }}
          </el-button>
          
          <!-- 导出PDF -->
          <el-button type="primary" @click="exportPDF" :loading="exporting">
            <el-icon><Download /></el-icon>
            导出PDF
          </el-button>
        </div>
      </div>
    </header>

    <!-- 编辑器主体 -->
    <main class="flex-1 flex overflow-hidden">
      <!-- 编辑区 -->
      <div 
        :class="[
          'flex-1 overflow-auto bg-white border-r',
          isReverse ? 'order-2' : 'order-1'
        ]"
      >
        <div class="h-full flex flex-col">
          <!-- 基本信息表单 -->
          <div class="border-b p-4 bg-gray-50">
            <h3 class="text-sm font-semibold mb-3 text-gray-700">基本信息</h3>
            <div class="grid grid-cols-2 gap-3">
              <el-input v-model="resumeData.basicInfo.name" placeholder="姓名" size="small" @input="autoSave" />
              <el-input v-model="resumeData.basicInfo.title" placeholder="职位" size="small" @input="autoSave" />
              <el-input v-model="resumeData.basicInfo.phone" placeholder="手机号" size="small" @input="autoSave" />
              <el-input v-model="resumeData.basicInfo.email" placeholder="邮箱" size="small" @input="autoSave" />
              <el-input v-model="resumeData.basicInfo.location" placeholder="所在地" size="small" @input="autoSave" />
              <el-input v-model="resumeData.basicInfo.github" placeholder="GitHub (选填)" size="small" @input="autoSave" />
            </div>
          </div>

          <!-- Markdown 编辑区 -->
          <div class="flex-1 overflow-auto p-4">
            <div class="space-y-4">
              <!-- 教育经历 -->
              <div>
                <label class="text-sm font-semibold text-gray-700 mb-2 block">教育经历</label>
                <el-input
                  v-model="resumeData.education"
                  type="textarea"
                  :rows="6"
                  placeholder="支持 Markdown 格式..."
                  @input="autoSave"
                />
              </div>

              <!-- 工作经历 -->
              <div>
                <label class="text-sm font-semibold text-gray-700 mb-2 block">工作经历</label>
                <el-input
                  v-model="resumeData.experience"
                  type="textarea"
                  :rows="8"
                  placeholder="支持 Markdown 格式..."
                  @input="autoSave"
                />
              </div>

              <!-- 项目经历 -->
              <div>
                <label class="text-sm font-semibold text-gray-700 mb-2 block">项目经历</label>
                <el-input
                  v-model="resumeData.projects"
                  type="textarea"
                  :rows="8"
                  placeholder="支持 Markdown 格式..."
                  @input="autoSave"
                />
              </div>

              <!-- 专业技能 -->
              <div>
                <label class="text-sm font-semibold text-gray-700 mb-2 block">专业技能</label>
                <el-input
                  v-model="resumeData.skills"
                  type="textarea"
                  :rows="6"
                  placeholder="支持 Markdown 格式..."
                  @input="autoSave"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 预览区 -->
      <div 
        :class="[
          'flex-1 overflow-auto bg-gray-100',
          isReverse ? 'order-1' : 'order-2'
        ]"
      >
        <div class="p-6 min-h-full flex items-start justify-center">
          <!-- A4 纸张预览 -->
          <div 
            ref="previewRef"
            class="bg-white shadow-2xl"
            :style="{
              width: '210mm',
              minHeight: '297mm',
              padding: `${styleConfig.padding}px`,
              fontSize: `${styleConfig.fontSize}px`,
              lineHeight: styleConfig.lineHeight
            }"
          >
            <ResumeTemplate1 
              :data="resumeData" 
              :style-config="styleConfig"
            />
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ArrowLeft, Sort, Download, Loading, Setting } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { useDebounceFn } from '@vueuse/core'
import { marked } from 'marked'

const route = useRoute()
const resumeId = route.params.id as string

useHead({
  title: '编辑简历 - 简历编辑器'
})

// 简历数据
const resumeTitle = ref('未命名简历')
const isReverse = ref(false)
const saving = ref(false)
const exporting = ref(false)
const lastSaved = ref('')
const previewRef = ref<HTMLElement>()

// 样式配置
const styleConfig = ref({
  fontSize: 14,
  lineHeight: 1.6,
  padding: 40
})

// 简历内容
const resumeData = ref({
  basicInfo: {
    name: '',
    title: '',
    phone: '',
    email: '',
    location: '',
    github: '',
    website: ''
  },
  education: '',
  experience: '',
  projects: '',
  skills: ''
})

// 自动保存定时器
let saveTimer: NodeJS.Timeout | null = null

// 切换布局
const toggleLayout = () => {
  isReverse.value = !isReverse.value
  ElMessage.success(isReverse.value ? '编辑器已移至右侧' : '编辑器已移至左侧')
}

// 防抖保存
const debouncedSave = useDebounceFn(() => {
  saveResume()
}, 1000)

// 自动保存
const autoSave = () => {
  debouncedSave()
}

// 保存简历
const saveResume = async () => {
  if (saving.value) return
  
  saving.value = true
  try {
    await $fetch(`/api/resumes/${resumeId}`, {
      method: 'PUT',
      body: {
        title: resumeTitle.value,
        content: JSON.stringify(resumeData.value)
      }
    })
    lastSaved.value = '刚刚保存'
    setTimeout(() => {
      lastSaved.value = ''
    }, 3000)
  } catch (error) {
    console.error('保存失败:', error)
    ElMessage.error('保存失败')
  } finally {
    saving.value = false
  }
}

// 导出PDF
const exportPDF = async () => {
  exporting.value = true
  ElMessage.info('正在生成 PDF，首次使用需要下载浏览器内核，请耐心等待...')
  
  try {
    // 调用后端API生成PDF
    const blob = await $fetch(`/api/resumes/${resumeId}/export`, {
      method: 'POST',
      body: {
        html: previewRef.value?.innerHTML,
        styleConfig: styleConfig.value
      },
      responseType: 'blob'
    })
    
    // 下载文件
    const url = URL.createObjectURL(blob as Blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${resumeTitle.value || '简历'}.pdf`
    a.click()
    URL.revokeObjectURL(url)
    
    ElMessage.success('导出成功')
  } catch (error) {
    console.error('导出失败:', error)
    ElMessage.error('导出失败，请重试')
  } finally {
    exporting.value = false
  }
}

// 加载简历数据
const loadResume = async () => {
  try {
    const resumes = await $fetch('/api/resumes')
    const resume = resumes.find((r: any) => r.id === resumeId)
    
    if (resume) {
      resumeTitle.value = resume.title
      const content = JSON.parse(resume.content)
      resumeData.value = content
    }
  } catch (error) {
    console.error('加载失败:', error)
    ElMessage.error('加载简历失败')
  }
}

onMounted(() => {
  loadResume()
})

// 页面离开前保存
onBeforeUnmount(() => {
  if (saveTimer) {
    clearTimeout(saveTimer)
    saveResume()
  }
})
</script>
