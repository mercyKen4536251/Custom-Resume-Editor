<template>
  <div id="app">
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
// 全局配置
useHead({
  titleTemplate: '%s - 简历编辑器',
})
</script>

<style>
#app {
  min-height: 100vh;
}
</style>
