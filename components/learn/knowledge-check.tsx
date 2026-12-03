'use client'
import { learnClass } from './styles'

import { questions as walletQuestions } from '@/data/learn/course'
import type { QuizState } from '@/lib/learn/progress-store'
export type { QuizState } from '@/lib/learn/progress-store'
export function KnowledgeCheck({
  value,
  onChange,
  opened,
  questions = walletQuestions,
  requiredOpened = 8,
}: {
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
                  ? 'Choose an answer, then check again.'
                  : `${value.answers[i] === q.correct ? 'Correct.' : 'Reconsider this.'} ${q.explanation}`}
              </p>
            )}
          </section>
        ))}
        <div className={learnClass('quiz-results')} aria-live="polite">
          <div>
            <h3>
              {value.checked
                ? `${score} of ${questions.length} correct`
                : `${questions.length} decisions to explain`}
            </h3>
            <p>
              {value.checked
                ? 'Review the explanations, then retry where needed.'
                : `Answer all ${questions.length}, then check your reasoning.`}
            </p>
          </div>
          <button className={learnClass('primary')} type="submit">
            Check all answers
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
            ? 'Completed · Undo completion'
            : requiredOpened === 1
              ? 'Mark lesson complete'
              : 'Mark topic complete'}
        </button>
        <p>
          {value.completed
            ? 'Topic completed.'
            : `Read the ${requiredOpened === 1 ? 'lesson' : `${requiredOpened} sections`} and answer all ${questions.length} checks correctly to complete.${requiredOpened > 1 ? ` Explored: ${opened}/${requiredOpened}.` : ''}`}
        </p>
      </div>
    </>
  )
}
