// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  
  modules: [
    '@nuxtjs/tailwindcss',
    '@element-plus/nuxt'
  ],

  css: [
    '~/assets/css/main.css'
  ],

  app: {
    head: {
      title: '简历编辑器',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: '专业的在线简历编辑工具' }
      ]
    }
  },

  runtimeConfig: {
    // 服务端环境变量
    public: {
      // 客户端可访问的环境变量
    }
  },

  vite: {
    optimizeDeps: {
      include: [
        'dayjs',
        'dayjs/locale/zh-cn',
        'dayjs/plugin/relativeTime',
        'marked',
        'element-plus',
        '@element-plus/icons-vue'
      ]
    }
  }
})
