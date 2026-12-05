'use client'
import { useLearnLocale, useWalletCourse } from '../learn-locale'
import { learnClass } from '../styles'

import { scenarioChoice, type ExperimentProps } from './types'
import { ChoiceGroup } from '../choice-group'

import { FlowExperiment } from '../flow-experiment'

export function CustodyExperiment({ state, dispatch }: ExperimentProps) {
  const { t } = useLearnLocale()
  const { custodyModels } = useWalletCourse()
  const choose = scenarioChoice(dispatch)
  const model = custodyModels[state.custody]
  return (
    <>
      <ChoiceGroup
        labels={custodyModels.map((m) => m.name)}
        current={state.custody}
        onChange={(i) => choose('custody', i)}
      />
      <FlowExperiment kind="custody" state={state} dispatch={dispatch} />
      <dl className={learnClass('control-facts')}>
        <div>
          <dt>{t('custody.whoAuthorizes')}</dt>
          <dd>{model.control}</dd>
        </div>
        <div>
          <dt>{t('custody.howAccessRecovered')}</dt>
          <dd>{model.recovery}</dd>
        </div>
        <div>
          <dt>{t('custody.whatMustYouRely')}</dt>
          <dd>{model.dependency}</dd>
        </div>
      </dl>
      <div className={learnClass('takeaway')}>{model.limit}</div>
    </>
  )
}
