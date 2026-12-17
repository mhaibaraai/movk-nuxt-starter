<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useUsers } from '../composables/api/users'

const keyword = ref('')
const page = ref(1)

const { data: users, status, error, refresh } = useUsers(() => ({
  page: page.value,
  ...(keyword.value && { name: keyword.value }),
}))

const errorMessage = computed(() => {
  if (error.value?.status === 403)
    return '当前账号无权查看用户列表'
  return '用户列表加载失败，请稍后重试'
})

watch(keyword, () => (page.value = 1))
</script>

<template>
  <UCard>
    <template #header>
      <div class="flex flex-wrap items-center justify-between gap-4">
        <UInput v-model.lazy.trim="keyword" placeholder="输入姓名后回车筛选" icon="i-lucide-search" aria-label="按姓名筛选" />
        <div class="flex items-center gap-2">
          <UButton
            icon="i-lucide-chevron-left"
            color="neutral"
            variant="outline"
            aria-label="上一页"
            :disabled="page <= 1"
            @click="page--"
          />
          <span class="text-sm text-muted">第 {{ page }} 页</span>
          <UButton
            icon="i-lucide-chevron-right"
            color="neutral"
            variant="outline"
            aria-label="下一页"
            :disabled="!users?.length"
            @click="page++"
          />
          <UButton
            icon="i-lucide-refresh-cw"
            color="neutral"
            variant="ghost"
            aria-label="刷新"
            :loading="status === 'pending'"
            @click="refresh()"
          />
        </div>
      </div>
    </template>

    <div v-if="status === 'pending'" class="space-y-3">
      <USkeleton v-for="i in 3" :key="i" class="h-10 w-full" />
    </div>

    <UAlert v-else-if="error" color="error" variant="soft" :title="errorMessage" :actions="[{ label: '重试', color: 'neutral', variant: 'outline', onClick: () => refresh() }]" />

    <UEmpty v-else-if="!users?.length" icon="i-lucide-users" title="暂无用户数据" />

    <ul v-else class="divide-y divide-default">
      <li v-for="item in users" :key="item.id" class="flex items-center justify-between py-3">
        <span class="font-medium">{{ item.name }}</span>
        <span class="text-sm text-muted">{{ item.id }}</span>
      </li>
    </ul>
  </UCard>
</template>
