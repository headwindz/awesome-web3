'use client'

import { timelineMessages } from '@/i18n/timeline'

import type { Locale } from '@/lib/locale'
import { Children, useState, type ReactNode } from 'react'
import { ArrowDownUp } from 'lucide-react'

export function RecapOrder({ children, locale }: { children: ReactNode; locale: Locale }) {
  const copy = timelineMessages[locale]
  const [newestFirst, setNewestFirst] = useState(false)
  const entries = Children.toArray(children)

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 sm:mb-10">
        <h2 id="timeline-heading" className="text-2xl font-medium tracking-tight">
          {copy.heading}
        </h2>
        <button
          type="button"
          onClick={() => setNewestFirst((current) => !current)}
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md px-2 text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
          aria-label={newestFirst ? copy.switchToOldest : copy.switchToNewest}
        >
          <ArrowDownUp size={14} aria-hidden="true" />
          {newestFirst ? copy.newest : copy.oldest}
        </button>
      </div>
      <ol className="ml-1 border-l border-border sm:ml-0">
        {newestFirst ? entries.reverse() : entries}
      </ol>
    </>
  )
}
