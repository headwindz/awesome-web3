import type { Metadata } from 'next'
import { GlossaryIndex } from './glossary-index'
import { glossaryTopics } from './constant'

export const metadata: Metadata = {
  title: 'Web3 Glossary | Awesome Web3',
  description: 'Browse Web3 terms by topic or search the glossary.',
}

export default function GlossaryPage() {
  const topics = glossaryTopics.map(({ id, title, terms }) => ({
    id,
    title,
    terms: terms.map(({ term, topic, slug, definition, aliases }) => ({
      term, topic, slug, definition, aliases,
    })),
  }))

  return <GlossaryIndex topics={topics} />
}
