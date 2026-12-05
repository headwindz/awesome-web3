import { dictionaryMessages } from '@/i18n/dictionary'
import type { Locale } from '@/lib/locale'
import { loadDictionary } from '@/lib/dictionary'
import { DictionaryTopic } from './topic'

const topicIds = Object.values(DictionaryTopic)

export const dictionaryTerms = loadDictionary()
const termsByLocale = { en: dictionaryTerms, 'zh-CN': loadDictionary('zh-CN') }

export function getDictionaryTopics(locale: Locale) {
  const { topicTitles } = dictionaryMessages[locale]
  const terms = termsByLocale[locale]

  return topicIds.map((id) => ({
    id,
    title: topicTitles[id],
    terms: terms.filter((term) => term.topic === id),
  }))
}

export type DictionaryTerm = Pick<(typeof dictionaryTerms)[number], 'term' | 'topic' | 'slug' | 'definition' | 'aliases'>

export type DictionaryIndexTopic = {
  id: DictionaryTopic
  title: string
  terms: DictionaryTerm[]
}
