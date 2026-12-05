import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import vm from 'node:vm'
const require = createRequire(import.meta.url)
const ts = require('typescript')
// Read the actual authoring modules with the repository's TypeScript compiler.
// This keeps Node's test runner independent of Next's alias/bundler resolution.
const cache = new Map()
function load(file) {
  if (cache.has(file)) return cache.get(file)
  if (file.endsWith('.json')) return JSON.parse(fs.readFileSync(file, 'utf8'))
  const module = { exports: {} }
  cache.set(file, module.exports)
  const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true },
  }).outputText
  const localRequire = (specifier) => {
    assert.ok(
      specifier.startsWith('.'),
      `Unexpected external curriculum import: ${specifier}`
    )
    let target = path.resolve(path.dirname(file), specifier)
    if (!path.extname(target)) target += '.ts'
    return load(target)
  }
  vm.compileFunction(code, ['require', 'module', 'exports'], {
    filename: file,
  })(localRequire, module, module.exports)
  cache.set(file, module.exports)
  return module.exports
}
const curriculum = load(path.resolve('data/learn/curriculum.ts'))
const { sources } = load(path.resolve('data/learn/sources.ts'))

test('the full syllabus has eight chapters, four available lessons each, and unique routes', () => {
  assert.equal(curriculum.courseChapters.length, 8)
  assert.equal(curriculum.courseOrder.length, 32)
  assert.equal(curriculum.courseLessons.length, 31)
  assert.equal(new Set(curriculum.courseOrder.map((l) => l.id)).size, 32)
  for (const chapter of curriculum.courseChapters)
    assert.equal(chapter.lessons.length, 4)
  for (const lesson of curriculum.courseOrder)
    assert.equal(
      curriculum.parseLessonHash(curriculum.lessonHref(lesson.id)),
      lesson.id
    )
  assert.equal(curriculum.parseLessonHash('#lesson/does-not-exist'), null)
})

test('every added lesson has substantial explanation, a complete demonstration, checks, and valid sources', () => {
  for (const lesson of curriculum.courseLessons) {
    assert.equal(lesson.sections.length, 5, lesson.id)
    assert.ok(
      lesson.sections
        .flatMap((s) => s.paragraphs)
        .join(' ')
        .split(/\s+/).length >= 275,
      `Insufficient explanation: ${lesson.id}`
    )
    assert.equal(lesson.demo.labels.length, 4, lesson.id)
    assert.ok(lesson.demo.stages.length >= 4, lesson.id)
    assert.ok(lesson.demo.note, lesson.id)
    for (const frame of lesson.demo.stages) {
      assert.equal(frame.values.length, 4, lesson.id)
      assert.ok(frame.title && frame.body && frame.status, lesson.id)
    }
    assert.equal(lesson.questions.length, 3, lesson.id)
    for (const question of lesson.questions) {
      assert.equal(question.answers.length, 3, lesson.id)
      assert.equal(new Set(question.answers).size, 3, lesson.id)
      assert.ok(question.correct >= 0 && question.correct < 3, lesson.id)
      assert.ok(question.explanation, lesson.id)
    }
    assert.ok(
      lesson.transfer && lesson.takeaway && lesson.objectives.length === 3,
      lesson.id
    )
    assert.ok(lesson.resources.length >= 2, lesson.id)
    for (const id of lesson.resources)
      assert.ok(sources[id]?.url.startsWith('https://'), `${lesson.id}: ${id}`)
  }
})

test('correct answers appear in varied positions rather than one predictable slot', () => {
  const positions = new Set(
    curriculum.courseLessons.flatMap((l) => l.questions.map((q) => q.correct))
  )
  assert.equal(positions.size, 3)
})

test('Chinese lesson preserves progress IDs and saved quiz answer positions', () => {
  const { whyWeb3Zh } = load(path.resolve('data/learn/lessons/foundations-zh.ts'))
  const original = curriculum.lessonById[whyWeb3Zh.id]
  assert.equal(whyWeb3Zh.id, 'why-web3')
  assert.equal(whyWeb3Zh.chapter, original.chapter)
  assert.deepEqual(
    Array.from(whyWeb3Zh.questions, ({ correct }) => correct),
    Array.from(original.questions, ({ correct }) => correct)
  )
})
