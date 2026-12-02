'use client'
import { useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Plus, Minus } from 'lucide-react'
import type { Event as EventType } from '@/lib/events'
export function Event({ event }: { event: EventType }) {
  const [expanded, setExpanded] = useState(false)
  const excerpt = event.description
    .split(/\n\s*\n/)[0]
    .replace(/[*_`#]/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  const contentId = `event-${event.id}`
  return (
    <article className="group relative border-l border-border pl-5 pb-7 sm:pl-7">
      <span className="absolute -left-[4px] top-2 size-[7px] rounded-full border border-primary bg-background" />
      <div className="mb-3 flex items-center justify-between gap-3">
        <time
          dateTime={event.year}
          className="font-mono text-[11px] tabular-nums text-muted-foreground"
        >
          {event.month} {event.year}
        </time>
        <span className="text-[10px] text-muted-foreground">
          {event.tags[0]}
        </span>
      </div>
      <div className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-medium leading-snug tracking-tight sm:text-2xl">
            {event.title}
          </h3>
          <button
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            aria-controls={contentId}
            aria-label={`${expanded ? 'Collapse' : 'Expand'} ${event.title}`}
            className="-mr-2 -mt-2 flex size-11 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-primary"
          >
            {expanded ? <Minus size={18} /> : <Plus size={18} />}
          </button>
        </div>
        <p className="mt-3 max-w-[70ch] text-sm leading-7 text-muted-foreground">
          {excerpt}
        </p>
        {expanded && (
          <div
            id={contentId}
            className="mt-5 border-t border-border pt-5 text-sm leading-7 text-muted-foreground [&_p]:my-3 [&_h2]:mt-6 [&_h2]:mb-3 [&_h2]:text-lg [&_h2]:font-medium [&_h2]:text-foreground [&_h3]:mt-5 [&_h3]:text-foreground [&_a]:text-primary [&_a]:underline [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5"
          >
            {event.mdxContent}
          </div>
        )}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(expanded ? event.tags : event.tags.slice(0, 3)).map((tag) => (
              <span
                key={tag}
                className="rounded border border-border px-2 py-1 text-[10px] text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
          <button
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            aria-controls={contentId}
            className="flex min-h-8 items-center gap-2 text-xs font-medium text-primary hover:underline"
          >
            {expanded ? 'Close story' : 'Read story'}
            {expanded ? (
              <ArrowUpRight size={14} />
            ) : (
              <ArrowDownRight size={14} />
            )}
          </button>
        </div>
      </div>
    </article>
  )
}
