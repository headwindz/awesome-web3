import { ALPHABET } from './constant'

interface OverviewProps {
  activeLetter?: string
  availableLetters: string[]
  count: number
  isSearching: boolean
}

export function Overview({ activeLetter, availableLetters, count, isSearching }: OverviewProps) {
  return (
    <aside className="rounded-2xl border border-border bg-card p-4 lg:sticky lg:top-24">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-3">
        <h2 className="text-sm font-medium">Alphabetical index</h2>
        <p role="status" className="text-xs tabular-nums text-muted-foreground">
          {count} {isSearching ? (count === 1 ? 'match' : 'matches') : (count === 1 ? 'term' : 'terms')}
        </p>
      </div>
      <nav aria-label="Glossary alphabet" className="grid grid-cols-[repeat(auto-fit,minmax(2.5rem,1fr))] gap-1 lg:grid-cols-4">
        {ALPHABET.map((letter) => {
          const keyClass = 'grid min-h-10 place-items-center rounded-md text-sm font-medium'
          if (!availableLetters.includes(letter)) {
            return <span aria-hidden="true" key={letter} className={`${keyClass} text-muted-foreground/50`}>{letter}</span>
          }

          const isActive = letter === activeLetter
          return (
            <a
              key={letter}
              href={`#letter-${encodeURIComponent(letter)}`}
              aria-current={isActive ? 'location' : undefined}
              className={`${keyClass} focus-visible:outline-2 focus-visible:outline-primary ${isActive ? 'bg-primary text-primary-foreground' : 'bg-muted/50 hover:bg-accent hover:text-accent-foreground'}`}
            >
              {letter}
            </a>
          )
        })}
      </nav>
    </aside>
  )
}
