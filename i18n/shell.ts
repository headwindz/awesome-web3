import type { Locale } from '@/lib/locale'

const en = {
  navigation: { timeline: 'Timeline', learn: 'Learn', resources: 'Resources', dictionary: 'Dictionary' },
  languageName: 'English',
  backToTop: 'Back to top',
  closeNavigation: 'Close navigation',
  darkTheme: 'Switch to dark theme',
  github: 'Open Awesome Web3 on GitHub',
  home: 'Awesome Web3 home',
  lightTheme: 'Switch to light theme',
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
  darkTheme: '切换到深色主题',
  github: '在 GitHub 上查看 Awesome Web3',
  home: 'Awesome Web3 首页',
  lightTheme: '切换到浅色主题',
  mainNavigation: '主导航',
  mobileNavigation: '移动端导航',
  openNavigation: '打开导航',
  skipToContent: '跳转到正文',
} satisfies typeof en

export const shellMessages = { en, 'zh-CN': zh } satisfies Record<Locale, typeof en>
