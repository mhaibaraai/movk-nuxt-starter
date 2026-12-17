<script setup lang="ts">
import type { AutoFormSubmitHandler } from '@movk/nuxt'
import type { LoginInput } from '../contracts/users'
import { onMounted, ref } from 'vue'
import UserList from '../components/UserList.vue'
import { useAuth } from '../composables/useAuth'
import { loginSchema } from '../contracts/users'

const { user, loggedIn, can, login, logout, refresh } = useAuth()

const credentials = ref<Partial<LoginInput>>({})
const failed = ref(false)

async function attempt(action: () => Promise<void>) {
  failed.value = false
  try {
    await action()
  }
  catch {
    failed.value = true
  }
}

const onLogin: AutoFormSubmitHandler<typeof loginSchema> = event => attempt(async () => {
  await login(event.data)
  credentials.value = {}
})

onMounted(() => refresh().catch(() => {}))
</script>

<template>
  <UContainer class="space-y-6 py-8">
    <div class="flex items-center justify-between gap-4">
      <h1 class="text-2xl font-semibold">
        用户列表
      </h1>
      <UButton v-if="can('user:create')" label="新增用户" icon="i-lucide-plus" />
    </div>

    <template v-if="loggedIn">
      <UCard>
        <div class="flex flex-wrap items-center justify-between gap-4">
          <span class="text-sm text-muted">当前账号：{{ user?.id }}</span>
          <UButton label="退出登录" color="neutral" variant="soft" loading-auto @click="attempt(logout)" />
        </div>
      </UCard>
      <UserList />
    </template>

    <UCard v-else class="max-w-sm">
      <MAutoForm v-model="credentials" :schema="loginSchema" :submit-button-props="{ label: '登录', block: true }" @submit="onLogin" />
      <UAlert v-if="failed" class="mt-4" color="error" variant="soft" title="操作失败，请检查账号密码或网络后重试" />
    </UCard>
  </UContainer>
</template>
