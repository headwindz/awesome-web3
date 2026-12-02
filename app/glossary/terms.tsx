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
    <div className="space-y-16">
      {letters.map((letter) => (
        <section key={letter} id={`letter-${letter}`} className="scroll-mt-24">
          {/* Letter Header */}
          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg border border-primary/30 bg-primary/10 text-primary font-mono text-xl">
              {letter}
            </div>
            <div className="h-px flex-1 bg-border" />
            <span className="text-sm text-muted-foreground">
              {groupedByLetter[letter].length}{' '}
              {groupedByLetter[letter].length === 1 ? 'term' : 'terms'}
            </span>
          </div>

          {/* Terms Grid */}
          <div className="grid">
            {groupedByLetter[letter].map((item) => (
              <div
                key={item.term}
                className="group relative border-b border-border py-7 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-medium text-foreground group-hover:text-primary transition-colors mb-2">
                      {highlightText(item.term, query)}
                    </h3>
                    <p className="max-w-[72ch] text-sm text-muted-foreground leading-7">
                      {highlightText(item.definition, query)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
