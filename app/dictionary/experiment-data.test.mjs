import { labTitles, isLab } from './lab-titles.ts'
import assert from 'node:assert/strict'
import { globSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { getExperiment } from './experiment-data.ts'

const tag = (file) => readFileSync(file, 'utf8').match(/^<([A-Za-z0-9]+) \/>$/m)?.[1]

test('paired articles use the same experiment and numerical readings', () => {
  const demos = new Set()
  for (const file of globSync('data/dictionary/*/*/en.md')) {
    const name = tag(file)
    assert.equal(tag(file.replace(/en\.md$/, 'zh.md')), name, file)
    if (name) demos.add(name)
  }
  assert.ok(demos.size)
  for (const [name, [en, zh]] of Object.entries(labTitles)) {
    assert.ok(demos.has(name), name)
    assert.notEqual(en, zh, name)
  }
  for (const name of demos) {
    if (isLab(name)) continue
    const en = getExperiment(name, 'en')
    const zh = getExperiment(name, 'zh-CN')
    assert.ok(en.readings.length > 1 && en.readings[en.initial], name)
    assert.equal(en.initial, zh.initial, name)
    assert.equal(en.readings.length, zh.readings.length, name)
    for (const field of ['title', 'prompt', 'label']) assert.notEqual(en[field], zh[field], name)
    for (const [index, row] of en.readings.entries()) {
      const translated = zh.readings[index]
      assert.notEqual(row.note, translated.note, name)
      assert.ok(
        row.bars.every(([, value]) => Number.isFinite(value) && value >= 0),
        name
      )
      assert.deepEqual(
        row.bars.map((pair) => pair[1]),
        translated.bars.map((pair) => pair[1]),
        name
      )
    }
  }
})

test('thresholds and balances match the worked examples', () => {
  function bars(name, input) {
    const row = getExperiment(name, 'en').readings.find((row) => row.input === String(input))
    return row.bars.map((pair) => pair[1])
  }
  assert.deepEqual(bars('MerkleProof', 8), [3, 4])
  assert.deepEqual(bars('MerkleProof', 16), [4, 5])
  assert.deepEqual(bars('AccountConflict', 2), [2, 2])
  assert.deepEqual(bars('AccountConflict', 3), [1, 2])
  assert.deepEqual(bars('AtomicLoan', 1000), [1000, 1001])
  assert.deepEqual(bars('Insurance', 119), [119, 120])
  assert.deepEqual(bars('NodeLag', 103), [2, 5])
  assert.deepEqual(bars('NodeLag', 104), [5, 5])
  assert.deepEqual(bars('EscrowDeadline', 72), [100, 100])
  assert.deepEqual(bars('FeedScale', 8), [1.2345, 1.2345])
  assert.deepEqual(bars('VoteOverlap', 2), [0, 1])
  assert.deepEqual(bars('VoteOverlap', 3), [2, 1])
  assert.deepEqual(bars('FuelBudget', 51000), [51000, 0])
  assert.deepEqual(bars('FuelBudget', 80000), [52000, 28000])
  assert.deepEqual(bars('PermitClock', '12:00'), [70, 70])
  assert.deepEqual(bars('PermitClock', '12:01'), [70, 0])
  assert.deepEqual(bars('SupplyRace', 300), [1, 0])
  assert.deepEqual(bars('SupplyRace', 301), [0, 0])
  assert.deepEqual(bars('VaultValue', 10), [100, 100])
  assert.deepEqual(bars('IntegerSplit', 3), [3, 1])
  assert.deepEqual(bars('RouteCapacity', 100), [80, 60])
  assert.deepEqual(bars('NextNonce', 8), [8, 8])
  assert.deepEqual(bars('Relay', 2), [10, 0])
  assert.deepEqual(bars('Relay', 3), [10, 10])
})
