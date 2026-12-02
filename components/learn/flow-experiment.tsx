'use client'
import { useCallback, type Dispatch } from 'react'
import { getFlowDefinition } from '@/data/learn/flows'
import {
  getStep,
  type FlowKind,
  type Simulation,
  type SimulationAction,
} from '@/lib/learn/simulation'
import { FlowPlayer } from './flow-player'
import { FlowHud } from './flow-hud'
import { WalletDiagram } from './diagrams/wallet-diagram'
import { PermissionDiagram, CustodyDiagram } from './diagrams/authority-diagram'
export function FlowExperiment({
  kind,
  state,
  dispatch,
}: {
  kind: FlowKind
  state: Simulation
  dispatch: Dispatch<SimulationAction>
}) {
  const onStep = useCallback(
    (step: number) => dispatch({ type: 'step', kind, step }),
    [dispatch, kind]
  )
  const variant =
    kind === 'custody'
      ? state.custody
      : kind === 'permission'
        ? state.permission
        : kind === 'recovery'
          ? state.recovery
          : 0
  return (
    <FlowPlayer
      key={`${kind}-${variant}`}
      definition={getFlowDefinition(kind, state)}
      step={getStep(kind, state)}
      onStep={onStep}
      blocked={!!state.txError && kind === 'payment'}
      labels={
        kind === 'payment'
          ? [
              'Prepare',
              'Sign',
              'Broadcast',
              'Include',
              'Finalize',
              'Read result',
            ]
          : undefined
      }
      hud={<FlowHud kind={kind} state={state} />}
    >
      {({ reducedMotion }) =>
        kind === 'payment' || kind === 'recovery' ? (
          <WalletDiagram
            state={state}
            mode={kind}
            reducedMotion={reducedMotion}
          />
        ) : kind === 'permission' ? (
          <PermissionDiagram state={state} reducedMotion={reducedMotion} />
        ) : (
          <CustodyDiagram state={state} reducedMotion={reducedMotion} />
        )
      }
    </FlowPlayer>
  )
}
