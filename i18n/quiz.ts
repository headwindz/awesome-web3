import type { Locale } from '@/lib/locale'

const en = {
  answerAll: (total: number) => `Answer all ${total}, then check your reasoning.`,
  check: 'Check all answers',
  choose: 'Choose an answer, then check again.',
  correct: 'Correct.',
  decisions: (total: number) => `${total} decisions to explain`,
  incorrect: 'Reconsider this.',
  review: 'Review the explanations, then retry where needed.',
  score: (score: number, total: number) => `${score} of ${total} correct`,
}

const zh = {
  answerAll: (total: number) => `答完 ${total} 道题后，检查答案和思路。`,
  check: '检查所有答案',
  choose: '请选择一个答案，然后重新检查。',
  correct: '答对了。',
  decisions: (total: number) => `共 ${total} 道题`,
  incorrect: '再想一想。',
  review: '查看解析，并重试答错的题目。',
  score: (score: number, total: number) => `答对 ${score} / ${total} 题`,
} satisfies typeof en

export const quizMessages = { en, 'zh-CN': zh } satisfies Record<Locale, typeof en>
