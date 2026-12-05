'use client'

import { quizMessages } from '@/i18n/quiz'
import type { Locale } from '@/lib/locale'
import { learnClass } from './styles'

import { questions as walletQuestions } from '@/data/learn/course'
import type { QuizState } from '@/lib/learn/progress-store'
export type { QuizState } from '@/lib/learn/progress-store'
export function KnowledgeCheck({
  locale = 'en',
  value,
  onChange,
  opened,
  questions = walletQuestions,
  requiredOpened = 8,
}: {
  locale?: Locale
  value: QuizState
  onChange: (value: QuizState) => void
  opened: number
  questions?: {
    question: string
    answers: string[]
    correct: number
    explanation: string
  }[]
  requiredOpened?: number
}) {
  const copy = quizMessages[locale]
  const score = questions.reduce(
    (n, q, i) => n + (value.answers[i] === q.correct ? 1 : 0),
    0
  )
  return (
    <>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          onChange({ ...value, checked: true })
        }}
      >
        {questions.map((q, i) => (
          <section className={learnClass('quiz-item')} key={i}>
            <fieldset>
              <legend>
                {i + 1}. {q.question}
              </legend>
              {q.answers.map((answer, j) => (
                <label className={learnClass('answer')} key={j}>
                  <input
                    type="radio"
                    name={`q${i}`}
                    value={j}
                    checked={value.answers[i] === j}
                    onChange={() =>
                      onChange({
                        answers: { ...value.answers, [i]: j },
                        checked: false,
                        completed: false,
                      })
                    }
                  />
                  {answer}
                </label>
              ))}
            </fieldset>
            {value.checked && (
              <p
                className={learnClass(
                  `quiz-feedback ${value.answers[i] === q.correct ? 'correct' : 'incorrect'}`
                )}
              >
                {value.answers[i] === undefined
                  ? copy.choose
                  : `${value.answers[i] === q.correct ? copy.correct : copy.incorrect} ${q.explanation}`}
              </p>
            )}
          </section>
        ))}
        <div className={learnClass('quiz-results')} aria-live="polite">
          <div>
            <h3>
              {value.checked
                ? copy.score(score, questions.length)
                : copy.decisions(questions.length)}
            </h3>
            <p>
              {value.checked
                ? copy.review
                : copy.answerAll(questions.length)}
            </p>
          </div>
          <button className={learnClass('primary')} type="submit">
            {copy.check}
          </button>
        </div>
      </form>
      <div className={learnClass('completion-box')}>
        <button
          className={learnClass('primary')}
          type="button"
          disabled={
            !value.completed &&
            (!value.checked ||
              score !== questions.length ||
              opened < requiredOpened)
          }
          onClick={() => onChange({ ...value, completed: !value.completed })}
        >
          {value.completed
            ? copy.undo
            : requiredOpened === 1
              ? copy.completeLesson
              : copy.completeTopic}
        </button>
        <p>
          {value.completed
            ? copy.completed
            : copy.instructions(requiredOpened, opened, questions.length)}
        </p>
      </div>
    </>
  )
}
