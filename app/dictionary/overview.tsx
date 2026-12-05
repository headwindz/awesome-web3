import { dictionaryMessages } from '@/i18n/dictionary'
import type { Locale } from '@/lib/locale'
import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import type { DictionaryIndexTopic } from './constant'
import { TopicIcon } from './topic-icon'

export function Overview({ topics, locale }: { topics: DictionaryIndexTopic[]; locale: Locale }) {
  const copy = dictionaryMessages[locale]
  const [activeTopic, setActiveTopic] = useState(topics[0].id)

  useEffect(() => {
    const sections = topics.map(({ id }) => ({ id, element: document.getElementById(id) }))

    function updateActiveTopic() {
      const current = sections.findLast(({ element }) => element && element.getBoundingClientRect().top <= 104)
      setActiveTopic(current?.id ?? topics[0].id)
    }

    updateActiveTopic()
    window.addEventListener('scroll', updateActiveTopic, { passive: true })
    window.addEventListener('resize', updateActiveTopic)
    return () => {
      window.removeEventListener('scroll', updateActiveTopic)
      window.removeEventListener('resize', updateActiveTopic)
    }
  }, [topics])

  return (
    <nav aria-label={copy.topics} className="lg:sticky lg:top-24 lg:self-start">
      <details className="group rounded-xl border border-border bg-card lg:hidden">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-xl px-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
          {copy.browse}
          <ChevronDown aria-hidden="true" className="size-4 text-primary group-open:rotate-180" />
        </summary>
        <ul className="border-t border-border p-2">
          {topics.map(({ id, title }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={activeTopic === id ? 'location' : undefined}
                onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}
                className="flex min-h-11 items-center gap-2 rounded-md px-3 text-sm hover:bg-accent aria-[current=location]:text-primary focus-visible:outline-2 focus-visible:outline-primary"
              >
                <TopicIcon topic={id} />
                <span>{title}</span>
              </a>
            </li>
          ))}
        </ul>
      </details>
      <div className="hidden max-h-[calc(100dvh-7rem)] overflow-y-auto border-r border-border pr-4 lg:block">
        <h2 className="mb-3 px-3 text-sm font-medium">{copy.browse}</h2>
        <ul className="space-y-0.5 p-0.5">
          {topics.map(({ id, title }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={activeTopic === id ? 'location' : undefined}
                className="flex items-center gap-2 whitespace-nowrap rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground aria-[current=location]:bg-accent aria-[current=location]:font-medium aria-[current=location]:text-accent-foreground focus-visible:outline-2 focus-visible:outline-primary"
              >
                <TopicIcon topic={id} />
                <span>{title}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
