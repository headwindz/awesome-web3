'use client'
import { useLearnLocale, useWalletCourse } from '../learn-locale'
import { learnClass } from '../styles'

import { scenarioChoice, type ExperimentProps } from './types'
import { ChoiceGroup } from '../choice-group'

export function NetworksExperiment({ state, dispatch }: ExperimentProps) {
  const { t } = useLearnLocale()
  const { networks } = useWalletCourse()
  const choose = scenarioChoice(dispatch)
  const n = networks[state.network]
  return (
    <>
      <ChoiceGroup
        labels={['Ethereum', t('networks.exampleL2'), t('networks.sepoliaTestnet')]}
        current={state.network}
        onChange={(i) => choose('network', i)}
      />
      <div className={learnClass('network-view')} role="status">
        <div className={learnClass('network-title')}>
          <strong>
            {n.name} · {n.kind}
          </strong>
          <span>{t('networks.sameIllustrativeEvmAddress0xa1')}</span>
        </div>
        <div className={learnClass('network-record')}>
          <p>{t('networks.nativeAccountBalanceNetwork')}</p>
          <strong>
            {n.native} {state.network === 2 ? t('networks.testEth') : 'ETH'}
          </strong>
        </div>
        <div className={learnClass('network-record')}>
          <p>
            {state.tokenVisible
              ? t('networks.demoTokenBalance')
              : t('networks.demoHiddenContractStillRecords', n.token)}
          </p>
          {state.tokenVisible && <strong>{n.token} DEMO</strong>}
        </div>
        <p>
          {n.description}
          {t(
            'networks.fictionalAmountsNote'
          )}
        </p>
      </div>
      <button
        className={learnClass('secondary')}
        type="button"
        onClick={() => dispatch({ type: 'toggle-token' })}
      >
        {state.tokenVisible
          ? t('networks.hideDemoInInterface')
          : t('networks.showDemoInInterface')}
      </button>
    </>
  )
}
