<script setup lang="ts">
import { zh_cn } from '@nuxt/ui/locale'

const items = [
  { label: '首页', to: '/' },
  { label: '用户列表', to: '/users' },
]
</script>

<template>
  <UApp :locale="zh_cn">
    <UHeader title="Movk Vue Starter">
      <UNavigationMenu :items="items" />

      <template #right>
        <MThemePicker />
        <UColorModeButton />
      </template>
    </UHeader>

    <UMain>
      <RouterView />
    </UMain>
  </UApp>
</template>
