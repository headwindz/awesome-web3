'use client'

import { ThumbsUp } from 'lucide-react'
import { useResourceVotes } from './use-resource-votes'
import { resourcesMessages } from '@/i18n/resources'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { ResourceCard } from '@/app/resources/resource-card'
import { CATEGORIES_LIST, RESOURCES, Category } from './constants'
import type { Locale } from '@/lib/locale'
import { Hero } from '../../components/hero'

export default function ResourcesPage({ locale }: { locale: Locale }) {
  const votes = useResourceVotes()
  const copy = resourcesMessages[locale]
  const [selectedCategory, setSelectedCategory] = useState(Category.All)
  const [isSticky, setIsSticky] = useState(false)
  const filterRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSticky(!entry.isIntersecting)
      },
      { threshold: [1], rootMargin: '-65px 0px 0px 0px' }
    )

    if (filterRef.current) {
      observer.observe(filterRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const filteredResources =
    selectedCategory === Category.All
      ? RESOURCES
      : RESOURCES.filter((resource) => resource.category === selectedCategory)

  return (
    <div className="bg-background min-h-screen">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <Hero
          kind="resources"
          title={<>{copy.title}<span className="text-primary">.</span></>}
          description={copy.intro}
        />
      </div>

      {/* Sentinel for sticky detection */}
      <div ref={filterRef} className="h-0" />

      {/* Filter Section */}
      <section
        className={`sticky top-16 z-10 py-4 mb-4 transition-all ${
          isSticky
            ? 'bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b'
            : ''
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="flex gap-1.5 overflow-x-auto pb-1 sm:flex-wrap">
            {CATEGORIES_LIST.map((category) => {
              const Icon = category.icon
              return (
                <Button
                  key={category.name}
                  variant={
                    selectedCategory === category.name ? 'default' : 'outline'
                  }
                  size="sm"
                  className="min-h-10 text-xs px-3 gap-2 cursor-pointer rounded-lg"
                  aria-pressed={selectedCategory === category.name}
                  onClick={() => setSelectedCategory(category.name)}
                >
                  {Icon && <Icon className="size-3" />}
                  {copy.categories[category.name]}
                </Button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="mx-auto max-w-[1440px] px-5 lg:px-10 pb-16">
        {votes.failed && (
          <button type="button" onClick={votes.retry} className="mb-4 text-sm text-primary underline">
            {copy.retry}
          </button>
        )}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredResources.map((resource) => {
            const vote = votes.get(resource.url)
            const label = !votes.signedIn ? copy.signIn : vote?.voted ? copy.removeVote : copy.vote
            return (
              <ResourceCard
                key={resource.category + resource.url}
                resource={{
                  ...resource,
                  description: resource.description[locale],
                  category: copy.categories[resource.category],
                }}
                showCategory={selectedCategory === Category.All}
                vote={votes.enabled && !votes.failed && (
                  <div className="absolute bottom-3.5 right-5">
                    {vote?.failed && (
                      <span role="alert" className="absolute bottom-full right-0 w-48 rounded-md border bg-card p-2 text-xs shadow">
                        {copy.failed}
                      </span>
                    )}
                    <button
                      type="button"
                      title={label}
                      aria-label={`${label} ${resource.title} (${vote?.total ?? '…'})`}
                      aria-pressed={vote?.voted ?? false}
                      disabled={!vote || vote.pending}
                      onClick={() => vote && votes.toggle(resource.url, vote.voted)}
                      className="inline-flex h-9 min-w-14 cursor-pointer items-center justify-center gap-1 rounded-lg border bg-card px-2 text-sm tabular-nums text-muted-foreground hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-wait disabled:opacity-60 aria-pressed:border-primary aria-pressed:bg-primary/10 aria-pressed:text-primary"
                    >
                      <ThumbsUp aria-hidden fill={vote?.voted ? "currentColor" : "none"} className="size-4" />
                      {vote?.total ?? '…'}
                    </button>
                  </div>
                )}
              />
            )
          })}
        </div>
      </section>
    </div>
  )
}
