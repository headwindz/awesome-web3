import { timelineMessages } from '@/i18n/timeline'
import { localizePath, type Locale } from '@/lib/locale'
import { ArrowDown, ArrowUpRight, ChevronDown } from 'lucide-react'
import Link from 'next/link'
import type { Event as TimelineEvent } from '@/lib/events'
import { Orbit } from '../orbit'
import { Event } from './event'
import { eras } from './reading-guide'
import { RecapOrder } from './recap-order'

export default function Timeline({ events, locale }: { events: TimelineEvent[]; locale: Locale }) {
  const copy = timelineMessages[locale]
  const eventsBySlug = new Map(events.map((event) => [event.slug.split('/').pop(), event]))

  return (
    <main className="mx-auto max-w-[1440px] px-5 lg:px-10">
      <section className="grid items-center gap-2 border-b border-border py-9 sm:py-12 lg:grid-cols-[1.1fr_1fr] lg:py-10">
        <div className="relative z-10">
          <h1 className="max-w-2xl text-[clamp(2.8rem,5.6vw,5.25rem)] font-medium leading-[1.04] tracking-[-0.04em]">
            {copy.heroFirst}
            <br />{copy.heroSecond}<span className="text-primary">{copy.heroAccent}</span>
          </h1>
          <p className="mt-6 max-w-md text-[15px] leading-7 text-muted-foreground">
            {copy.intro}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <a
              href="#timeline"
              className="inline-flex min-h-11 items-center gap-6 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
            >
              {copy.readRecap} <ArrowDown size={16} />
            </a>
            <Link
              href={localizePath('/learn', locale)}
              className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-primary"
            >
              {copy.learn} <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        <Orbit />
      </section>
      <section id="timeline" aria-labelledby="timeline-heading" className="mx-auto max-w-4xl scroll-mt-20 py-9 sm:py-12">
        <RecapOrder locale={locale}>
          {eras.map((era) => (
            <li key={era.years} className="relative grid gap-2 pl-5 pb-9 last:pb-0 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-4 sm:pl-7 sm:pb-12">
              <span aria-hidden="true" className="absolute -left-[4px] top-2.5 size-[7px] rounded-full bg-primary ring-4 ring-background" />
              <p className="pt-1 font-mono text-xs text-primary">{era.years}</p>
              <div className="min-w-0">
                <h3 className="text-balance text-xl font-medium leading-snug tracking-tight sm:text-2xl">{era.title[locale]}</h3>
                <p className="mt-2 max-w-prose text-[15px] leading-7 text-muted-foreground">{era.summary[locale]}</p>
                {era.milestones.some(({ slug }) => eventsBySlug.has(slug)) && (
                  <details className="group/era mt-1">
                    <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 text-sm text-primary underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
                      {copy.milestones}
                      <ChevronDown size={15} aria-hidden="true" className="group-open/era:rotate-180" />
                    </summary>
                    <ul>
                      {era.milestones.map(({ slug, label }) => {
                        const event = eventsBySlug.get(slug)
                        return event ? <li key={slug}><Event event={event} label={label[locale]} /></li> : null
                      })}
                    </ul>
                  </details>
                )}
              </div>
            </li>
          ))}
        </RecapOrder>
      </section>
    </main>
  )
}
