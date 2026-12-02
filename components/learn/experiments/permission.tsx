'use client'
import { learnClass } from '../styles'

import { scenarioChoice, type ExperimentProps } from './types'
import { permissions } from '@/data/learn/course'
import { permissionStatus } from '@/lib/learn/simulation'
import { ChoiceGroup } from '../choice-group'

import { FlowExperiment } from '../flow-experiment'

export function PermissionExperiment({ state, dispatch }: ExperimentProps) {
  const choose = scenarioChoice(dispatch)
  const p = permissions[state.permission],
    status = permissionStatus(state)
  return (
    <>
      <ChoiceGroup
        labels={['Connect', 'Sign in', 'Approve', 'Permit']}
        current={state.permission}
        onChange={(i) => choose('permission', i)}
      />
      <FlowExperiment kind="permission" state={state} dispatch={dispatch} />
      <div className={learnClass('permission-prompt')}>
        <div className={learnClass('request-sheet')}>
          <h3>{p.title}</h3>
          <p>Read what the site is requesting.</p>
          <dl>
            {[
              ['Origin', p.site],
              ['Requested action', p.request],
              ['Details', p.detail],
              ['Scope', p.scope],
            ].map(([key, value]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <button
            className={learnClass('primary')}
            type="button"
            disabled={status.signed}
            onClick={() =>
              dispatch({
                type: 'step',
                kind: 'permission',
                step: state.permission < 2 ? 1 : 2,
              })
            }
          >
            {status.signed ? 'Request simulated' : p.button}
          </button>
        </div>
        <div className={learnClass('permission-impact')}>
          <h3>What can this actually change?</h3>
          <p>{p.impact}</p>
          <div className={learnClass('permission-state')} role="status">
            <p>
              Alice’s tokens: <strong>{status.balance} DEMO</strong>
            </p>
            <p>
              Onchain allowance: <strong>{status.allowance} DEMO</strong>
            </p>
            <p>
              Signature held by site:{' '}
              {state.permission === 3 && status.signed
                ? status.submitted
                  ? 'Consumed permit; its nonce prevents replay'
                  : 'Permit authorizing up to 100 DEMO'
                : state.permission === 1 && status.signed
                  ? 'Login message only'
                  : 'None in this example'}
            </p>
            {status.signed && (
              <p>
                {status.spent
                  ? 'The spender transferred 10 DEMO. Alice has 90 left.'
                  : status.submitted
                    ? 'Permit accepted onchain. The nonce is consumed, the allowance is 100 DEMO, and no tokens have moved yet.'
                    : p.after}
              </p>
            )}
          </div>
          {status.signed && state.permission >= 2 && (
            <button
              className={learnClass('secondary')}
              type="button"
              disabled={status.spent}
              onClick={() =>
                dispatch({
                  type: 'step',
                  kind: 'permission',
                  step: state.permission === 3 ? 4 : 3,
                })
              }
            >
              {status.spent
                ? '10 DEMO transferred'
                : state.permission === 3
                  ? 'Submit permit, then spend 10 DEMO'
                  : 'Use allowance: spend 10 DEMO'}
            </button>
          )}
        </div>
      </div>
      <p className={learnClass('model-context')}>
        Each request starts an independent example with 100 DEMO and no
        allowance. This simplified token reduces a finite allowance after
        spending.
      </p>
    </>
  )
}
