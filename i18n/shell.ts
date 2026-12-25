import type { Locale } from '@/lib/locale'

const en = {
  navigation: { timeline: 'Timeline', learn: 'Learn', resources: 'Resources', dictionary: 'Dictionary' },
  languageName: 'English',
  backToTop: 'Back to top',
  closeNavigation: 'Close navigation',
  theme: 'Choose theme',
  lightMode: 'Switch to light mode',
  darkMode: 'Switch to dark mode',
  themes: { original: 'Lime', binance: 'Gold', okx: 'Mono', coinbase: 'Cobalt' },
  github: 'Open Awesome Web3 on GitHub',
  home: 'Awesome Web3 home',
  mainNavigation: 'Main navigation',
  mobileNavigation: 'Mobile navigation',
  openNavigation: 'Open navigation',
  skipToContent: 'Skip to content',
}

const zh = {
  navigation: { timeline: '时间线', learn: '学习', resources: '资源', dictionary: '词典' },
  languageName: '简体中文',
  backToTop: '返回顶部',
  closeNavigation: '关闭导航',
  theme: '选择主题',
  lightMode: '切换到浅色模式',
  darkMode: '切换到深色模式',
  themes: { original: '青柠', binance: '金黄', okx: '黑白', coinbase: '钴蓝' },
  github: '在 GitHub 上查看 Awesome Web3',
  home: 'Awesome Web3 首页',
  mainNavigation: '主导航',
  mobileNavigation: '移动端导航',
  openNavigation: '打开导航',
  skipToContent: '跳转到正文',
} satisfies typeof en

export const shellMessages = { en, 'zh-CN': zh } satisfies Record<Locale, typeof en>
