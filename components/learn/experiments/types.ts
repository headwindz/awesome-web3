import type { Dispatch } from 'react'
import type { Simulation, SimulationAction } from '@/lib/learn/simulation'
export interface ExperimentProps {
  state: Simulation
  dispatch: Dispatch<SimulationAction>
}

export function scenarioChoice(dispatch: Dispatch<SimulationAction>) {
  return (
    field: Extract<SimulationAction, { type: 'choose' }>['field'],
    value: number
  ) => dispatch({ type: 'choose', field, value })
}
