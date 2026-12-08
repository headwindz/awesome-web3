'use client'

import * as Dialog from '@radix-ui/react-dialog'
import * as Popover from '@radix-ui/react-popover'
import { useRef } from 'react'
import * as Avatar from '@radix-ui/react-avatar'
import { LogOut, UserRound, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { accountMessages } from '@/i18n/account'
import { siteAuthEnabled } from '@/lib/auth/client'
import type { Locale } from '@/lib/locale'
import { accountProviders, useSiteAccount } from './site-account'

const providerNames = { google: 'Google', github: 'GitHub' }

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
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/55" />
        <Dialog.Content className="fixed inset-x-4 top-1/2 z-[61] mx-auto max-h-[calc(100dvh-2rem)] max-w-sm -translate-y-1/2 overflow-y-auto rounded-xl border border-border bg-popover p-5 text-popover-foreground sm:p-6">
          <Dialog.Title className="pr-10 text-xl font-semibold tracking-tight">{copy.signIn}</Dialog.Title>
          <Dialog.Description className="mt-2 break-words text-sm leading-6 text-muted-foreground">
            {ready ? copy.intro : copy.loading}
          </Dialog.Description>
          <Dialog.Close asChild>
            <Button type="button" variant="ghost" size="icon" className="absolute right-2 top-2 size-11" aria-label={copy.close}>
              <X aria-hidden="true" />
            </Button>
          </Dialog.Close>
          {ready && (
            <div className="mt-5 grid gap-2">
              {accountProviders.map((provider) => (
                <Button key={provider} type="button" variant="outline" className="min-h-11"
                  disabled={busy} onClick={() => void account.signIn(provider)}>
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
