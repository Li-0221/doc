const zhMessages = {
  common: {
    or: '或',
    error: {
      title: '页面未找到',
      description: '很抱歉，您访问的页面未找到。',
    },
  },
  docs: {
    copy: {
      page: '复制页面',
      link: '复制页面（Markdown）',
      view: '以 Markdown 格式查看',
      gpt: '在 ChatGPT 中打开',
      claude: '在 Claude 中打开',
    },
    links: '社区',
    toc: '本页目录',
    report: '提交问题报告',
    edit: '编辑此页面',
  },
}

export default defineNuxtPlugin(() => {
  const nuxtApp = useNuxtApp()
  const target = nuxtApp.$localeMessages as Record<string, unknown> | undefined
  if (target && typeof target === 'object') {
    Object.assign(target, zhMessages)
  }
})
