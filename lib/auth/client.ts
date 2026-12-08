import { createClient, type SupabaseClient } from '@supabase/supabase-js'

function parseProjectUrl(value: string | undefined) {
  const candidate = value?.trim()
  if (!candidate || !/^https?:\/\//i.test(candidate)) return undefined

  try {
    new URL(candidate)
    return candidate
  } catch {
    return undefined
  }
}

const url = parseProjectUrl(process.env.NEXT_PUBLIC_SUPABASE_URL)
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim()

export const siteAuthEnabled = Boolean(url && key)
let client: SupabaseClient | undefined
let callback: Promise<{ errorCode: string | null; returnTo: string | null }> | undefined
const returnKey = 'awesome-web3-auth-return'

export function rememberAuthReturn() {
  const { pathname, search, hash } = window.location
  window.sessionStorage.setItem(returnKey, pathname + search + hash)
}

function takeAuthReturn() {
  try {
    const path = window.sessionStorage.getItem(returnKey)
    window.sessionStorage.removeItem(returnKey)
    if (!path?.startsWith('/')) return null
    const url = new URL(path, window.location.origin)
    return url.origin === window.location.origin ? url.pathname + url.search + url.hash : null
  } catch {
    return null
  }
}

export function getSiteAuthClient() {
  if (!url || !key) return undefined
  return client ??= createClient(url, key, {
    auth: { flowType: 'pkce', detectSessionInUrl: false },
  })
}

export function safeAuthErrorCode(code: unknown) {
  return typeof code === 'string' && /^[a-z][a-z0-9_]{0,63}$/.test(code) ? code : 'unknown_error'
}

export function finishSiteSignIn(client: SupabaseClient) {
  const url = new URL(window.location.href)
  if (url.searchParams.get('site-auth') !== '1') return
  const fragment = new URLSearchParams(url.hash.slice(1))
  const fragmentError = fragment.has('error') || fragment.has('error_code')
  async function exchange() {
    const callbackError = url.searchParams.get('error_code') ?? fragment.get('error_code') ??
      url.searchParams.get('error') ?? fragment.get('error')
    if (callbackError !== null) return safeAuthErrorCode(callbackError)
    const code = url.searchParams.get('code')
    if (!code) return 'missing_auth_code'
    try {
      const { error } = await client.auth.exchangeCodeForSession(code)
      return error ? safeAuthErrorCode(error.code) : null
    } catch {
      return 'unknown_error'
    }
  }
  return callback ??= (async () => {
    const errorCode = await exchange()
    const returnTo = takeAuthReturn()
    for (const parameter of ['site-auth', 'code', 'error', 'error_code', 'error_description', 'sb_flow_id']) {
      url.searchParams.delete(parameter)
    }
    if (fragmentError) url.hash = ''
    window.history.replaceState(window.history.state, '', url)
    return { errorCode, returnTo }
  })()
}
