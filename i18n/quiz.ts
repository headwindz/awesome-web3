import type { Locale } from '@/lib/locale'

const en = {
  instructions: (required: number, opened: number, total: number) => `Read the ${required === 1 ? 'lesson' : `${required} sections`} and answer all ${total} checks correctly to complete.${required > 1 ? ` Explored: ${opened}/${required}.` : ''}`,
  answerAll: (total: number) => `Answer all ${total}, then check your reasoning.`,
  check: 'Check all answers',
  choose: 'Choose an answer, then check again.',
  completeLesson: 'Mark lesson complete',
  completeTopic: 'Mark topic complete',
  completed: 'Topic completed.',
  correct: 'Correct.',
  decisions: (total: number) => `${total} decisions to explain`,
  incorrect: 'Reconsider this.',
  review: 'Review the explanations, then retry where needed.',
  score: (score: number, total: number) => `${score} of ${total} correct`,
  undo: 'Completed · Undo completion',
}

const zh = {
  instructions: (required: number, opened: number, total: number) => `阅读${required === 1 ? '课程' : `全部 ${required} 节`}并答对全部 ${total} 题。${required > 1 ? `已阅读：${opened}/${required}。` : ''}`,
  answerAll: (total: number) => `答完 ${total} 道题后，检查答案和思路。`,
  check: '检查所有答案',
  choose: '请选择一个答案，然后重新检查。',
  completeLesson: '标记本课为已完成',
  completeTopic: '标记本主题为已完成',
  completed: '已完成。',
  correct: '答对了。',
  decisions: (total: number) => `共 ${total} 道题`,
  incorrect: '再想一想。',
  review: '查看解析，并重试答错的题目。',
  score: (score: number, total: number) => `答对 ${score} / ${total} 题`,
  undo: '已完成 · 撤销完成',
} satisfies typeof en

export const quizMessages = { en, 'zh-CN': zh } satisfies Record<Locale, typeof en>
