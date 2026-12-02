export type FlowKind = 'payment' | 'custody' | 'permission' | 'recovery'
export interface Simulation {
  model: number
  derivation: number
  tx: number
  amount: number
  rate: number
  txError: string
  custody: number
  permission: number
  permissionStep: number
  recovery: number
  custodyStep: number
  recoveryStep: number
  network: number
  tokenVisible: boolean
}
export const initialSimulation: Simulation = {
  model: 0,
  derivation: 0,
  tx: 0,
  amount: 0.25,
  rate: 3,
  txError: '',
  custody: 0,
  permission: 0,
  permissionStep: 0,
  recovery: 0,
  custodyStep: 0,
  recoveryStep: 0,
  network: 0,
  tokenVisible: true,
}
export const formatAmount = (value: number) =>
  Number(value.toFixed(9)).toString()
export const paymentFee = (state: Simulation) => (state.rate * 21000) / 1e9
export const getStep = (kind: FlowKind, state: Simulation) =>
  state[
    (
      {
        payment: 'tx',
        custody: 'custodyStep',
        permission: 'permissionStep',
        recovery: 'recoveryStep',
      } as const
    )[kind]
  ]
export function permissionStatus(state: Simulation) {
  const signed = state.permissionStep >= (state.permission < 2 ? 1 : 2)
  const submitted = state.permission === 3 && state.permissionStep >= 3
  const spent =
    state.permission >= 2 &&
    state.permissionStep >= (state.permission === 3 ? 4 : 3)
  const recorded =
    signed && state.permission >= 2 && (state.permission === 2 || submitted)
  return {
    signed,
    submitted,
    spent,
    recorded,
    balance: spent ? 90 : 100,
    allowance: recorded ? (spent ? 90 : 100) : 0,
  }
}
export type SimulationAction =
  | { type: 'step'; kind: FlowKind; step: number }
  | { type: 'payment'; field: 'amount' | 'rate'; value: number }
  | {
      type: 'choose'
      field:
        | 'model'
        | 'derivation'
        | 'custody'
        | 'permission'
        | 'recovery'
        | 'network'
      value: number
    }
  | { type: 'toggle-token' }
export function simulationReducer(
  state: Simulation,
  action: SimulationAction
): Simulation {
  if (action.type === 'toggle-token')
    return { ...state, tokenVisible: !state.tokenVisible }
  if (action.type === 'payment')
    return state.tx === 0
      ? { ...state, [action.field]: action.value, txError: '' }
      : state
  if (action.type === 'choose') {
    const reset =
      action.field === 'custody'
        ? { custodyStep: 0 }
        : action.field === 'permission'
          ? { permissionStep: 0 }
          : action.field === 'recovery'
            ? { recoveryStep: 0 }
            : {}
    return { ...state, ...reset, [action.field]: action.value }
  }
  const last =
    action.kind === 'payment'
      ? 5
      : action.kind === 'permission'
        ? state.permission < 2
          ? 2
          : state.permission === 3
            ? 4
            : 3
        : 4
  const step = Math.max(0, Math.min(last, action.step))
  if (
    action.kind === 'payment' &&
    step > 0 &&
    state.amount + paymentFee(state) > 2
  ) {
    return {
      ...state,
      txError: `This request needs ${formatAmount(state.amount + paymentFee(state))} ETH, but Alice has 2 ETH. Reduce the amount before signing. No balance changed.`,
    }
  }
  return {
    ...state,
    [action.kind === 'payment' ? 'tx' : `${action.kind}Step`]: step,
    txError: '',
  }
}
