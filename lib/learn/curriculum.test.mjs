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
    if (['node:fs', 'node:path', 'gray-matter'].includes(specifier)) {
      return require(specifier)
    }
    assert.ok(specifier.startsWith('.'), `Unexpected curriculum import: ${specifier}`)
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
const { curriculumByLocale } = load(path.resolve('data/learn/curriculum.ts'))
const { en: curriculum, 'zh-CN': chineseCurriculum } = curriculumByLocale
const { lessonHref, parseLessonHash } = load(path.resolve('data/learn/lesson-routes.ts'))
const { sourcesForLocale } = load(path.resolve('data/learn/sources.ts'))
const sources = sourcesForLocale('en')

test('the full syllabus has eight chapters, four available lessons each, and unique routes', () => {
  assert.equal(curriculum.courseChapters.length, 8)
  assert.equal(curriculum.courseOrder.length, 32)
  assert.equal(curriculum.courseLessons.length, 31)
  assert.equal(new Set(curriculum.courseOrder.map((l) => l.id)).size, 32)
  for (const chapter of curriculum.courseChapters)
    assert.equal(chapter.lessons.length, 4)
  for (const lesson of curriculum.courseOrder)
    assert.equal(
      parseLessonHash(lessonHref(lesson.id), curriculum.lessonById),
      lesson.id
    )
  assert.equal(parseLessonHash('#lesson/does-not-exist', curriculum.lessonById), null)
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

test('the Chinese course covers every lesson and preserves saved answer positions', () => {
  const en = curriculum
  const zh = chineseCurriculum
  assert.deepEqual(
    Array.from(zh.courseOrder, ({ id }) => id),
    Array.from(en.courseOrder, ({ id }) => id)
  )
  for (const original of curriculum.courseLessons) {
    const translated = zh.lessonById[original.id]
    assert.equal(translated.chapter, original.chapter, original.id)
    assert.match(translated.title, /\p{Script=Han}/u, original.id)
    assert.doesNotMatch(JSON.stringify(translated), /[⁇�]/u, original.id)
    assert.equal(
      translated.sections.length,
      original.sections.length,
      original.id
    )
    assert.equal(translated.demo.control, original.demo.control, original.id)
    assert.equal(
      translated.demo.stages.length,
      original.demo.stages.length,
      original.id
    )
    assert.deepEqual(
      Array.from(translated.questions, ({ correct, answers }) => [
        correct,
        answers.length,
      ]),
      Array.from(original.questions, ({ correct, answers }) => [
        correct,
        answers.length,
      ]),
      original.id
    )
    assert.deepEqual(
      Array.from(translated.resources),
      Array.from(original.resources),
      original.id
    )
  }
})

test('the Chinese wallet lesson keeps section hashes, experiment positions, and quiz answers compatible', () => {
  const en = curriculum.wallet
  const zh = chineseCurriculum.wallet
  assert.equal(zh.sectionNames.length, en.sectionNames.length)
  assert.doesNotMatch(JSON.stringify(zh), /[⁇�]/u)
  const experimentPositions = (course) =>
    Array.from(course.walletSections, (section) => [
      section.id,
      section.blocks.findIndex((block) => block.type === 'experiment'),
    ])
  assert.deepEqual(experimentPositions(zh), experimentPositions(en))
  assert.deepEqual(
    zh.questions.map(({ correct, answers }) => [correct, answers.length]),
    en.questions.map(({ correct, answers }) => [correct, answers.length])
  )
})
