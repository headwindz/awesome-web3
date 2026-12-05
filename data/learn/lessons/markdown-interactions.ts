import type { LessonDefinition } from '../lesson-order'
import type { Demonstration, Question } from '../lesson-types'

function headingGroups(block: string) {
  const [preamble, ...groups] = block.trim().split(/^###[ \t]+/m)
  if (preamble || !groups.length) throw new Error('Expected level-three headings')
  return groups.map((group) => group.trim().split(/\n[ \t]*\n/))
}

function list(block: string | undefined) {
  if (!block) throw new Error('Expected a list')
  return block.split('\n').map((line) => {
    const item = line.match(/^- (.+)$/)?.[1]
    if (!item) throw new Error('Expected a bullet starting with "- "')
    return item
  })
}

function slots(block: string | undefined): Demonstration['labels'] {
  const [first, second, third, fourth, ...extra] = list(block)
  if (!fourth || extra.length) throw new Error('Expected four diagram values')
  return [first, second, third, fourth]
}

function readDemo(block: string, config: LessonDefinition['demo']): Demonstration {
  const [[title, note, labels, ...extra], ...steps] = headingGroups(block)
  if (!note || extra.length || !steps.length) {
    throw new Error('Expected a demo title, note, labels, and at least one step')
  }
  const stages = steps.map(([heading, body, status, values, ...extra]) => {
    const [label, title, ...extraTitle] = heading.split(' | ')
    if (!label || !title || extraTitle.length || !body || !status || extra.length) {
      throw new Error('Expected a step label, title, explanation, status, and diagram values')
    }
    return { label, title, body, status, values: slots(values) }
  })
  return { ...config, title, note, labels: slots(labels), stages }
}

function readQuiz(block: string, correctAnswers: readonly number[]): Question[] {
  const questions = headingGroups(block)
  if (questions.length !== correctAnswers.length) {
    throw new Error('Quiz question count differs from the shared answer key')
  }
  return questions.map(([question, choices, explanation, ...extra], index) => {
    const answers = list(choices)
    const correct = correctAnswers[index]
    if (!explanation || extra.length || answers.length < 2 || !answers[correct]) {
      throw new Error(`Invalid choices or explanation for quiz question ${index + 1}`)
    }
    return { question, answers, correct, explanation }
  })
}

export function takeBlock(content: string, name: 'learn-demo' | 'learn-quiz' | 'wallet-experiments') {
  const body = content.replace(/\r\n/g, '\n')
  const fences = /^```([a-z-]+)[ \t]*\n([\s\S]*?)^```[ \t]*$/gm
  const blocks = Array.from(body.matchAll(fences)).filter((block) => block[1] === name)
  if (blocks.length !== 1) throw new Error(`Expected one ${name} block`)
  const [full, , text] = blocks[0]
  return { prose: body.replace(full, ''), text }
}

export function takeQuiz(content: string, correct: readonly number[]) {
  const { prose, text } = takeBlock(content, 'learn-quiz')
  return { prose, questions: readQuiz(text, correct) }
}

export function readInteractions(content: string, file: string, definition: LessonDefinition) {
  try {
    const demo = takeBlock(content, 'learn-demo')
    return {
      ...takeQuiz(demo.prose, definition.correct),
      demo: readDemo(demo.text, definition.demo),
    }
  } catch (error) {
    throw new Error(`Invalid Learn interaction in ${file}: ${String(error)}`)
  }
}
