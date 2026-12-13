import { timelineMessages } from '@/i18n/timeline'
import type { Locale } from '@/lib/locale'
import { ChevronDown } from 'lucide-react'
import type { Event as TimelineEvent } from '@/lib/events'
import { TimelineVideo } from './timeline-video'
import { Event } from './event'
import { eras } from './reading-guide'
import { RecapOrder } from './recap-order'

export default function Timeline({ events, locale }: { events: TimelineEvent[]; locale: Locale }) {
  const copy = timelineMessages[locale]
  const eventsBySlug = new Map(events.map((event) => [event.slug.split('/').pop(), event]))

  return (
    <main className="mx-auto max-w-[1440px] px-5 lg:px-10">
      <section className="grid items-center gap-x-8 gap-y-6 border-b border-border py-9 sm:py-12 lg:grid-cols-[1.1fr_1fr] lg:py-10">
        <div className="md:max-lg:grid md:max-lg:grid-cols-[0.9fr_1.1fr] md:max-lg:items-center md:max-lg:gap-8">
          <h1 className="max-w-2xl text-[clamp(2.8rem,5.6vw,5.25rem)] font-medium leading-[1.04] tracking-[-0.04em]">
            {copy.heroFirst}
            <br />{copy.heroSecond}<span className="text-primary">{copy.heroAccent}</span>
          </h1>
          <p className="mt-6 md:max-lg:mt-0 max-w-md text-[15px] leading-7 text-muted-foreground">
            {copy.intro}
          </p>
        </div>
        <TimelineVideo locale={locale} />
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
                      {era.milestones.map((milestone) => {
                        const { slug } = milestone
                        const event = eventsBySlug.get(slug)
                        return event ? <li key={slug}><Event event={event} milestone={milestone} locale={locale} /></li> : null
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
