<script setup lang="ts">
import type { NuxtError } from '#app'
import { zh_cn } from '@nuxt/ui/locale'

const props = defineProps<{ error: NuxtError }>()
const title = computed(() => {
  if (props.error.status === 404) return '找不到这个页面'
  if (props.error.status === 403) return '当前账号无权访问此页面'
  return '页面暂时无法加载，请稍后再试'
})

useHead({ title })
</script>

<template>
  <UApp :locale="zh_cn">
    <UError :error="{ status: error.status, statusText: title }" :clear="{ label: '返回首页' }" />
  </UApp>
</template>
