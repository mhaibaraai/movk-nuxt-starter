<script setup lang="ts">
const site = useSiteConfig()
</script>

<template>
  <div>
    <UHeader :title="site.name" :toggle="false">
      <template #right>
        <UButton label="用户列表" to="/users" color="neutral" variant="ghost" />
        <UColorModeButton />
      </template>
    </UHeader>
    <UMain>
      <slot />
    </UMain>
  </div>
</template>
