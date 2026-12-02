import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  initialSimulation,
  simulationReducer,
  paymentFee,
  permissionStatus,
} from './simulation.ts'

const step = (state, kind, value) =>
  simulationReducer(state, { type: 'step', kind, step: value })

test('an insufficient payment cannot advance to signing or change the example', () => {
  const state = simulationReducer(initialSimulation, {
    type: 'payment',
    field: 'amount',
    value: 2,
  })
  const blocked = step(state, 'payment', 1)
  assert.equal(blocked.tx, 0)
  assert.match(blocked.txError, /Reduce the amount/)
  assert.equal(blocked.amount, 2)
  const corrected = simulationReducer(blocked, {
    type: 'payment',
    field: 'amount',
    value: 1,
  })
  assert.equal(corrected.txError, '')
  assert.equal(step(corrected, 'payment', 1).tx, 1)
})

test('payment inputs stay fixed after signing and can be edited after returning to Prepare', () => {
  const signed = step(initialSimulation, 'payment', 1)
  assert.deepEqual(
    simulationReducer(signed, { type: 'payment', field: 'amount', value: 1 }),
    signed
  )
  const prepared = step(signed, 'payment', 0)
  assert.equal(
    simulationReducer(prepared, { type: 'payment', field: 'amount', value: 1 })
      .amount,
    1
  )
  assert.equal(paymentFee(initialSimulation), 0.000063)
})

test('flow navigation clamps its boundaries and replay does not accumulate financial mutations', () => {
  const final = step(initialSimulation, 'payment', 99)
  assert.equal(final.tx, 5)
  const replayed = step(step(final, 'payment', 0), 'payment', 5)
  assert.deepEqual(replayed, final)
  assert.equal(step(final, 'payment', -1).tx, 0)
})

test('a permit signature changes no allowance until submission, then spending reduces it', () => {
  let state = simulationReducer(initialSimulation, {
    type: 'choose',
    field: 'permission',
    value: 3,
  })
  state = step(state, 'permission', 2)
  assert.equal(permissionStatus(state).signed, true)
  assert.equal(permissionStatus(state).allowance, 0)
  state = step(state, 'permission', 3)
  assert.equal(permissionStatus(state).allowance, 100)
  assert.equal(permissionStatus(state).balance, 100)
  state = step(state, 'permission', 4)
  assert.equal(permissionStatus(state).allowance, 90)
  assert.equal(permissionStatus(state).balance, 90)
})

test('connecting and logging in cannot approve or spend tokens', () => {
  for (const permission of [0, 1]) {
    const state = step({ ...initialSimulation, permission }, 'permission', 99)
    assert.equal(state.permissionStep, 2)
    assert.equal(permissionStatus(state).allowance, 0)
    assert.equal(permissionStatus(state).balance, 100)
  }
})

test('changing scenarios resets their flow and hiding a token changes only its visibility', () => {
  for (const field of ['permission', 'custody', 'recovery']) {
    const advanced = step(initialSimulation, field, 2)
    const changed = simulationReducer(advanced, {
      type: 'choose',
      field,
      value: 1,
    })
    assert.equal(changed[`${field}Step`], 0)
  }
  const hidden = simulationReducer(initialSimulation, { type: 'toggle-token' })
  assert.deepEqual(hidden, { ...initialSimulation, tokenVisible: false })
})
