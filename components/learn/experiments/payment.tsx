'use client'
import { useLearnLocale } from '../learn-locale'
import { learnClass } from '../styles'

import type { ExperimentProps } from './types'
import { NativeSelect } from '@/components/ui/native-select'
import { paymentFee, formatAmount as fmt } from '@/lib/learn/simulation'
import { FlowExperiment } from '../flow-experiment'

export function PaymentExperiment({ state, dispatch }: ExperimentProps) {
  const { t } = useLearnLocale()
  const applied = state.tx >= 3,
    fee = paymentFee(state)
  return (
    <>
      <div className={learnClass('field-row')}>
        <label className={learnClass('field')} htmlFor="payment-amount">
          {t('payment.sendAmountEth')}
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
          {t('demo.gasPrice')}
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
          {t(
            'payment.requestNeedsEthButAlice',
            fmt(state.amount + fee)
          )}
        </p>
      )}
      <details className={learnClass('payment-details')}>
        <summary>{t('payment.inspectBalancesGasCalculation')}</summary>
        <dl className={learnClass('calculation')}>
          <div>
            <dt>{t('payment.gasUsed')}</dt>
            <dd>21,000 gas</dd>
          </div>
          <div>
            <dt>{t('payment.feeGasPrice')}</dt>
            <dd>{fmt(fee)} ETH</dd>
          </div>
          <div>
            <dt>{t('payment.totalAlicePays')}</dt>
            <dd>{fmt(state.amount + fee)} ETH</dd>
          </div>
          <div>
            <dt>{t('payment.nonce')}</dt>
            <dd>{applied ? '7 → 8' : '7'}</dd>
          </div>
          <div>
            <dt>{t('payment.aliceRecordedBalance')}</dt>
            <dd>{applied ? fmt(2 - state.amount - fee) : '2'} ETH</dd>
          </div>
          <div>
            <dt>{t('payment.bobRecordedBalance')}</dt>
            <dd>{applied ? fmt(0.4 + state.amount) : '0.4'} ETH</dd>
          </div>
        </dl>
      </details>
      <p className={learnClass('model-context')}>
        {t(
          'payment.allActionsSimulatedReturnPrepare'
        )}
      </p>
    </>
  )
}
