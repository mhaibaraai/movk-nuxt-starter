<script setup lang="ts">
const links = [
  {
    label: '用户列表',
    to: '/users',
    trailingIcon: 'i-lucide-arrow-right',
    size: 'xl' as const,
  },
  {
    label: 'Vue 接入文档',
    to: 'https://nuxt.mhaibaraai.me/docs/getting-started/vue',
    target: '_blank',
    icon: 'i-lucide-book-open',
    size: 'xl' as const,
    color: 'neutral' as const,
    variant: 'subtle' as const,
  },
]
</script>

<template>
  <UPageHero
    title="Movk Vue Starter"
    description="基于 Vite、Vue 3、Nuxt UI 与 @movk/nuxt 的最简启动模版，开箱即用主题切换、Zod 驱动表单与双模式 API 集成。"
    :links="links"
  />
</template>
