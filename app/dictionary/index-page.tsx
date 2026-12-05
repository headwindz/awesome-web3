import type { Locale } from '@/lib/locale'
import { DictionaryIndex } from './dictionary-index'
import { getDictionaryTopics } from './constant'

export default function DictionaryPage({ locale }: { locale: Locale }) {
  const topics = getDictionaryTopics(locale).map(({ id, title, terms }) => ({
    id,
    title,
    terms: terms.map(({ term, topic, slug, definition, aliases }) => ({
      term, topic, slug, definition, aliases,
    })),
  }))

  return <DictionaryIndex topics={topics} locale={locale} />
}
