import { notFound } from 'next/navigation'
import type { Locale } from '@/lib/locale'

export const routeLocales: Readonly<Partial<Record<string, Locale>>> = {
  en: 'en',
  zh: 'zh-CN',
}

export type LanguagePageProps<Params = object> = {
  params: Promise<{ language: string } & Params>
}

export async function getRouteLocale(params: LanguagePageProps['params']) {
  const { language } = await params
  const locale = Object.hasOwn(routeLocales, language) ? routeLocales[language] : undefined
  if (!locale) notFound()
  return locale
}
