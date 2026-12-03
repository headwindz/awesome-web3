'use client'

import { useEffect, useState } from 'react'
import { Search, X } from 'lucide-react'
import glossary from '../../data/glossary.json'
import { SectionMark } from '@/components/section-mark'
import { Terms } from './terms'
import { Overview } from './overview'

const sortedTerms = [...glossary].sort((a, b) => a.term.localeCompare(b.term))

export default function Glossary() {
  const [query, setQuery] = useState('')
  const [activeLetter, setActiveLetter] = useState('#')
  const normalizedQuery = query.trim().toLowerCase()
  const matchingTerms = sortedTerms.filter(({ term, definition }) =>
    [term, definition].some((text) => text.toLowerCase().includes(normalizedQuery))
  )
  const groupedByLetter: Record<string, typeof sortedTerms> = {}

  for (const item of matchingTerms) {
    const initial = item.term.charAt(0).toUpperCase()
    const letter = /^[A-Z]$/.test(initial) ? initial : '#'
    ;(groupedByLetter[letter] ??= []).push(item)
  }

  const letters = Object.keys(groupedByLetter).sort()
  const letterKey = letters.join('')

  useEffect(() => {
    const sections = Array.from(letterKey, (letter) =>
      document.getElementById(`letter-${letter}`)
    )

    function updateActiveLetter() {
      const current = sections.findLast(
        (section) => section && section.getBoundingClientRect().top <= 112
      )
      setActiveLetter(current?.id.slice('letter-'.length) ?? letterKey.charAt(0))
    }

    updateActiveLetter()
    window.addEventListener('scroll', updateActiveLetter, { passive: true })
    return () => window.removeEventListener('scroll', updateActiveLetter)
  }, [letterKey])

  return (
    <main className="min-h-screen bg-background selection:bg-primary selection:text-primary-foreground">
      <div className="border-b border-border bg-[radial-gradient(ellipse_at_top_right,var(--color-accent),transparent_65%)]">
        <header className="mx-auto grid max-w-[1440px] items-center gap-4 px-5 py-10 sm:py-14 md:grid-cols-[1fr_minmax(250px,35%)] lg:px-10">
          <div>
            <h1 className="text-4xl font-medium leading-none tracking-[-0.04em] sm:text-6xl xl:text-7xl">
              Web3 Glossary<span className="text-primary">.</span>
            </h1>
            <p className="mt-5 max-w-[48ch] text-base leading-7 text-muted-foreground">
              Look up terms from blockchain, cryptocurrency, and decentralized technology.
            </p>
            <div role="search" className="relative mt-7 max-w-xl">
              <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-primary" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Search glossary"
                placeholder="Search terms or definitions"
                className="min-h-14 w-full rounded-xl border border-input bg-card py-3 pl-12 pr-12 text-base placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={(event) => {
                    event.currentTarget.parentElement?.querySelector('input')?.focus()
                    setQuery('')
                  }}
                  className="absolute right-1 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <X aria-hidden="true" className="size-4" />
                </button>
              )}
            </div>
          </div>
          <div className="hidden md:block">
            <SectionMark kind="glossary" />
          </div>
        </header>
      </div>

      <div className="mx-auto grid max-w-[1440px] items-start gap-8 px-5 py-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12 lg:px-10 lg:py-10">
        <Overview
          activeLetter={letters.includes(activeLetter) ? activeLetter : letters[0]}
          availableLetters={letters}
          count={matchingTerms.length}
          isSearching={Boolean(normalizedQuery)}
        />
        {letters.length ? (
          <Terms letters={letters} groupedByLetter={groupedByLetter} query={query.trim()} />
        ) : (
          <section className="rounded-2xl border border-dashed border-border px-6 py-14 text-center">
            <h2 className="text-xl font-medium">No matching terms</h2>
            <p className="mt-2 text-muted-foreground">Try a shorter phrase or a different keyword.</p>
          </section>
        )}
      </div>
    </main>
  )
}
