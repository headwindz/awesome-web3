import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createLocalCourseProgressStore, emptyProgress } from './progress-store.ts'

const key = 'awesome-web3-learn-v1'
const lessonIds = new Set(['wallet-lesson', 'accounts-recovery'])

test('loads existing progress and preserves other lessons when writing', async () => {
  const quiz = { answers: { 0: 1 }, checked: true, completed: true }
  const storage = new Map([
    [key, JSON.stringify({ quizzes: { 'wallet-lesson': quiz }, last: 'wallet-lesson' })],
  ])
  const getStorage = () => ({
    getItem: (id) => storage.get(id) ?? null,
    setItem: (id, value) => storage.set(id, value),
  })
  const first = createLocalCourseProgressStore(lessonIds, getStorage)
  const second = createLocalCourseProgressStore(lessonIds, getStorage)

  assert.deepEqual(await first.load(), {
    quizzes: { 'wallet-lesson': quiz },
    last: 'wallet-lesson',
  })
  await first.update({ lessonId: 'accounts-recovery', quiz })
  await second.update({ last: 'accounts-recovery' })
  assert.deepEqual(await createLocalCourseProgressStore(lessonIds, getStorage).load(), {
    quizzes: { 'wallet-lesson': quiz, 'accounts-recovery': quiz },
    last: 'accounts-recovery',
  })
})

test('recovers corrupt data and reports unavailable storage', async () => {
  let raw = '{'
  const store = createLocalCourseProgressStore(lessonIds, () => ({
    getItem: () => raw,
    setItem: (_key, value) => { raw = value },
  }))
  assert.deepEqual(await store.load(), emptyProgress)
  await store.update({ last: 'wallet-lesson' })
  assert.equal((await store.load()).last, 'wallet-lesson')

  const blocked = createLocalCourseProgressStore(lessonIds, () => {
    throw new Error('Storage denied')
  })
  await assert.rejects(blocked.load(), /Storage denied/)
  await assert.rejects(blocked.update({ last: 'wallet-lesson' }), /Storage denied/)
})
