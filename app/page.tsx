import { getAllEvents } from "@/lib/events"
import Timeline from "../components/timeline"

export default async function Home() {
  const events = await getAllEvents()

  return <Timeline events={events} />
}
