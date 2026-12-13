'use client'

import { resourcesMessages } from '@/i18n/resources'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { ResourceCard } from '@/app/resources/resource-card'
import { CATEGORIES_LIST, RESOURCES, Category } from './constants'
import type { Locale } from '@/lib/locale'
import { Hero } from '../../components/hero'

export default function ResourcesPage({ locale }: { locale: Locale }) {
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
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredResources.map((resource, index) => (
            <ResourceCard
              key={index}
              resource={{
                ...resource,
                description: resource.description[locale],
                category: copy.categories[resource.category],
              }}
              index={index}
              showCategory={selectedCategory === Category.All}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
