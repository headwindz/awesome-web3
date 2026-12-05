import type { Locale } from '@/lib/locale'
import { getAllEvents } from "@/lib/events"
import Timeline from "./index"

export default async function Home({ locale }: { locale: Locale }) {
  const events = await getAllEvents(locale)

  return <Timeline events={events} locale={locale} />
}
