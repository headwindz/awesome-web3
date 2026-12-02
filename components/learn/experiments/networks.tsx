'use client'
import { learnClass } from '../styles'

import { scenarioChoice, type ExperimentProps } from './types'
import { networks } from '@/data/learn/course'
import { ChoiceGroup } from '../choice-group'

export function NetworksExperiment({ state, dispatch }: ExperimentProps) {
  const choose = scenarioChoice(dispatch)
  const n = networks[state.network]
  return (
    <>
      <ChoiceGroup
        labels={['Ethereum', 'Example L2', 'Sepolia testnet']}
        current={state.network}
        onChange={(i) => choose('network', i)}
      />
      <div className={learnClass('network-view')} role="status">
        <div className={learnClass('network-title')}>
          <strong>
            {n.name} · {n.kind}
          </strong>
          <span>Same illustrative EVM address: 0xA1…</span>
        </div>
        <div className={learnClass('network-record')}>
          <p>Native account balance on this network</p>
          <strong>
            {n.native} {state.network === 2 ? 'test ETH' : 'ETH'}
          </strong>
        </div>
        <div className={learnClass('network-record')}>
          <p>
            {state.tokenVisible
              ? 'DEMO token balance'
              : `DEMO hidden. The contract still records ${n.token} DEMO.`}
          </p>
          {state.tokenVisible && <strong>{n.token} DEMO</strong>}
        </div>
        <p>
          {n.description}. Amounts are fictional. Matching addresses do not
          prove that assets on two networks are equivalent.
        </p>
      </div>
      <button
        className={learnClass('secondary')}
        type="button"
        onClick={() => dispatch({ type: 'toggle-token' })}
      >
        {state.tokenVisible
          ? 'Hide DEMO in the interface'
          : 'Show DEMO in the interface'}
      </button>
    </>
  )
}
