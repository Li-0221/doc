import type { ContentNavigationItem } from '@nuxt/content'

function containsRoute(item: ContentNavigationItem, path: string): boolean {
  if (item.path === path) {
    return true
  }
  return item.children?.some(child => containsRoute(child, path)) ?? false
}

/**
 * Resolve the top-level navigation section path for the active route.
 */
export function useActiveNavSection(navigation?: Ref<ContentNavigationItem[] | undefined>) {
  const route = useRoute()

  return computed(() => {
    const items = navigation?.value
    if (!items?.length) {
      return route.path
    }
    const matched = items.find(item => containsRoute(item, route.path))
    return matched?.path ?? route.path
  })
}
