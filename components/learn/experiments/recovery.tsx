'use client'
import { useLearnLocale, useWalletCourse } from '../learn-locale'
import { learnClass } from '../styles'

import { scenarioChoice, type ExperimentProps } from './types'
import { ChoiceGroup } from '../choice-group'

import { FlowExperiment } from '../flow-experiment'

export function RecoveryExperiment({ state, dispatch }: ExperimentProps) {
  const { t } = useLearnLocale()
  const { recoveryScenarios } = useWalletCourse()
  const choose = scenarioChoice(dispatch)
  const r = recoveryScenarios[state.recovery]
  return (
    <>
      <ChoiceGroup
        labels={recoveryScenarios.map((r) => r.label)}
        current={state.recovery}
        onChange={(i) => choose('recovery', i)}
        label={t('recovery.recoveryScenarios')}
      />
      <FlowExperiment kind="recovery" state={state} dispatch={dispatch} />
      <div className={learnClass('scenario-result')} role="status">
        <h3>{r.title}</h3>
        <p>{r.body}</p>
        <dl className={learnClass('control-facts')}>
          <div>
            <dt>{t('recovery.networkRecord')}</dt>
            <dd>{r.record}</dd>
          </div>
          <div>
            <dt>{t('recovery.canAliceAct')}</dt>
            <dd>{r.access}</dd>
          </div>
          <div>
            <dt>{t('recovery.securityConsequence')}</dt>
            <dd>{r.security}</dd>
          </div>
        </dl>
        <p>{r.outcome}</p>
      </div>
    </>
  )
}
