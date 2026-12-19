import { ArrowUpRight } from 'lucide-react'
type Resource = {
  title: string
  description: string
  url: string
  category: string
}
export function ResourceCard({
  resource,
  showCategory = true,
  vote,
}: {
  resource: Resource
  vote?: React.ReactNode
  showCategory?: boolean
}) {
  return (
    <article className="relative">
      <a
        href={resource.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="mb-6 flex items-center justify-between gap-4">
          <span className="text-[11px] text-muted-foreground">
            {showCategory
              ? resource.category
              : new URL(resource.url).hostname.replace('www.', '')}
          </span>
          <ArrowUpRight
            size={18}
            className="text-muted-foreground transition-colors group-hover:text-primary"
          />
        </div>
        <h2 className="text-lg font-medium tracking-tight group-hover:text-primary">
          {resource.title}
        </h2>
        <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
          {resource.description}
        </p>
        <span className="mt-6 truncate border-t border-border pt-4 pr-20 font-mono text-[10px] text-muted-foreground">
          {new URL(resource.url).hostname.replace('www.', '')}
        </span>
      </a>
      {vote}
    </article>
  )
}
