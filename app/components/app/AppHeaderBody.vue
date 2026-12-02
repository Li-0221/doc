<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'

const navigation = inject<Ref<ContentNavigationItem[] | undefined>>('navigation')
const activeSectionKey = useActiveNavSection(navigation)
</script>

<template>
  <UContentNavigation
    :key="activeSectionKey"
    highlight
    variant="link"
    :default-open="true"
    :navigation="navigation"
  />
</template>
