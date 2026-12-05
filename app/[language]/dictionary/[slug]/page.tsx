import DictionaryEntry, { entryMetadata } from '@/app/dictionary/entry-page'
import { dictionaryTerms } from '@/app/dictionary/constant'
import { getRouteLocale, type LanguagePageProps } from '../../locale'

type PageProps = LanguagePageProps<{ slug: string }>

export const dynamicParams = false

export function generateStaticParams() {
  return dictionaryTerms.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps) {
  return entryMetadata(params, await getRouteLocale(params))
}

export default async function Page({ params }: PageProps) {
  return DictionaryEntry({ params, locale: await getRouteLocale(params) })
}
