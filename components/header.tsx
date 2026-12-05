'use client'

import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { ArrowUpRight, Box, Menu, Moon, Sun, X } from 'lucide-react'
import { GitHubLogoIcon } from '@radix-ui/react-icons'
import Link from 'next/link'
import { useTheme } from 'next-themes'
import { usePathname } from 'next/navigation'

const navItems = [
  { href: '/', label: 'Timeline' },
  { href: '/learn', label: 'Learn' },
  { href: '/resources', label: 'Resources' },
  { href: '/dictionary', label: 'Dictionary' },
]
const iconButton =
  'inline-flex size-11 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary'

export function Header() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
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
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 lg:px-10">
        <Link
          href="/"
          aria-label="Awesome Web3 home"
          className="flex shrink-0 items-center gap-2.5 rounded-sm focus-visible:outline-2 focus-visible:outline-primary"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Box size={21} strokeWidth={1.7} />
          </span>
          <span className="text-[17px] font-semibold tracking-tight">
            awesome<span className="text-primary">web3</span>
            <span className="text-primary">.</span>
          </span>
        </Link>
        <nav
          aria-label="Main navigation"
          className="hidden h-full items-center gap-1 lg:flex"
        >
          {navItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? 'page' : undefined}
              className="relative flex h-full items-center px-4 text-[13px] text-muted-foreground transition-colors after:absolute after:inset-x-4 after:bottom-0 after:h-0.5 after:bg-transparent hover:text-foreground aria-[current=page]:text-primary aria-[current=page]:after:bg-primary"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <a
            href="https://github.com/headwindz/awesome-web3"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Awesome Web3 on GitHub"
            className={`${iconButton} hidden sm:inline-flex`}
          >
            <GitHubLogoIcon className="size-4" />
          </a>
          <button
            aria-label={
              mounted && resolvedTheme === 'dark'
                ? 'Switch to light theme'
                : 'Switch to dark theme'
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
          <button
            className={`${iconButton} lg:hidden`}
            aria-label={open ? 'Close navigation' : 'Open navigation'}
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
          aria-label="Mobile navigation"
          className="grid border-t border-border bg-background px-5 py-3 lg:hidden"
        >
          {navItems.map(({ href, label }) => (
            <Link
              onClick={() => setOpen(false)}
              href={href}
              key={href}
              aria-current={pathname === href ? 'page' : undefined}
              className="flex min-h-12 items-center justify-between rounded-lg px-3 text-sm text-muted-foreground hover:bg-muted aria-[current=page]:bg-primary/10 aria-[current=page]:text-primary"
            >
              {label}
              <ArrowUpRight size={15} />
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
