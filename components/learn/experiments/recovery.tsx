'use client'
import { learnClass } from '../styles'

import { scenarioChoice, type ExperimentProps } from './types'
import { recoveryScenarios } from '@/data/learn/course'
import { ChoiceGroup } from '../choice-group'

import { FlowExperiment } from '../flow-experiment'

export function RecoveryExperiment({ state, dispatch }: ExperimentProps) {
  const choose = scenarioChoice(dispatch)
  const r = recoveryScenarios[state.recovery]
  return (
    <>
      <ChoiceGroup
        labels={recoveryScenarios.map((r) => r.label)}
        current={state.recovery}
        onChange={(i) => choose('recovery', i)}
        label="Recovery scenarios"
      />
      <FlowExperiment kind="recovery" state={state} dispatch={dispatch} />
      <div className={learnClass('scenario-result')} role="status">
        <h3>{r.title}</h3>
        <p>{r.body}</p>
        <dl className={learnClass('control-facts')}>
          <div>
            <dt>Network record</dt>
            <dd>{r.record}</dd>
          </div>
          <div>
            <dt>Can Alice act?</dt>
            <dd>{r.access}</dd>
          </div>
          <div>
            <dt>Security consequence</dt>
            <dd>{r.security}</dd>
          </div>
        </dl>
        <p>{r.outcome}</p>
      </div>
    </>
  )
}
