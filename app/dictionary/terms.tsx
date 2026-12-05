import { localizePath, type Locale } from '@/lib/locale'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { DictionaryTerm } from './constant'

function highlightText(text: string, query: string) {
  if (!query) return text

  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return text.split(new RegExp(`(${escapedQuery})`, 'gi')).map((part, index) =>
    index % 2 === 1 ? (
      <mark key={index} className="rounded-sm bg-primary/25 text-foreground">{part}</mark>
    ) : part
  )
}

export function TermRow({
  item,
  locale,
  query = '',
  topicTitle,
}: {
  item: DictionaryTerm
  locale: Locale
  query?: string
  topicTitle?: string
}) {
  const firstSentence = item.definition.split(/(?<=[.!?])\s|(?<=[。！？])/, 1)[0]
  const definition = query && item.definition.toLowerCase().includes(query)
    ? item.definition
    : firstSentence
  const matchedAlias = query && !item.term.toLowerCase().includes(query)
    ? item.aliases.find((alias) => alias.toLowerCase().includes(query))
    : undefined

  return (
    <li className="group relative grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 py-3.5 sm:py-4">
      <div className="min-w-0">
        <Link
          href={localizePath(`/dictionary/${item.slug}`, locale)}
          prefetch={false}
          className="wrap-break-word font-medium underline-offset-4 after:absolute after:inset-0 after:rounded-sm group-hover:text-primary group-hover:underline focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-primary"
        >
          {highlightText(item.term, query)}
        </Link>
        {matchedAlias && (
          <p className="mt-1 text-xs text-muted-foreground">{highlightText(matchedAlias, query)}</p>
        )}
        {topicTitle && <p className="mt-1 text-xs text-primary">{topicTitle}</p>}
        <p className="mt-1.5 max-w-[72ch] text-sm leading-relaxed text-muted-foreground">
          {highlightText(definition, query)}
        </p>
      </div>
      <ArrowRight aria-hidden="true" className="mt-1 size-4 text-muted-foreground group-hover:text-primary group-focus-within:text-primary motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
    </li>
  )
}
