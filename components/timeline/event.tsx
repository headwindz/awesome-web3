import { Plus } from 'lucide-react'
import type { Event as TimelineEvent } from '@/lib/events'
import type { Locale } from '@/lib/locale'
import { levels, topics, type Milestone } from './reading-guide'

export function Event({ event, milestone, locale }: {
  event: TimelineEvent
  milestone: Milestone
  locale: Locale
}) {
  const label = milestone.label[locale]
  const topic = topics[milestone.topic][locale]
  const level = levels[milestone.level][locale]
  const landmark = milestone.level === 'landmark'

  return (
    <details className="group border-b border-border">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 py-2 text-sm text-foreground transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
        <span>
          {label}
          {landmark && <span className="ml-2 inline-block text-xs font-medium text-primary">{level}</span>}
        </span>
        <Plus size={15} aria-hidden="true" className="shrink-0 text-primary transition-transform group-open:rotate-45 motion-reduce:transition-none" />
      </summary>
      <div className="max-w-prose pb-5 text-sm leading-7 text-muted-foreground [&_p]:my-3 [&_h2]:mt-6 [&_h2]:mb-3 [&_h2]:text-lg [&_h2]:font-medium [&_h2]:text-foreground [&_h3]:mt-5 [&_h3]:text-foreground [&_a]:text-primary [&_a]:underline [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5">
        <time dateTime={event.year} className="font-mono text-xs text-muted-foreground">{event.date}</time>
        <span className="ml-2 text-xs">{topic}{!landmark && level !== topic && ` · ${level}`}</span>
        {event.mdxContent}
      </div>
    </details>
  )
}
