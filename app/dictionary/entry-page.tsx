import { MDXRemote } from 'next-mdx-remote-client/rsc'
import { dictionaryMessages } from '@/i18n/dictionary'
import { localizedMetadata, localizePath, type Locale } from '@/lib/locale'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react'
import EntryDemo from './entry-demo'
import { getDictionaryTopics } from './constant'

export type PageProps = { params: Promise<{ slug: string }> }

function renderArticleText(text: string, locale: Locale) {
  return text.split(/(\[[^\]]+\]\((?:\.\/[a-z0-9-]+\.md|https?:\/\/[^\s)]+)\))/g).map((part, index) => {
    const link = /^\[([^\]]+)\]\((?:\.\/([a-z0-9-]+)\.md|(https?:\/\/[^\s)]+))\)$/.exec(part)
    if (!link) return part
    const className = 'rounded-sm text-primary underline underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-primary'
    return link[2] ? (
      <Link key={index} href={localizePath(`/dictionary/${link[2]}`, locale)} className={className}>{link[1]}</Link>
    ) : (
      <a key={index} href={link[3]} className={className}>{link[1]}</a>
    )
  })
}

function ArticleParagraph({ children, locale }: { children: string; locale: Locale }) {
  return (
    <p className="mt-4 max-w-[65ch] leading-relaxed text-foreground/85">
      {renderArticleText(children, locale)}
    </p>
  )
}

export async function entryMetadata(params: PageProps['params'], locale: Locale) {
  const { slug } = await params
  const item = getDictionaryTopics(locale).flatMap(({ terms }) => terms).find((term) => term.slug === slug)
  const { title } = dictionaryMessages[locale]
  return item ? localizedMetadata(`/dictionary/${slug}`, locale, `${item.term} | ${title}`, item.definition) : {}
}

export default async function DictionaryEntry({ params, locale }: PageProps & { locale: Locale }) {
  const { slug } = await params
  const copy = dictionaryMessages[locale]
  const topic = getDictionaryTopics(locale).find(({ terms }) => terms.some((term) => term.slug === slug))
  if (!topic) notFound()

  const index = topic.terms.findIndex((term) => term.slug === slug)
  const item = topic.terms[index]
  const demoName = item.demo?.slice(1, -3)
  const experiment = item.demo && demoName
    ? await MDXRemote({
        source: item.demo,
        options: { disableImports: true, disableExports: true },
        components: { [demoName]: () => <EntryDemo name={demoName} locale={locale} /> },
      })
    : null
  const renderParagraph = (paragraph: string) => paragraph === item.demo
    ? <div key={paragraph}>{experiment}</div>
    : <ArticleParagraph key={paragraph} locale={locale}>{paragraph}</ArticleParagraph>

  const previous = topic.terms[index - 1]
  const next = topic.terms[index + 1]
  return (
    <main className="scroll-mt-[65px] bg-background selection:bg-primary selection:text-primary-foreground">
      <div className="mx-auto max-w-3xl px-5 pb-8 pt-5 sm:px-8 sm:pt-10">
        <nav aria-label={copy.breadcrumbs} className="flex flex-wrap items-center gap-x-2 text-sm underline-offset-4 text-muted-foreground">
          <Link href={localizePath('/dictionary', locale)} className="inline-flex min-h-11 items-center rounded-sm hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary">{copy.name}</Link>
          <ChevronRight aria-hidden="true" className="size-4 text-primary" />
          <Link href={localizePath(`/dictionary#${topic.id}`, locale)} className="inline-flex min-h-11 items-center rounded-sm text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary">
            {topic.title}
          </Link>
        </nav>
        <article className="pb-4 pt-3 sm:pt-5">
          <h1 className="text-balance wrap-break-word text-4xl font-medium leading-tight tracking-tight sm:text-6xl">
            {item.term}
          </h1>
          <section aria-labelledby="entry-summary" className="mt-4 rounded-lg bg-muted px-4 py-3 sm:mt-6">
            <h2 id="entry-summary" className="text-xs font-semibold tracking-wide text-primary">{copy.summary}</h2>
            <p className="mt-1 max-w-[65ch] text-lg leading-relaxed text-pretty text-foreground/85 sm:text-xl">
              {item.definition}
            </p>
          </section>
          {item.explanation.map(renderParagraph)}
          {item.sections?.map(({ heading, paragraphs }) => (
            <section key={heading} className="mt-7">
              <h2 className="text-xl font-medium">{heading}</h2>
              {paragraphs.map(renderParagraph)}
            </section>
          ))}
          {item.flow && (
            <figure className="mt-6 rounded-xl border border-border bg-card p-4 sm:p-5">
              <figcaption className="mb-3 font-medium">{copy.howItWorks}</figcaption>
              <ol className="grid gap-2 sm:grid-flow-col sm:auto-cols-fr sm:gap-4">
                {item.flow.map(({ label, description }, step) => (
                  <li key={label} className="relative flex min-w-0 flex-col">
                    {step > 0 && <ArrowDown aria-hidden="true" className="mx-auto mb-2 size-4 text-primary sm:absolute sm:-left-4 sm:top-1/2 sm:mb-0 sm:-translate-y-1/2 sm:-rotate-90" />}
                    <div className="flex-1 rounded-lg border border-border bg-background px-3 py-3">
                      <p className="font-medium">{label}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{renderArticleText(description, locale)}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </figure>
          )}
          <section className="mt-7" aria-labelledby="further-reading">
            <h2 id="further-reading" className="text-lg font-medium">{copy.furtherReading}</h2>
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
        <nav aria-label={copy.moreTerms} className="grid gap-3 border-t border-border pt-4 sm:grid-cols-2 sm:gap-4">
          {previous && (
            <Link href={localizePath(`/dictionary/${previous.slug}`, locale)} className="group min-w-0 rounded-xl border border-border bg-card px-4 py-3 hover:border-primary hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary">
              <span className="mb-1 flex items-center gap-2 text-sm text-muted-foreground">
                <ArrowLeft aria-hidden="true" className="size-4 text-primary" /> {copy.previous}
              </span>
              <span className="break-words font-medium underline-offset-4 group-hover:underline">{previous.term}</span>
            </Link>
          )}
          {next && (
            <Link href={localizePath(`/dictionary/${next.slug}`, locale)} className="group min-w-0 rounded-xl border border-border bg-card px-4 py-3 hover:border-primary hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary sm:col-start-2 sm:text-right">
              <span className="mb-1 flex items-center gap-2 text-sm text-muted-foreground sm:justify-end">
                {copy.next} <ArrowRight aria-hidden="true" className="size-4 text-primary" />
              </span>
              <span className="break-words font-medium underline-offset-4 group-hover:underline">{next.term}</span>
            </Link>
          )}
        </nav>
      </div>
    </main>
  )
}
