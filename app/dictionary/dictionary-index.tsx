'use client'

import { dictionaryMessages } from '@/i18n/dictionary'

import type { Locale } from '@/lib/locale'
import { useRef, useState } from 'react'
import { Link2, Search, X } from 'lucide-react'
import type { DictionaryIndexTopic } from './constant'
import { Overview } from './overview'
import { TermRow } from './terms'
import { TopicIcon } from './topic-icon'

export function DictionaryIndex({ topics, locale }: { topics: DictionaryIndexTopic[]; locale: Locale }) {
  const copy = dictionaryMessages[locale]
  const [query, setQuery] = useState('')
  const searchInput = useRef<HTMLInputElement>(null)
  const normalizedQuery = query.trim().toLowerCase()
  const terms = topics.flatMap(({ terms }) => terms).sort((a, b) => a.term.localeCompare(b.term))
  const titleMatches = terms.filter(({ term, aliases }) =>
    [term, ...aliases].some((name) => name.toLowerCase().includes(normalizedQuery))
  )
  const definitionMatches = terms.filter((item) =>
    !titleMatches.includes(item) && item.definition.toLowerCase().includes(normalizedQuery)
  )
  const results = [...titleMatches, ...definitionMatches]

  return (
    <main className="min-h-screen bg-background selection:bg-primary selection:text-primary-foreground">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-8 sm:pt-11 lg:px-10">
        <header className="border-b border-border pb-6 sm:pb-8">
          <h1 className="text-4xl font-medium tracking-tight sm:text-6xl">
            {copy.title}<span className="text-primary">.</span>
          </h1>
          <p className="mt-3 max-w-[52ch] leading-relaxed text-muted-foreground">
            {copy.intro}
          </p>
          <div role="search" className="relative mt-5 max-w-xl">
            <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-primary" />
            <input
              ref={searchInput}
              type="search"
              value={query}
              aria-label={copy.search}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={copy.placeholder}
              className="min-h-12 w-full rounded-xl border border-input bg-card py-2 pl-12 pr-12 caret-primary placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                aria-label={copy.clear}
                onClick={() => {
                  setQuery('')
                  searchInput.current?.focus()
                }}
                className="absolute right-0.5 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            )}
          </div>
        </header>

        {normalizedQuery ? (
          <section className="max-w-3xl pt-7" aria-label={copy.results}>
            <p role="status" className="border-b border-border pb-3 text-sm tabular-nums text-muted-foreground">
              {copy.matchCount(results.length)}
            </p>
            {results.length ? (
              <ul className="divide-y divide-border">
                {results.map((item) => (
                  <TermRow
                    key={item.slug}
                    item={item} locale={locale}
                    query={normalizedQuery}
                    topicTitle={topics.find(({ id }) => id === item.topic)?.title}
                  />
                ))}
              </ul>
            ) : (
              <div className="py-6">
                <h2 className="font-medium">{copy.noMatches}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{copy.tryAgain}</p>
              </div>
            )}
          </section>
        ) : (
          <div className="grid gap-7 pt-7 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10 lg:pt-9">
            <Overview topics={topics} locale={locale} />
            <div className="min-w-0 space-y-9 sm:space-y-12">
              {topics.map(({ id, title, terms }) => (
                <section key={id} id={id} tabIndex={-1} className="scroll-mt-24">
                  <h2 className="border-b border-border pb-3 text-2xl font-medium tracking-tight sm:text-3xl">
                    <a href={`#${id}`} className="inline-flex items-center gap-2 rounded-sm hover:text-primary focus-visible:outline-2 focus-visible:outline-primary">
                      <TopicIcon topic={id} />
                      <span>{title}</span>
                      <Link2 aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
                    </a>
                  </h2>
                  <ul className="divide-y divide-border">
                    {terms.map((item) => <TermRow key={item.slug} item={item} locale={locale} />)}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
