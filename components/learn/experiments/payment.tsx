'use client'
import { learnClass } from '../styles'

import type { ExperimentProps } from './types'
import { NativeSelect } from '@/components/ui/native-select'
import { paymentFee, formatAmount as fmt } from '@/lib/learn/simulation'
import { FlowExperiment } from '../flow-experiment'

export function PaymentExperiment({ state, dispatch }: ExperimentProps) {
  const applied = state.tx >= 3,
    fee = paymentFee(state)
  return (
    <>
      <div className={learnClass('field-row')}>
        <label className={learnClass('field')} htmlFor="payment-amount">
          Send amount (ETH)
          <NativeSelect
            id="payment-amount"
            value={state.amount}
            disabled={state.tx > 0}
            onChange={(e) =>
              dispatch({
                type: 'payment',
                field: 'amount',
                value: Number(e.target.value),
              })
            }
          >
            {[0.25, 1, 2].map((n) => (
              <option key={n} value={n}>
                {n} ETH
              </option>
            ))}
          </NativeSelect>
        </label>
        <label className={learnClass('field')} htmlFor="payment-rate">
          Illustrative effective gas price
          <NativeSelect
            id="payment-rate"
            value={state.rate}
            disabled={state.tx > 0}
            onChange={(e) =>
              dispatch({
                type: 'payment',
                field: 'rate',
                value: Number(e.target.value),
              })
            }
          >
            {[3, 10, 30].map((n) => (
              <option key={n} value={n}>
                {n} gwei
              </option>
            ))}
          </NativeSelect>
        </label>
      </div>
      <FlowExperiment kind="payment" state={state} dispatch={dispatch} />
      {state.txError && (
        <p className={learnClass('tx-error')} role="alert">
          {state.txError}
        </p>
      )}
      <details className={learnClass('payment-details')}>
        <summary>Inspect the balances and gas calculation</summary>
        <dl className={learnClass('calculation')}>
          <div>
            <dt>Gas used</dt>
            <dd>21,000 gas</dd>
          </div>
          <div>
            <dt>Fee = gas × price</dt>
            <dd>{fmt(fee)} ETH</dd>
          </div>
          <div>
            <dt>Total Alice pays</dt>
            <dd>{fmt(state.amount + fee)} ETH</dd>
          </div>
          <div>
            <dt>Nonce</dt>
            <dd>{applied ? '7 → 8' : '7'}</dd>
          </div>
          <div>
            <dt>Alice’s recorded balance</dt>
            <dd>{applied ? fmt(2 - state.amount - fee) : '2'} ETH</dd>
          </div>
          <div>
            <dt>Bob’s recorded balance</dt>
            <dd>{applied ? fmt(0.4 + state.amount) : '0.4'} ETH</dd>
          </div>
        </dl>
      </details>
      <p className={learnClass('model-context')}>
        All actions are simulated. Return to Prepare to try a different amount.
        Replaying this example does not reverse an onchain transfer.
      </p>
    </>
  )
}
