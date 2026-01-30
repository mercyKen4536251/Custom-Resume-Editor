<template>
  <div class="min-h-screen bg-gray-50">
    <!-- 顶部导航 -->
    <header class="bg-white shadow-sm sticky top-0 z-10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
        <div class="flex items-center gap-3">
          <el-icon :size="32" class="text-blue-600">
            <Document />
          </el-icon>
          <h1 class="text-2xl font-bold text-gray-800">简历编辑器</h1>
        </div>
        <el-button type="primary" @click="navigateTo('/templates')">
          <el-icon class="mr-2"><Plus /></el-icon>
          创建新简历
        </el-button>
      </div>
    </header>

    <!-- 简历列表 -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <!-- 统计信息 -->
      <div class="mb-6">
        <h2 class="text-xl font-bold text-gray-800 mb-1">我的简历</h2>
        <p class="text-sm text-gray-500">共 {{ resumes.length }} 份简历</p>
      </div>

      <!-- 加载状态 -->
      <div v-if="loading" class="flex justify-center items-center py-20">
        <el-icon class="is-loading" :size="32" color="#409EFF">
          <Loading />
        </el-icon>
      </div>

      <!-- 简历卡片网格 -->
      <div v-else class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        <!-- 简历卡片 -->
        <div 
          v-for="resume in resumes" 
          :key="resume.id"
          class="bg-white rounded-lg shadow-sm hover:shadow-md transition-all p-4 cursor-pointer border border-gray-100 hover:border-blue-300 group"
          @click="navigateTo(`/editor/${resume.id}`)"
        >
          <!-- 简历预览缩略图 -->
          <div class="aspect-[3/4] bg-gradient-to-br from-blue-50 to-gray-50 rounded mb-3 flex items-center justify-center">
            <el-icon :size="32" class="text-gray-300">
              <Document />
            </el-icon>
          </div>

          <!-- 简历信息 -->
          <div class="mb-3">
            <h3 class="font-medium text-sm mb-1 text-gray-800 group-hover:text-blue-600 transition-colors truncate">
              {{ resume.title }}
            </h3>
            <p class="text-xs text-gray-400">
              {{ formatDate(resume.updatedAt) }}
            </p>
          </div>

          <!-- 操作按钮 -->
          <div class="flex gap-1">
            <el-button 
              size="small" 
              type="primary" 
              class="flex-1"
              @click.stop="navigateTo(`/editor/${resume.id}`)"
            >
              编辑
            </el-button>
            <el-button 
              size="small" 
              type="danger" 
              @click.stop="confirmDelete(resume)"
            >
              <el-icon><Delete /></el-icon>
            </el-button>
          </div>
        </div>

        <!-- 创建新简历卡片 -->
        <div 
          class="bg-white rounded-lg border-2 border-dashed border-gray-300 p-4 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all group"
          @click="navigateTo('/templates')"
        >
          <div class="aspect-[3/4] w-full flex flex-col items-center justify-center">
            <el-icon :size="40" class="text-gray-400 group-hover:text-blue-500 mb-2 transition-colors">
              <Plus />
            </el-icon>
            <span class="text-sm text-gray-500 group-hover:text-blue-600 font-medium transition-colors">创建新简历</span>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { Plus, Document, Delete, Loading } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'
import relativeTime from 'dayjs/plugin/relativeTime'

dayjs.extend(relativeTime)
dayjs.locale('zh-cn')

// 页面标题
useHead({
  title: '我的简历'
})

// 简历列表
const resumes = ref([])
const loading = ref(true)

// 获取简历列表
const fetchResumes = async () => {
  loading.value = true
  try {
    const data = await $fetch('/api/resumes')
    resumes.value = data
  } catch (error) {
    ElMessage.error('获取简历列表失败')
    console.error(error)
  } finally {
    loading.value = false
  }
}

// 确认删除
const confirmDelete = async (resume: any) => {
  try {
    await ElMessageBox.confirm(
      `确定要删除简历"${resume.title}"吗？此操作不可恢复。`,
      '删除确认',
      {
        confirmButtonText: '确定删除',
        cancelButtonText: '取消',
        type: 'warning',
        confirmButtonClass: 'el-button--danger'
      }
    )
    
    await deleteResume(resume.id)
  } catch (error) {
    // 用户取消删除
  }
}

// 删除简历
const deleteResume = async (id: string) => {
  try {
    await $fetch(`/api/resumes/${id}`, { method: 'DELETE' })
    ElMessage.success('删除成功')
    fetchResumes()
  } catch (error) {
    ElMessage.error('删除失败')
    console.error(error)
  }
}

// 格式化日期
const formatDate = (date: string) => {
  return dayjs(date).fromNow()
}

// 页面加载时获取数据
onMounted(() => {
  fetchResumes()
})
</script>
