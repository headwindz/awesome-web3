import type { Metadata } from 'next'
import { DictionaryIndex } from './dictionary-index'
import { dictionaryTopics } from './constant'

export const metadata: Metadata = {
  title: 'Web3 Dictionary | Awesome Web3',
  description: 'Browse Web3 terms by topic or search the dictionary.',
}

export default function DictionaryPage() {
  const topics = dictionaryTopics.map(({ id, title, terms }) => ({
    id,
    title,
    terms: terms.map(({ term, topic, slug, definition, aliases }) => ({
      term, topic, slug, definition, aliases,
    })),
  }))

  return <DictionaryIndex topics={topics} />
}
