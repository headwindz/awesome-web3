'use client'

import * as Dialog from '@radix-ui/react-dialog'
import * as Popover from '@radix-ui/react-popover'
import { useRef } from 'react'
import * as Avatar from '@radix-ui/react-avatar'
import { GitHubLogoIcon } from '@radix-ui/react-icons'
import { Box, LogOut, UserRound, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { accountMessages } from '@/i18n/account'
import { siteAuthEnabled } from '@/lib/auth/client'
import type { Locale } from '@/lib/locale'
import { accountProviders, useSiteAccount } from './site-account'

const providerNames = { google: 'Google', github: 'GitHub' }

function GoogleIcon() {
  return (
    <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.57c2.09-1.92 3.27-4.75 3.27-8.09Z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.76c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z" />
      <path fill="#FBBC05" d="M5.84 14.11a6.66 6.66 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9Z" />
      <path fill="#EA4335" d="M12 5.36c1.62 0 3.06.56 4.2 1.64l3.15-3.15A10.54 10.54 0 0 0 12 1a11 11 0 0 0-9.82 6.05l3.66 2.84C6.71 7.29 9.14 5.36 12 5.36Z" />
    </svg>
  )
}

function profileImage(metadata: Record<string, unknown>) {
  for (const value of [metadata.avatar_url, metadata.picture]) {
    if (typeof value !== 'string' || !value.startsWith('https://')) continue
    try {
      return new URL(value).href
    } catch {
      // Try the next provider metadata field.
    }
  }
}

const accountTrigger = 'h-11 w-16 cursor-pointer px-0'

export function SiteAccountDialog({ locale }: { locale: Locale }) {
  const account = useSiteAccount()
  const copy = accountMessages[locale]
  const { user, ready, busy, errorCode } = account
  const errorMessage = errorCode && (errorCode === 'unknown_error' ? copy.failed : `${copy.failed} (${errorCode})`)
  const hoverOpened = useRef(false)
  if (!siteAuthEnabled) return null

  if (user) {
    return (
      <div
        onPointerEnter={(event) => {
          if (event.pointerType !== 'mouse' || account.open) return
          hoverOpened.current = true
          account.setOpen(true)
        }}
        onPointerLeave={(event) => {
          if (event.pointerType !== 'mouse' || !hoverOpened.current) return
          hoverOpened.current = false
          account.setOpen(false)
        }}
      >
        <Popover.Root open={account.open} onOpenChange={(open) => {
          hoverOpened.current = false
          account.setOpen(open)
        }}>
          <Popover.Trigger asChild>
            <Button
              type="button"
              variant="ghost"
              className={accountTrigger}
              aria-label={copy.account}
              onClick={(event) => {
                if (!hoverOpened.current) return
                hoverOpened.current = false
                event.preventDefault()
              }}
            >
              <Avatar.Root aria-hidden="true" className="grid size-7 shrink-0 place-items-center overflow-hidden rounded-full bg-muted text-xs font-semibold text-foreground">
                <Avatar.Image
                  src={profileImage(user.user_metadata)}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="size-full object-cover"
                />
                <Avatar.Fallback className="grid size-full place-items-center">
                  {user.email?.slice(0, 1).toUpperCase() || <UserRound />}
                </Avatar.Fallback>
              </Avatar.Root>
            </Button>
          </Popover.Trigger>
          <Popover.Content
            align="end"
            aria-label={copy.account}
            onOpenAutoFocus={(event) => {
              if (hoverOpened.current) event.preventDefault()
            }}
            onFocusCapture={() => { hoverOpened.current = false }}
            className="z-[60] w-max min-w-48 max-w-[min(24rem,calc(100vw-2rem))] rounded-xl border border-border bg-popover p-2 text-popover-foreground shadow-md"
          >
            <p className="px-3 py-2 text-start text-sm [overflow-wrap:anywhere]">{user.email ?? copy.signedIn}</p>
            <Button type="button" variant="ghost" className="min-h-11 w-full cursor-pointer justify-start"
              disabled={busy} onClick={() => void account.signOut()}>
              <LogOut aria-hidden="true" />
              {copy.signOut}
            </Button>
            {errorMessage && <p role="alert" className="px-3 py-2 text-sm text-destructive">{errorMessage}</p>}
          </Popover.Content>
        </Popover.Root>
      </div>
    )
  }

  return (
    <Dialog.Root open={account.open} onOpenChange={account.setOpen}>
      <Dialog.Trigger asChild>
        <Button type="button" variant="ghost" className={accountTrigger}>
          {copy.signIn}
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/55 backdrop-blur-sm" />
        <Dialog.Content className="fixed inset-x-4 top-1/2 z-[61] mx-auto max-h-[calc(100dvh-2rem)] max-w-sm -translate-y-1/2 overflow-y-auto rounded-2xl border border-border bg-popover px-5 py-8 text-center text-popover-foreground shadow-2xl sm:px-8">
          <div aria-hidden="true" className="mx-auto mb-4 grid size-12 place-items-center rounded-2xl bg-primary text-primary-foreground">
            <Box size={30} strokeWidth={1.7} />
          </div>
          <Dialog.Title className="text-balance text-2xl font-semibold tracking-tight">{copy.title}</Dialog.Title>
          <Dialog.Description className="mt-1.5 text-balance text-sm leading-5 text-muted-foreground">
            {ready ? copy.intro : copy.loading}
          </Dialog.Description>
          <Dialog.Close asChild>
            <Button type="button" variant="ghost" size="icon" className="absolute right-2 top-2 size-11 cursor-pointer rounded-full text-muted-foreground" aria-label={copy.close}>
              <X aria-hidden="true" />
            </Button>
          </Dialog.Close>
          {ready && (
            <div className="mt-6 grid gap-3">
              {accountProviders.map((provider) => (
                <Button key={provider} type="button" variant="outline" className="h-12 cursor-pointer gap-3 rounded-xl transition-colors hover:border-primary/60"
                  disabled={busy} onClick={() => void account.signIn(provider)}>
                  {provider === 'google' ? <GoogleIcon /> : <GitHubLogoIcon aria-hidden="true" className="size-5" />}
                  {copy.continueWith(providerNames[provider])}
                </Button>
              ))}
            </div>
          )}
          {errorMessage && <p role="alert" className="mt-3 text-sm text-destructive">{errorMessage}</p>}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
