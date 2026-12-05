import Content from '@/app/resources/resources-page'
import { pageMetadata } from '@/i18n/metadata'
import { getRouteLocale, type LanguagePageProps } from '../locale'

export async function generateMetadata({ params }: LanguagePageProps) {
  return pageMetadata('/resources', await getRouteLocale(params))
}

export default async function Page({ params }: LanguagePageProps) {
  const locale = await getRouteLocale(params)
  return <Content locale={locale} />
}
