'use client'
import { useState, useMemo } from 'react'
import { ArrowDown, ArrowUpRight, Search, X } from 'lucide-react'
import Link from 'next/link'
import { Event } from './event'
import { Orbit } from '../orbit'
import type { Event as EventType } from '@/lib/events'
export default function TimelineClient({ events }: { events: EventType[] }) {
  const [selectedYears, setSelectedYears] = useState<string[]>([])
  const [query, setQuery] = useState('')
  const years = useMemo(
    () => [...new Set(events.map((e) => e.year))].sort(),
    [events]
  )
  const filtered = useMemo(
    () =>
      events.filter(
        (e) =>
          (!selectedYears.length || selectedYears.includes(e.year)) &&
          `${e.title} ${e.description} ${e.tags.join(' ')}`
            .toLowerCase()
            .includes(query.toLowerCase())
      ),
    [events, selectedYears, query]
  )
  return (
    <main className="mx-auto max-w-[1440px] px-5 lg:px-10">
      <section className="grid items-center gap-2 border-b border-border py-9 sm:py-12 lg:grid-cols-[1.1fr_1fr] lg:py-10">
        <div className="relative z-10">
          <h1 className="max-w-2xl text-[clamp(2.8rem,5.6vw,5.25rem)] font-medium leading-[1.04] tracking-[-0.04em]">
            The future has
            <br />a <span className="text-primary">history.</span>
          </h1>
          <p className="mt-6 max-w-md text-[15px] leading-7 text-muted-foreground">
            From the first block to a decentralized world. Explore the ideas,
            breakthroughs, and turning points that shaped Web3.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <a
              href="#timeline"
              className="inline-flex min-h-11 items-center gap-6 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
            >
              Explore the timeline <ArrowDown size={16} />
            </a>
            <Link
              href="/learn"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-primary"
            >
              New to Web3? Start here <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        <Orbit />
      </section>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border py-4 text-xs text-muted-foreground">
        <p className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-primary" /> An open guide to
          the decentralized internet
        </p>
        <span className="font-mono text-[11px] tabular-nums">
          {years[0]} — {years[years.length - 1]} / {events.length} EVENTS
        </span>
      </div>
      <section id="timeline" className="scroll-mt-20 py-8 lg:py-10">
        <div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-baseline gap-3">
            <h2 className="text-2xl font-medium tracking-tight">
              Web3 Timeline
            </h2>
            <span className="font-mono text-xs text-muted-foreground">
              [{String(filtered.length).padStart(2, '0')}]
            </span>
          </div>
          <label className="flex min-h-11 items-center gap-3 rounded-lg border border-border bg-card px-4 text-muted-foreground focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/40 sm:w-72">
            <Search size={16} />
            <input
              aria-label="Search timeline"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the history…"
              className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
            {query && (
              <button
                aria-label="Clear search"
                onClick={() => setQuery('')}
                className="p-1 hover:text-primary"
              >
                <X size={15} />
              </button>
            )}
          </label>
        </div>
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[160px_minmax(0,1fr)_220px] lg:gap-10">
          <aside className="min-w-0 self-start lg:sticky lg:top-24">
            <h3 className="mb-3 text-xs text-muted-foreground">
              Filter by year
            </h3>
            <nav
              aria-label="Timeline years"
              className="flex gap-1 overflow-x-auto pb-2 lg:grid lg:max-h-[65vh] lg:overflow-y-auto lg:pr-4"
            >
              {['all', ...years].map((y) => (
                <button
                  key={y}
                  onClick={() =>
                    setSelectedYears(
                      y === 'all'
                        ? []
                        : selectedYears.includes(y)
                          ? selectedYears.filter((value) => value !== y)
                          : [...selectedYears, y]
                    )
                  }
                  aria-pressed={
                    y === 'all'
                      ? !selectedYears.length
                      : selectedYears.includes(y)
                  }
                  className="flex min-h-10 shrink-0 items-center justify-between gap-5 rounded-md px-3 text-left font-mono text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground aria-pressed:bg-primary/10 aria-pressed:text-primary"
                >
                  {y === 'all' ? 'All years' : y}
                  <span className="text-[10px] opacity-70">
                    {y === 'all'
                      ? events.length
                      : events.filter((e) => e.year === y).length}
                  </span>
                </button>
              ))}
            </nav>
          </aside>
          <div className="min-w-0">
            {filtered.length ? (
              <div>
                {filtered.map((e) => (
                  <Event key={e.id} event={e} />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-border px-5 py-16 text-center">
                <h3 className="text-lg">No events found</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Try another search or explore all years.
                </p>
                <button
                  className="mt-5 text-sm text-primary hover:underline"
                  onClick={() => {
                    setQuery('')
                    setSelectedYears([])
                  }}
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
          <aside className="hidden self-start border-t border-primary pt-5 lg:sticky lg:top-24 lg:block">
            <h3 className="text-lg font-medium leading-snug">
              Understand the
              <br />
              ideas behind the events.
            </h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Build your knowledge with a connected path through Web3.
            </p>
            <Link
              href="/learn"
              className="mt-5 flex items-center justify-between text-sm text-primary"
            >
              Explore the course <ArrowUpRight size={16} />
            </Link>
            <div className="mt-8 border-t border-border pt-5">
              <p className="font-mono text-xs text-muted-foreground">
                8 chapters / 32 lessons
              </p>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">
                No coding. No wallet.
                <br />
                Just curiosity.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}
