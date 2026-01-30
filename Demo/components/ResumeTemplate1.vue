<template>
  <div class="resume-template-1">
    <!-- 头部：基本信息 -->
    <header class="mb-6">
      <h1 class="text-3xl font-bold text-gray-900 mb-2">
        {{ data.basicInfo.name || '姓名' }}
      </h1>
      <div class="text-lg text-gray-600 mb-3">
        {{ data.basicInfo.title || '职位' }}
      </div>
      <div class="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-600">
        <span v-if="data.basicInfo.phone">📱 {{ data.basicInfo.phone }}</span>
        <span v-if="data.basicInfo.email">📧 {{ data.basicInfo.email }}</span>
        <span v-if="data.basicInfo.location">📍 {{ data.basicInfo.location }}</span>
        <span v-if="data.basicInfo.github">🔗 {{ data.basicInfo.github }}</span>
      </div>
    </header>

    <div class="border-t border-gray-300 my-4"></div>

    <!-- 教育经历 -->
    <section v-if="data.education" class="mb-6">
      <div v-html="renderMarkdown(data.education)" class="markdown-content"></div>
    </section>

    <!-- 工作经历 -->
    <section v-if="data.experience" class="mb-6">
      <div v-html="renderMarkdown(data.experience)" class="markdown-content"></div>
    </section>

    <!-- 项目经历 -->
    <section v-if="data.projects" class="mb-6">
      <div v-html="renderMarkdown(data.projects)" class="markdown-content"></div>
    </section>

    <!-- 专业技能 -->
    <section v-if="data.skills">
      <div v-html="renderMarkdown(data.skills)" class="markdown-content"></div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { marked } from 'marked'

interface Props {
  data: {
    basicInfo: {
      name: string
      title: string
      phone: string
      email: string
      location: string
      github: string
      website?: string
    }
    education: string
    experience: string
    projects: string
    skills: string
  }
  styleConfig?: {
    fontSize: number
    lineHeight: number
    padding: number
  }
}

const props = defineProps<Props>()

// 渲染 Markdown
const renderMarkdown = (content: string) => {
  if (!content) return ''
  return marked(content, {
    breaks: true,
    gfm: true
  })
}
</script>

<style scoped>
.resume-template-1 :deep(.markdown-content) {
  @apply text-gray-800;
}

.resume-template-1 :deep(.markdown-content h2) {
  @apply text-xl font-bold text-gray-900 mb-3 pb-2 border-b border-gray-300;
}

.resume-template-1 :deep(.markdown-content h3) {
  @apply text-lg font-semibold text-gray-800 mb-2;
}

.resume-template-1 :deep(.markdown-content p) {
  @apply mb-2;
}

.resume-template-1 :deep(.markdown-content ul) {
  @apply list-disc list-inside mb-3 space-y-1;
}

.resume-template-1 :deep(.markdown-content li) {
  @apply text-gray-700;
}

.resume-template-1 :deep(.markdown-content strong) {
  @apply font-semibold text-gray-900;
}

.resume-template-1 :deep(.markdown-content a) {
  @apply text-blue-600 hover:underline;
}

.resume-template-1 :deep(.markdown-content code) {
  @apply bg-gray-100 px-1 py-0.5 rounded text-sm font-mono;
}
</style>
