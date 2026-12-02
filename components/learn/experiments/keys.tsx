'use client'
import { learnClass } from '../styles'

import { scenarioChoice, type ExperimentProps } from './types'

import { ChoiceGroup } from '../choice-group'

export function KeysExperiment({ state, dispatch }: ExperimentProps) {
  const choose = scenarioChoice(dispatch)
  const multi = state.derivation === 1
  return (
    <>
      <ChoiceGroup
        labels={['One account', 'Several accounts']}
        current={state.derivation}
        onChange={(i) => choose('derivation', i)}
      />
      <div className={learnClass('secret-flow')}>
        <div className={learnClass('secret-part secret')}>
          <strong>Recovery phrase</strong>
          <p>Secret backup material. Words intentionally not shown.</p>
        </div>
        <span aria-hidden="true">→</span>
        <div className={learnClass('secret-part secret')}>
          <strong>{multi ? 'Signing key A · B · C' : 'One signing key'}</strong>
          <p>
            {multi
              ? 'Each account has its own key.'
              : 'Used to make signatures.'}{' '}
            Keep this secret.
          </p>
        </div>
        <span aria-hidden="true">→</span>
        <div className={learnClass('secret-part public')}>
          <strong>{multi ? 'Address A · B · C' : 'Public address'}</strong>
          <p>
            {multi
              ? 'Different addresses, one backup origin.'
              : 'A public destination and identifier.'}
          </p>
        </div>
      </div>
      <p role="status" className={learnClass('model-context')}>
        {multi
          ? 'A compatible wallet can derive several accounts from one phrase. Losing that phrase can affect all accounts derived from it. Separately imported keys may require separate backups.'
          : 'Derivation proceeds from secret material toward a public address. Knowing an address does not let someone work backward to the signing key.'}
      </p>
    </>
  )
}
