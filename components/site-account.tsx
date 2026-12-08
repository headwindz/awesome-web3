'use client'

import type { User } from '@supabase/supabase-js'
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { localizePath, type Locale } from '@/lib/locale'
import { finishSiteSignIn, getSiteAuthClient, rememberAuthReturn, safeAuthErrorCode, siteAuthEnabled } from '@/lib/auth/client'

export const accountProviders = ['google', 'github'] as const
type Provider = typeof accountProviders[number]
type Flush = () => Promise<void>

function useAccountState(locale: Locale) {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [ready, setReady] = useState(!siteAuthEnabled)
  const [errorCode, setErrorCode] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [open, setOpen] = useState(false)
  const pendingSave = useRef<Flush | null>(null)
  const registerPendingSave = useCallback((flush: Flush) => {
    pendingSave.current = flush
    return () => {
      if (pendingSave.current === flush) pendingSave.current = null
    }
  }, [])

  useEffect(() => {
    const client = getSiteAuthClient()
    if (!client) return
    let active = true
    const callback = finishSiteSignIn(client)
    if (callback) {
      void callback.then(({ errorCode, returnTo }) => {
        if (!active) return
        if (errorCode) {
          setErrorCode(errorCode)
          setOpen(true)
        }
        if (returnTo) router.replace(returnTo)
      })
    }
    const { data: { subscription } } = client.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      void Promise.resolve(callback).then(() => {
        if (active) setReady(true)
      })
    })
    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [router])

  async function run(action: () => Promise<void>, redirecting = false) {
    setErrorCode(null)
    setBusy(true)
    try {
      await pendingSave.current?.()
      await action()
      if (redirecting) return
    } catch (error) {
      setErrorCode(safeAuthErrorCode(error instanceof Error && 'code' in error ? error.code : null))
    }
    setBusy(false)
  }

  return {
    ready, user, errorCode, busy, open, setOpen, registerPendingSave,
    signIn(provider: Provider) {
      return run(async () => {
        rememberAuthReturn()
        const client = getSiteAuthClient()!
        const redirectTo = new URL(localizePath('/', locale), window.location.origin)
        redirectTo.searchParams.set('site-auth', '1')
        const options = { redirectTo: redirectTo.href, skipBrowserRedirect: true }
        const { data, error } = await client.auth.signInWithOAuth({ provider, options })
        if (error || !data?.url) throw error ?? new Error('Missing OAuth URL')
        window.location.assign(data.url)
      }, true)
    },
    signOut() {
      return run(async () => {
        const { error } = await getSiteAuthClient()!.auth.signOut({ scope: 'local' })
        if (error) throw error
        setOpen(false)
      })
    },
  }
}

const SiteAccountContext = createContext<ReturnType<typeof useAccountState> | null>(null)

export function SiteAccountProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const account = useAccountState(locale)
  return <SiteAccountContext.Provider value={account}>{children}</SiteAccountContext.Provider>
}

export function useSiteAccount() {
  const account = useContext(SiteAccountContext)
  if (!account) throw new Error('SiteAccountProvider is missing')
  return account
}
