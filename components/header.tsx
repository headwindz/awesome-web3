'use client'

import { SiteAccountDialog } from '@/components/site-account-dialog'
import { shellMessages } from '@/i18n/shell'

import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { ArrowUpRight, Box, Globe, Menu, Moon, Sun, X } from 'lucide-react'
import { GitHubLogoIcon } from '@radix-ui/react-icons'
import Link from 'next/link'
import { useTheme } from 'next-themes'
import { usePathname } from 'next/navigation'
import { localizePath, otherLocale, unlocalizedPath, type Locale } from '@/lib/locale'

const navItems = [
  { href: '/', key: 'timeline' },
  { href: '/learn', key: 'learn' },
  { href: '/resources', key: 'resources' },
  { href: '/dictionary', key: 'dictionary' },
] as const
const iconButton =
  'inline-flex size-11 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary'

export function Header({ locale }: { locale: Locale }) {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const copy = shellMessages[locale]
  const alternateLocale = otherLocale[locale]
  const pagePath = unlocalizedPath(pathname)
  const alternatePath = localizePath(pagePath, alternateLocale)
  useEffect(() => setMounted(true), [])
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])

  function toggleTheme() {
    const nextTheme = resolvedTheme === 'dark' ? 'light' : 'dark'
    const page = document as Document & {
      startViewTransition?: (update: () => void) => unknown
    }

    if (!page.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTheme(nextTheme)
      return
    }

    page.startViewTransition(() => {
      // Apply the new theme before the browser captures the second frame.
      flushSync(() => setTheme(nextTheme))
    })
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-1 px-3 sm:gap-4 sm:px-5 lg:px-10">
        <Link
          href={localizePath("/", locale)}
          aria-label={copy.home}
          className="flex shrink-0 items-center gap-2.5 rounded-sm focus-visible:outline-2 focus-visible:outline-primary"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Box size={21} strokeWidth={1.7} />
          </span>
          <span className="hidden text-[17px] font-semibold tracking-tight min-[400px]:inline">
            awesome<span className="text-primary">web3</span>
            <span className="text-primary">.</span>
          </span>
        </Link>
        <nav
          aria-label={copy.mainNavigation}
          className="hidden h-full items-center gap-1 lg:flex"
        >
          {navItems.map(({ href, key }) => (
            <Link
              key={href}
              href={localizePath(href, locale)}
              aria-current={pagePath === href ? 'page' : undefined}
              className="relative flex h-full items-center px-4 text-[13px] text-muted-foreground transition-colors after:absolute after:inset-x-4 after:bottom-0 after:h-0.5 after:bg-transparent hover:text-foreground aria-[current=page]:text-primary aria-[current=page]:after:bg-primary"
            >
              {copy.navigation[key]}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <a
            href={alternatePath}
            hrefLang={alternateLocale}
            lang={alternateLocale}
            title={shellMessages[alternateLocale].languageName}
            onClick={(event) => {
              event.currentTarget.href = alternatePath + window.location.search + window.location.hash
            }}
            className={`${iconButton} gap-1.5 border border-border sm:w-24`}
          >
            <Globe size={16} aria-hidden="true" />
            <span className="sr-only text-xs font-medium sm:not-sr-only">
              {shellMessages[alternateLocale].languageName}
            </span>
          </a>
          <a
            href="https://github.com/headwindz/awesome-web3"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={copy.github}
            className={`${iconButton} hidden sm:inline-flex`}
          >
            <GitHubLogoIcon className="size-4" />
          </a>
          <button
            aria-label={
              mounted && resolvedTheme === 'dark'
                ? copy.lightTheme
                : copy.darkTheme
            }
            onClick={toggleTheme}
            className={`${iconButton} cursor-pointer`}
          >
            {mounted && resolvedTheme === 'dark' ? (
              <Sun size={17} />
            ) : (
              <Moon size={17} />
            )}
          </button>
          <SiteAccountDialog locale={locale} />
          <button
            className={`${iconButton} lg:hidden`}
            aria-label={open ? copy.closeNavigation : copy.openNavigation}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          aria-label={copy.mobileNavigation}
          className="grid border-t border-border bg-background px-5 py-3 lg:hidden"
        >
          {navItems.map(({ href, key }) => (
            <Link
              onClick={() => setOpen(false)}
              href={localizePath(href, locale)}
              key={href}
              aria-current={pagePath === href ? 'page' : undefined}
              className="flex min-h-12 items-center justify-between rounded-lg px-3 text-sm text-muted-foreground hover:bg-muted aria-[current=page]:bg-primary/10 aria-[current=page]:text-primary"
            >
              {copy.navigation[key]}
              <ArrowUpRight size={15} />
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
