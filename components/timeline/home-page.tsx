import type { Locale } from '@/lib/locale'
import { getAllEvents } from "@/lib/events"
import Timeline from "./index"
import { eras } from './reading-guide'

export default async function Home({ locale }: { locale: Locale }) {
  const events = await getAllEvents(locale)

  if (locale === 'zh-CN') {
    const translatedSlugs = new Set(events
      .filter((event) => event.contentLocale === locale)
      .map((event) => event.slug.split('/').pop()))
    const missing = eras.flatMap(({ milestones }) =>
      milestones.filter(({ slug }) => !translatedSlugs.has(slug)).map(({ slug }) => slug)
    )

    if (missing.length > 0) {
      throw new Error(`Homepage milestones need English and Simplified Chinese recaps: ${missing.join(', ')}`)
    }
  }

  return <Timeline events={events} locale={locale} />
}
