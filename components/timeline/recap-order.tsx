'use client'

import { Children, useState, type ReactNode } from 'react'
import { ArrowDownUp } from 'lucide-react'

export function RecapOrder({ children }: { children: ReactNode }) {
  const [newestFirst, setNewestFirst] = useState(false)
  const entries = Children.toArray(children)

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 sm:mb-10">
        <h2 id="timeline-heading" className="text-2xl font-medium tracking-tight">
          Web3 history at a glance
        </h2>
        <button
          type="button"
          onClick={() => setNewestFirst((current) => !current)}
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md px-2 text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
          aria-label={newestFirst ? 'Newest first. Switch to oldest first' : 'Oldest first. Switch to newest first'}
        >
          <ArrowDownUp size={14} aria-hidden="true" />
          {newestFirst ? 'Newest first' : 'Oldest first'}
        </button>
      </div>
      <ol className="ml-1 border-l border-border sm:ml-0">
        {newestFirst ? entries.reverse() : entries}
      </ol>
    </>
  )
}
