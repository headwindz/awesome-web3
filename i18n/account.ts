export const accountMessages = {
  en: {
    account: 'Account',
    signIn: 'Log in',
    close: 'Close account dialog',
    intro: 'Use your Google or GitHub account to sign in to Awesome Web3.',
    signedIn: 'Signed in',
    continueWith: (provider: string) => `Continue with ${provider}`,
    signOut: 'Log out',
    failed: 'The last action failed. Please try again.',
    loading: 'Checking sign-in…',
  },
  'zh-CN': {
    account: '账户',
    signIn: '登录',
    close: '关闭账户弹窗',
    intro: '使用 Google 或 GitHub 账户登录 Awesome Web3。',
    signedIn: '已登录',
    continueWith: (provider: string) => `使用 ${provider} 登录`,
    signOut: '退出登录',
    failed: '操作失败，请重试。',
    loading: '正在检查登录状态…',
  },
}
