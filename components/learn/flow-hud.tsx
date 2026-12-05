import { useLearnLocale, useWalletCourse } from './learn-locale'
import { learnClass } from './styles'
import {
  formatAmount as fmt,
  paymentFee,
  permissionStatus,
  type FlowKind,
  type Simulation,
} from '@/lib/learn/simulation'
function HudValue({
  label,
  value,
  before,
}: {
  label: string
  value: string
  before?: string
}) {
  return (
    <div>
      <span>{label}</span>
      {before ? (
        <strong className={learnClass('hud-change')}>
          <span className={learnClass('prior-value')} aria-hidden="true">
            {before}
          </span>
          <span className={learnClass('committed-value')}>{value}</span>
        </strong>
      ) : (
        <strong>{value}</strong>
      )}
    </div>
  )
}
export function FlowHud({
  kind,
  state,
}: {
  kind: FlowKind
  state: Simulation
}) {
  const { t } = useLearnLocale()
  const { custodyModels, recoveryScenarios } = useWalletCourse()
  if (kind === 'payment') {
    const after = `${fmt(2 - state.amount - paymentFee(state))} ETH`
    return (
      <>
        <HudValue
          label={t('flow.walletView')}
          value={state.tx === 5 ? after : '2 ETH'}
          before={state.tx === 5 ? '2 ETH' : undefined}
        />
        <HudValue
          label={t('flow.publicLedger')}
          value={state.tx >= 3 ? after : '2 ETH'}
          before={state.tx === 3 ? '2 ETH' : undefined}
        />
        <div className={learnClass('hud-stage')}>
          <span>{t('flow.state')}</span>
          <strong>
            {
              [
                t('flow.draft'),
                t('flow.signed'),
                t('flow.pending'),
                t('flow.included'),
                t('shared.finalized'),
                t('flow.refreshed'),
              ][state.tx]
            }
          </strong>
        </div>
      </>
    )
  }
  if (kind === 'permission') {
    const p = permissionStatus(state),
      recording =
        state.permission >= 2 &&
        state.permissionStep === (state.permission === 3 ? 3 : 2)
    return (
      <>
        <HudValue label={t('shared.aliceTokens')} value={`${p.balance} DEMO`} />
        <HudValue
          label={t('shared.allowance')}
          value={`${p.allowance} DEMO`}
          before={recording ? '0 DEMO' : undefined}
        />
      </>
    )
  }
  if (kind === 'recovery')
    return (
      <>
        <HudValue label={t('flow.publicRecord')} value={t('flow.balanceUnchanged')} />
        <HudValue
          label={t('flow.scenario')}
          value={recoveryScenarios[state.recovery].label}
        />
      </>
    )
  return (
    <HudValue
      label={t('flow.controlArrangement')}
      value={custodyModels[state.custody].name}
    />
  )
}
