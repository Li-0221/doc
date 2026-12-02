export default defineAppConfig({
  docus: {
    // Keep 'en' here so Docus skips its unbundled dynamic import in plugins/i18n.ts during prerender;
    // Chinese UI labels are applied statically via app/plugins/locale.ts.
    locale: 'en',
  },
  header: {
    title: '个人技术文档',
  },
  seo: {
    title: '个人技术文档',
    description: '记录后端架构、数据库与缓存、前端开发与工程化的开发实践与常见问题。',
  },
  github: {
    url: 'https://github.com/Li-0221/doc',
    branch: 'main',
  },
  toc: {
    title: '本页目录',
  },
  ui: {
    contentNavigation: {
      slots: {
        linkTrailing: 'ms-auto inline-flex gap-1.5 items-center',
        linkTrailingIcon: 'size-4 transform transition-transform duration-200 shrink-0 group-data-[state=open]:rotate-180',
      },
    },
  },
})
