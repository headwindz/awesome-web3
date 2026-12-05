'use client'
import { useLearnLocale } from './learn-locale'
import { learnClass } from './styles'

import type { ExperimentProps } from './experiments/types'
import { WalletModelExperiment } from './experiments/walletmodel'
import { KeysExperiment } from './experiments/keys'
import { PaymentExperiment } from './experiments/payment'
import { CustodyExperiment } from './experiments/custody'
import { PermissionExperiment } from './experiments/permission'
import { RecoveryExperiment } from './experiments/recovery'
import { NetworksExperiment } from './experiments/networks'
const experiments = [
  WalletModelExperiment,
  KeysExperiment,
  PaymentExperiment,
  CustodyExperiment,
  PermissionExperiment,
  RecoveryExperiment,
  NetworksExperiment,
]
export function Experiment({
  section,
  ...props
}: ExperimentProps & { section: number }) {
  const { t } = useLearnLocale()
  const Component = experiments[section]
  return Component ? (
    <section
      className={learnClass('explorer')}
      aria-label={t('experiments.interactiveLessonExample')}
    >
      <div className={learnClass('explorer-body')}>
        <Component {...props} />
      </div>
    </section>
  ) : null
}
