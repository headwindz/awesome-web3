import { learnClass } from './styles'
import { custodyModels, recoveryScenarios } from '@/data/learn/course'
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
  if (kind === 'payment') {
    const after = `${fmt(2 - state.amount - paymentFee(state))} ETH`
    return (
      <>
        <HudValue
          label="Wallet view"
          value={state.tx === 5 ? after : '2 ETH'}
          before={state.tx === 5 ? '2 ETH' : undefined}
        />
        <HudValue
          label="Public ledger"
          value={state.tx >= 3 ? after : '2 ETH'}
          before={state.tx === 3 ? '2 ETH' : undefined}
        />
        <div className={learnClass('hud-stage')}>
          <span>State</span>
          <strong>
            {
              [
                'Draft',
                'Signed',
                'Pending',
                'Included',
                'Finalized',
                'Refreshed',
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
        <HudValue label="Alice’s tokens" value={`${p.balance} DEMO`} />
        <HudValue
          label="Allowance"
          value={`${p.allowance} DEMO`}
          before={recording ? '0 DEMO' : undefined}
        />
      </>
    )
  }
  if (kind === 'recovery')
    return (
      <>
        <HudValue label="Public record" value="2 ETH · unchanged" />
        <HudValue
          label="Scenario"
          value={recoveryScenarios[state.recovery].label}
        />
      </>
    )
  return (
    <HudValue
      label="Control arrangement"
      value={custodyModels[state.custody].name}
    />
  )
}
