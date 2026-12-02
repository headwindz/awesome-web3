'use client'
import { learnClass } from '../styles'

import { scenarioChoice, type ExperimentProps } from './types'
import { custodyModels } from '@/data/learn/course'
import { ChoiceGroup } from '../choice-group'

import { FlowExperiment } from '../flow-experiment'

export function CustodyExperiment({ state, dispatch }: ExperimentProps) {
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
          <dt>Who authorizes?</dt>
          <dd>{model.control}</dd>
        </div>
        <div>
          <dt>How is access recovered?</dt>
          <dd>{model.recovery}</dd>
        </div>
        <div>
          <dt>What must you rely on?</dt>
          <dd>{model.dependency}</dd>
        </div>
      </dl>
      <div className={learnClass('takeaway')}>{model.limit}</div>
    </>
  )
}
