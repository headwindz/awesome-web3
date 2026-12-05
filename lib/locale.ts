import type { Metadata } from 'next'

export type Locale = 'en' | 'zh-CN'

const prefixes = { en: '', 'zh-CN': '/zh' } satisfies Record<Locale, string>

export const otherLocale = { en: 'zh-CN', 'zh-CN': 'en' } as const satisfies Record<Locale, Locale>

export function unlocalizedPath(path: string) {
  // During prerendering, the English rewrite can expose its internal prefix.
  return path.replace(/^\/(?:en|zh)(?=\/|$)/, '') || '/'
}

export function localizePath(path: string, locale: Locale) {
  const prefix = prefixes[locale]
  return prefix && path === '/' ? prefix : prefix + path
}

export function localizedMetadata(
  path: string,
  locale: Locale,
  title: string,
  description: string
): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: localizePath(path, locale),
      languages: {
        en: localizePath(path, 'en'),
        'zh-CN': localizePath(path, 'zh-CN'),
      },
    },
  }
}
