'use client'
import { useCallback, useEffect, useState } from 'react'
import { courseOrder } from '@/data/learn/curriculum'
import type { QuizState } from './knowledge-check'
export interface CourseProgress {
  quizzes: Record<string, QuizState>
  last: string | null
}
const empty: CourseProgress = { quizzes: {}, last: null }
const key = 'awesome-web3-learn-v1'
const ids = new Set(courseOrder.map((lesson) => lesson.id))
export function useCourseProgress() {
  const [progress, setProgress] = useState<CourseProgress>(empty),
    [ready, setReady] = useState(false),
    [persistent, setPersistent] = useState(true)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key)
      if (raw) {
        const saved = JSON.parse(raw)
        const quizzes: Record<string, QuizState> = {}
        if (saved.quizzes && typeof saved.quizzes === 'object')
          for (const [id, value] of Object.entries(saved.quizzes)) {
            const q = value as QuizState
            if (
              ids.has(id) &&
              q &&
              typeof q === 'object' &&
              q.answers &&
              typeof q.answers === 'object'
            )
              quizzes[id] = {
                answers: Object.fromEntries(
                  Object.entries(q.answers).filter(
                    ([n, a]) =>
                      /^\d+$/.test(n) &&
                      Number.isInteger(a) &&
                      Number(a) >= 0 &&
                      Number(a) < 3
                  )
                ),
                checked: q.checked === true,
                completed: q.completed === true,
              }
          }
        setProgress({ quizzes, last: ids.has(saved.last) ? saved.last : null })
      }
    } catch {
      setPersistent(false)
    }
    setReady(true)
  }, [])
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem(key, JSON.stringify(progress))
      } catch {
        setPersistent(false)
      }
  }, [progress, ready])
  const setQuiz = useCallback(
    (id: string, value: QuizState) =>
      setProgress((p) => ({ ...p, quizzes: { ...p.quizzes, [id]: value } })),
    []
  )
  const setLast = useCallback(
    (last: string) =>
      setProgress((p) => (p.last === last ? p : { ...p, last })),
    []
  )
  return { progress, ready, persistent, setQuiz, setLast }
}
export const blankQuiz: QuizState = {
  answers: {},
  checked: false,
  completed: false,
}
