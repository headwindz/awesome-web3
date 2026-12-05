import { test } from 'node:test'
import assert from 'node:assert/strict'
import { learnText } from '../../i18n/learn-text.ts'
import {
  swapResult,
  healthFactor,
  voteResult,
  demonstrationAt,
} from './demonstration.ts'

test('a constant-product swap conserves the invariant and has increasing price impact', () => {
  const small = swapResult(1),
    large = swapResult(50)
  assert.ok(Math.abs(small.x * small.y - 100000) < 1e-8)
  assert.ok(Math.abs(large.x * large.y - 100000) < 1e-8)
  assert.ok(small.average < 10)
  assert.ok(large.average < small.average)
  assert.ok(large.output < 500)
})

test('collateral crosses eligibility at the threshold, rather than at the initial borrow amount', () => {
  assert.equal(healthFactor(1000), 1.6)
  assert.equal(healthFactor(625), 1)
  assert.ok(healthFactor(600) < 1)
})

test('the classroom vote requires turnout and a strict majority', () => {
  assert.equal(voteResult(50).passed, false)
  assert.equal(voteResult(100).passed, false)
  assert.equal(voteResult(110).passed, true)
})

test('changing an input updates the displayed calculation without mutating authored stages', () => {
  const demo = {
    kind: 'collateral',
    control: 'collateral',
    title: 'Example',
    labels: ['C', 'D', 'T', 'HF'],
    note: 'Fictional',
    stages: Array.from({ length: 4 }, () => ({
      label: 'Step',
      title: 'Title',
      body: 'Body',
      values: ['original', '', '', ''],
      status: 'Original',
    })),
  }
  const changed = demonstrationAt(demo, 600, learnText('en'))
  assert.deepEqual(changed.stages[0].values, ['$1,000', '$500', '80%', '1.60'])
  assert.deepEqual(changed.stages[2].values, ['$600', '$500', '80%', '0.96'])
  assert.match(changed.stages[2].status, /Eligible/)
  assert.equal(demo.stages[2].values[0], 'original')
})
