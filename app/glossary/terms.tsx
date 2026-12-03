interface GlossaryItem {
  term: string
  definition: string
}

interface TermsProps {
  letters: string[]
  groupedByLetter: Record<string, GlossaryItem[]>
  query?: string
}

function highlightText(text: string, query: string) {
  if (!query.trim()) return text

  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const parts = text.split(new RegExp(`(${escapedQuery})`, 'gi'))
  return (
    <>
      {parts.map((part, index) =>
        part.toLowerCase() === query.toLowerCase() ? (
          <mark
            key={index}
            className="bg-primary/40 text-foreground font-medium rounded px-0.5"
          >
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </>
  )
}

export function Terms({ letters, groupedByLetter, query = '' }: TermsProps) {
  return (
    <div className="min-w-0 space-y-8">
      {letters.map((letter) => (
        <section key={letter} id={`letter-${letter}`} className="scroll-mt-24 overflow-hidden rounded-2xl border border-border bg-card">
          <header className="flex items-center justify-between gap-4 border-b border-border bg-accent/55 px-5 py-3 sm:px-7">
            <h2 className="text-4xl font-medium leading-none tracking-tight text-primary">{letter}</h2>
            <span className="text-xs tabular-nums text-muted-foreground">
              {groupedByLetter[letter].length}{' '}
              {groupedByLetter[letter].length === 1 ? 'term' : 'terms'}
            </span>
          </header>
          <dl className="divide-y divide-border px-5 sm:px-7">
            {groupedByLetter[letter].map((item) => (
              <div key={item.term} className="grid gap-2 py-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] xl:gap-8">
                <dt className="text-lg font-medium leading-7">{highlightText(item.term, query)}</dt>
                <dd className="max-w-[68ch] text-sm leading-7 text-muted-foreground">{highlightText(item.definition, query)}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  )
}
