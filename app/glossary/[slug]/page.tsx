import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react'
import { glossaryTerms, glossaryTopics } from '../constant'

type PageProps = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return glossaryTerms.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const item = glossaryTerms.find((term) => term.slug === slug)
  return item ? {
    title: `${item.term} | Web3 Glossary`,
    description: item.definition,
  } : {}
}

export default async function GlossaryEntry({ params }: PageProps) {
  const { slug } = await params
  const topic = glossaryTopics.find(({ terms }) => terms.some((term) => term.slug === slug))
  if (!topic) notFound()

  const index = topic.terms.findIndex((term) => term.slug === slug)
  const item = topic.terms[index]
  const previous = topic.terms[index - 1]
  const next = topic.terms[index + 1]
  const related = item.related.flatMap((name) =>
    glossaryTerms.filter((term) => term.term === name)
  )

  return (
    <main className="scroll-mt-[65px] bg-background selection:bg-primary selection:text-primary-foreground">
      <div className="mx-auto max-w-3xl px-5 pb-8 pt-5 sm:px-8 sm:pt-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-sm underline-offset-4 text-muted-foreground">
          <Link href="/glossary" className="inline-flex min-h-11 items-center rounded-sm hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary">Glossary</Link>
          <ChevronRight aria-hidden="true" className="size-4 text-primary" />
          <Link href={`/glossary#${topic.id}`} className="inline-flex min-h-11 items-center rounded-sm text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary">
            {topic.title}
          </Link>
        </nav>
        <article className="pb-4 pt-3 sm:pt-5">
          <h1 className="text-balance wrap-break-word text-4xl font-medium leading-tight tracking-tight sm:text-6xl">
            {item.term}
          </h1>
          <p className="mt-4 max-w-[65ch] text-lg leading-relaxed text-pretty text-foreground/85 sm:mt-6 sm:text-xl">
            {item.definition}
          </p>
          <p className="mt-4 max-w-[65ch] leading-relaxed text-foreground/85">
            {item.detail}
          </p>
          {item.flow && (
            <figure className="mt-6 rounded-xl border border-border bg-card p-4 sm:p-5">
              <figcaption className="mb-3 font-medium">How it works</figcaption>
              <ol className="space-y-2">
                {item.flow.map(({ label, description }, step) => (
                  <li key={label}>
                    {step > 0 && <ArrowDown aria-hidden="true" className="mx-auto mb-2 size-4 text-primary" />}
                    <div className="rounded-lg border border-border bg-background px-4 py-3">
                      <p className="font-medium">{label}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </figure>
          )}
          {related.length > 0 && (
            <section className="mt-7" aria-labelledby="related-terms">
              <h2 id="related-terms" className="text-lg font-medium">Related terms</h2>
              <ul className="mt-2 flex flex-wrap gap-2">
                {related.map(({ term, slug }) => (
                  <li key={slug} className="min-w-0">
                    <Link href={`/glossary/${slug}`} className="block wrap-break-word rounded-lg border border-border px-3 py-2 text-sm hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-primary">
                      {term}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section className="mt-7" aria-labelledby="further-reading">
            <h2 id="further-reading" className="text-lg font-medium">Further reading</h2>
            <ul className="mt-1 divide-y divide-border">
              {item.sources.map(({ title, url }) => (
                <li key={url}>
                  <a href={url} className="inline-flex min-h-11 items-center gap-2 rounded-sm py-2 text-sm text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-primary">
                    {title}
                    <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </article>
        <nav aria-label="More terms in this topic" className="grid gap-3 border-t border-border pt-4 sm:grid-cols-2 sm:gap-4">
          {previous && (
            <Link href={`/glossary/${previous.slug}`} className="group min-w-0 rounded-xl border border-border bg-card px-4 py-3 hover:border-primary hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary">
              <span className="mb-1 flex items-center gap-2 text-sm text-muted-foreground">
                <ArrowLeft aria-hidden="true" className="size-4 text-primary" /> Previous term
              </span>
              <span className="break-words font-medium underline-offset-4 group-hover:underline">{previous.term}</span>
            </Link>
          )}
          {next && (
            <Link href={`/glossary/${next.slug}`} className="group min-w-0 rounded-xl border border-border bg-card px-4 py-3 hover:border-primary hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary sm:col-start-2 sm:text-right">
              <span className="mb-1 flex items-center gap-2 text-sm text-muted-foreground sm:justify-end">
                Next term <ArrowRight aria-hidden="true" className="size-4 text-primary" />
              </span>
              <span className="break-words font-medium underline-offset-4 group-hover:underline">{next.term}</span>
            </Link>
          )}
        </nav>
      </div>
    </main>
  )
}
