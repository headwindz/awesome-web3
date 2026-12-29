'use client'
import { useLearnLocale, useWalletCourse } from '../learn-locale'
import { learnClass } from '../styles'

import { scenarioChoice, type ExperimentProps } from './types'
import { WalletDiagram } from '../diagrams/wallet-diagram'
import { ChoiceGroup } from '../choice-group'

export function WalletModelExperiment({ state, dispatch }: ExperimentProps) {
  const { t } = useLearnLocale()
  const { modelParts } = useWalletCourse()
  const choose = scenarioChoice(dispatch)
  const part = modelParts[state.model]
  return (
    <>
      <div
        className={learnClass('compact-diagram concept-workbench')}
        data-focus={['wallet', 'signer', 'ledger'][state.model]}
      >
        <div className={learnClass('canvas-viewport aspect-[600/370] max-h-[240px]')}>
          <svg
            className={learnClass('compact-svg')}
            viewBox="0 0 600 370"
            role="img"
            aria-label={t('walletModel.interfaceSigningAuthorityPublicRecord')}
          >
            <WalletDiagram state={state} mode="concept" />
          </svg>
        </div>
      </div>
      <ChoiceGroup
        labels={modelParts.map((p) => p.label)}
        current={state.model}
        onChange={(i) => choose('model', i)}
        label={t('walletModel.exploreRoles')}
      />
      <div className={learnClass('explanation')} role="status">
        <h3>{part.title}</h3>
        <p>{part.body}</p>
      </div>
    </>
  )
}
