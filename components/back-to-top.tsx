'use client'

import { shellMessages } from '@/i18n/shell'

import { useState, useEffect } from 'react'
import { ArrowUp } from 'lucide-react'
import type { Locale } from '@/lib/locale'

export function BackToTop({ locale }: { locale: Locale }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show button when page is scrolled down 300px
      setIsVisible(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    })
  }

  if (!isVisible) return null

  const copy = shellMessages[locale]

  return (
    <button
      onClick={scrollToTop}
      className="cursor-pointer fixed bottom-5 right-5 inline-flex items-center justify-center w-12 h-12 rounded-lg border border-border bg-card text-primary hover:bg-muted transition-colors z-50"
      aria-label={copy.backToTop}
    >
      <ArrowUp className="size-5" />
    </button>
  )
}
