import { Hero } from '@/components/hero'
import { Box, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
export default function Components() {
  return (
    <main className="min-h-[80vh]">
      <Hero
        title="The building blocks"
        description="A space for the components of the decentralized web."
      />
      <section className="mx-auto max-w-[1440px] px-5 py-16 lg:px-10">
        <div className="grid gap-8 rounded-xl border border-dashed border-border p-8 sm:grid-cols-[auto_1fr] sm:p-12">
          <Box className="text-primary" size={40} strokeWidth={1} />
          <div>
            <h2 className="text-2xl font-medium tracking-tight">
              Still in development.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-7 text-muted-foreground">
              This collection is being built. In the meantime, explore the tools
              and resources already in the library.
            </p>
            <Link
              href="/resources"
              className="mt-6 inline-flex min-h-11 items-center gap-5 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/85"
            >
              Explore resources <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
