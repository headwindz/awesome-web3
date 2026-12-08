'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import {
  applyProgressUpdate,
  emptyProgress,
  type CourseProgressStore,
  type CourseProgressUpdate,
  type QuizState,
} from '@/lib/learn/progress-store'

// Mount this hook anew when switching to another account's store.
export function useCourseProgress(store?: CourseProgressStore) {
  const [progress, setProgress] = useState(emptyProgress)
  const [ready, setReady] = useState(!store)
  const [persistent, setPersistent] = useState(true)
  const pendingWrite = useRef(Promise.resolve())

  useEffect(() => {
    if (!store) return
    let active = true
    async function load(store: CourseProgressStore) {
      try {
        const saved = await store.load()
        if (active) setProgress(saved)
      } catch {
        if (active) setPersistent(false)
      } finally {
        if (active) setReady(true)
      }
    }
    void load(store)
    return () => {
      active = false
    }
  }, [store])

  const update = useCallback(
    (change: CourseProgressUpdate) => {
      setProgress((current) => applyProgressUpdate(current, change))
      if (!store) return
      pendingWrite.current = pendingWrite.current
        .then(() => store.update(change))
        .catch(() => setPersistent(false))
    },
    [store]
  )

  const setLast = useCallback((last: string) => update({ last }), [update])
  const setQuiz = (lessonId: string, quiz: QuizState) => update({ lessonId, quiz })

  const flush = useCallback(() => pendingWrite.current, [])

  return { progress, ready, persistent, setQuiz, setLast, flush }
}

export const blankQuiz: QuizState = {
  answers: {},
  checked: false,
  completed: false,
}
