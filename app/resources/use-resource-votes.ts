import { useEffect, useState } from 'react'
import { useSiteAccount } from '@/components/site-account'
import { getSiteAuthClient, siteAuthEnabled } from '@/lib/auth/client'
import { RESOURCES } from './constants'

const urls = [...new Set(RESOURCES.map(resource => resource.url))]
type Vote = { total: number; voted: boolean; pending?: boolean; failed?: boolean }
type Row = Vote & { resource_url: string }
const empty: Vote = { total: 0, voted: false }

export function useResourceVotes() {
  const { ready, user, setOpen } = useSiteAccount()
  const account = user?.id
  const [load, reload] = useState(0)
  const [state, setState] = useState<{
    account?: string
    votes: Record<string, Vote>
    failed: boolean
  }>()

  useEffect(() => {
    const client = getSiteAuthClient()
    if (!ready || !client) return
    let active = true
    void client.rpc('get_resource_votes', { urls }).then(({ data, error }) => {
      if (!active) return
      const votes = Object.fromEntries(((data ?? []) as Row[]).map(row => [row.resource_url, row]))
      setState({ account, votes, failed: Boolean(error) })
    })
    return () => { active = false }
  }, [account, ready, load])

  async function toggle(url: string, voted: boolean) {
    if (!account) return setOpen(true)
    function update(vote: Vote) {
      setState(current => current && current.account === account
        ? { ...current, votes: { ...current.votes, [url]: vote } }
        : current)
    }
    const previous = state?.votes[url] ?? empty
    update({ ...previous, pending: true, failed: false })
    const { data } = await getSiteAuthClient()!.rpc('set_resource_vote', {
      url, upvoted: !voted,
    }).single<Row>()
    update(data ?? { ...previous, failed: true })
  }

  const current = state?.account === account ? state : undefined
  return {
    enabled: siteAuthEnabled,
    signedIn: Boolean(account),
    failed: current?.failed,
    retry() {
      setState(undefined)
      reload(n => n + 1)
    },
    get(url: string) {
      return current && !current.failed ? current.votes[url] ?? empty : undefined
    },
    toggle,
  }
}
