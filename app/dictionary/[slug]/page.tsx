import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react'
import { dictionaryTerms, dictionaryTopics } from '../constant'

type PageProps = { params: Promise<{ slug: string }> }

function renderArticleText(text: string) {
  return text.split(/(\[[^\]]+\]\((?:\.\/[a-z0-9-]+\.md|https?:\/\/[^\s)]+)\))/g).map((part, index) => {
    const link = /^\[([^\]]+)\]\((?:\.\/([a-z0-9-]+)\.md|(https?:\/\/[^\s)]+))\)$/.exec(part)
    if (!link) return part
    const className = 'rounded-sm text-primary underline underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-primary'
    return link[2] ? (
      <Link key={index} href={`/dictionary/${link[2]}`} className={className}>{link[1]}</Link>
    ) : (
      <a key={index} href={link[3]} className={className}>{link[1]}</a>
    )
  })
}

function ArticleParagraph({ children }: { children: string }) {
  return (
    <p className="mt-4 max-w-[65ch] leading-relaxed text-foreground/85">
      {renderArticleText(children)}
    </p>
  )
}

export const dynamicParams = false

export function generateStaticParams() {
  return dictionaryTerms.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const item = dictionaryTerms.find((term) => term.slug === slug)
  return item ? {
    title: `${item.term} | Web3 Dictionary`,
    description: item.definition,
  } : {}
}

export default async function DictionaryEntry({ params }: PageProps) {
  const { slug } = await params
  const topic = dictionaryTopics.find(({ terms }) => terms.some((term) => term.slug === slug))
  if (!topic) notFound()

  const index = topic.terms.findIndex((term) => term.slug === slug)
  const item = topic.terms[index]
  const previous = topic.terms[index - 1]
  const next = topic.terms[index + 1]
  return (
    <main className="scroll-mt-[65px] bg-background selection:bg-primary selection:text-primary-foreground">
      <div className="mx-auto max-w-3xl px-5 pb-8 pt-5 sm:px-8 sm:pt-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-sm underline-offset-4 text-muted-foreground">
          <Link href="/dictionary" className="inline-flex min-h-11 items-center rounded-sm hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary">Dictionary</Link>
          <ChevronRight aria-hidden="true" className="size-4 text-primary" />
          <Link href={`/dictionary#${topic.id}`} className="inline-flex min-h-11 items-center rounded-sm text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary">
            {topic.title}
          </Link>
        </nav>
        <article className="pb-4 pt-3 sm:pt-5">
          <h1 className="text-balance wrap-break-word text-4xl font-medium leading-tight tracking-tight sm:text-6xl">
            {item.term}
          </h1>
          <section aria-labelledby="entry-summary" className="mt-4 rounded-lg bg-muted px-4 py-3 sm:mt-6">
            <h2 id="entry-summary" className="text-xs font-semibold tracking-wide text-primary">TL;DR</h2>
            <p className="mt-1 max-w-[65ch] text-lg leading-relaxed text-pretty text-foreground/85 sm:text-xl">
              {item.definition}
            </p>
          </section>
          {item.explanation.map((paragraph) => (
            <ArticleParagraph key={paragraph}>{paragraph}</ArticleParagraph>
          ))}
          {item.sections?.map(({ heading, paragraphs }) => (
            <section key={heading} className="mt-7">
              <h2 className="text-xl font-medium">{heading}</h2>
              {paragraphs.map((paragraph) => <ArticleParagraph key={paragraph}>{paragraph}</ArticleParagraph>)}
            </section>
          ))}
          {item.flow && (
            <figure className="mt-6 rounded-xl border border-border bg-card p-4 sm:p-5">
              <figcaption className="mb-3 font-medium">How it works</figcaption>
              <ol className="grid gap-2 sm:grid-flow-col sm:auto-cols-fr sm:gap-4">
                {item.flow.map(({ label, description }, step) => (
                  <li key={label} className="relative flex min-w-0 flex-col">
                    {step > 0 && <ArrowDown aria-hidden="true" className="mx-auto mb-2 size-4 text-primary sm:absolute sm:-left-4 sm:top-1/2 sm:mb-0 sm:-translate-y-1/2 sm:-rotate-90" />}
                    <div className="flex-1 rounded-lg border border-border bg-background px-3 py-3">
                      <p className="font-medium">{label}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{renderArticleText(description)}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </figure>
          )}
          <section className="mt-7" aria-labelledby="further-reading">
            <h2 id="further-reading" className="text-lg font-medium">Further reading</h2>
            <ul role="list" className="mt-1">
              {item.sources.map(({ title, url }) => (
                <li key={url}>
                  <a href={url} className="inline-flex min-h-7 items-center gap-2 rounded-sm py-0.5 text-sm text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-primary">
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
            <Link href={`/dictionary/${previous.slug}`} className="group min-w-0 rounded-xl border border-border bg-card px-4 py-3 hover:border-primary hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary">
              <span className="mb-1 flex items-center gap-2 text-sm text-muted-foreground">
                <ArrowLeft aria-hidden="true" className="size-4 text-primary" /> Previous term
              </span>
              <span className="break-words font-medium underline-offset-4 group-hover:underline">{previous.term}</span>
            </Link>
          )}
          {next && (
            <Link href={`/dictionary/${next.slug}`} className="group min-w-0 rounded-xl border border-border bg-card px-4 py-3 hover:border-primary hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary sm:col-start-2 sm:text-right">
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
