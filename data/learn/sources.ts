import type { Locale } from '@/lib/locale'
import { learnSourceMessages } from '../../i18n/learn-sources'

const sources = {
  bitcoin: {
    url: 'https://bitcoin.org/bitcoin.pdf',
    format: 'paper',
  },
  web3: {
    url: 'https://ethereum.org/web3/',
    format: 'reading',
  },
  nodes: {
    url: 'https://ethereum.org/developers/docs/nodes-and-clients/',
    format: 'documentation',
  },
  accounts: {
    url: 'https://ethereum.org/developers/docs/accounts/',
    format: 'documentation',
  },
  tx: {
    url: 'https://ethereum.org/developers/docs/transactions/',
    format: 'documentation',
  },
  gas: {
    url: 'https://ethereum.org/developers/docs/gas/',
    format: 'documentation',
  },
  consensus: {
    url: 'https://ethereum.org/developers/docs/consensus-mechanisms/',
    format: 'documentation',
  },
  pos: {
    url: 'https://ethereum.org/developers/docs/consensus-mechanisms/pos/',
    format: 'documentation',
  },
  governance: {
    url: 'https://ethereum.org/governance/',
    format: 'reading',
  },
  contract: {
    url: 'https://ethereum.org/developers/docs/smart-contracts/',
    format: 'documentation',
  },
  security: {
    url: 'https://ethereum.org/developers/docs/smart-contracts/security/',
    format: 'documentation',
  },
  erc20: {
    url: 'https://eips.ethereum.org/EIPS/eip-20',
    format: 'standard',
  },
  erc721: {
    url: 'https://eips.ethereum.org/EIPS/eip-721',
    format: 'standard',
  },
  permit: {
    url: 'https://eips.ethereum.org/EIPS/eip-2612',
    format: 'standard',
  },
  oracle: {
    url: 'https://ethereum.org/developers/docs/oracles/',
    format: 'documentation',
  },
  stable: {
    url: 'https://ethereum.org/stablecoins/',
    format: 'reading',
  },
  uniswap: {
    url: 'https://developers.uniswap.org/docs/get-started/concepts/how-uniswap-works',
    format: 'documentation',
  },
  aave: {
    url: 'https://aave.com/faq',
    format: 'documentation',
  },
  scaling: {
    url: 'https://ethereum.org/developers/docs/scaling/',
    format: 'documentation',
  },
  optimistic: {
    url: 'https://ethereum.org/developers/docs/scaling/optimistic-rollups/',
    format: 'documentation',
  },
  validity: {
    url: 'https://ethereum.org/developers/docs/scaling/zk-rollups/',
    format: 'documentation',
  },
  bridges: {
    url: 'https://ethereum.org/developers/docs/bridges/',
    format: 'documentation',
  },
  availability: {
    url: 'https://ethereum.org/developers/docs/data-availability/',
    format: 'documentation',
  },
  ipfs: {
    url: 'https://docs.ipfs.tech/concepts/what-is-ipfs/',
    format: 'reading',
  },
  pinning: {
    url: 'https://docs.ipfs.tech/how-to/pin-files/',
    format: 'documentation',
  },
  credentials: {
    url: 'https://www.w3.org/TR/vc-data-model-2.0/',
    format: 'standard',
  },
  privacy: {
    url: 'https://ethereum.org/privacy/',
    format: 'reading',
  },
  mev: {
    url: 'https://ethereum.org/developers/docs/mev/',
    format: 'documentation',
  },
  mit: {
    url: 'https://ocw.mit.edu/courses/15-s12-blockchain-and-money-fall-2018/',
    format: 'videoCourse',
  },
  hub: {
    url: 'https://ethereum.org/learn/',
    format: 'learningPath',
  },
} as const

export type SourceId = keyof typeof sources
export type SourceFormat = (typeof sources)[SourceId]['format']

type LocalizedSource = {
  title: string
  description: string
  url: string
  format: string
}

function localizeSources(locale: Locale): Record<string, LocalizedSource> {
  const { sources: copy, formats } = learnSourceMessages[locale]
  return Object.fromEntries(
    (Object.keys(sources) as SourceId[]).map((id) => {
      const { url, format } = sources[id]
      return [id, { ...copy[id], url, format: formats[format] }]
    })
  )
}

const sourcesByLocale = {
  en: localizeSources('en'),
  'zh-CN': localizeSources('zh-CN'),
}

export function sourcesForLocale(locale: Locale) {
  return sourcesByLocale[locale]
}
