'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { courseOrder } from '@/data/learn/curriculum'
import {
  applyProgressUpdate,
  createLocalCourseProgressStore,
  emptyProgress,
  type CourseProgressStore,
  type CourseProgressUpdate,
  type QuizState,
} from '@/lib/learn/progress-store'

const localStore = createLocalCourseProgressStore(
  new Set(courseOrder.map((lesson) => lesson.id))
)

// Mount this hook anew when switching to another account's store.
export function useCourseProgress(store: CourseProgressStore = localStore) {
  const [progress, setProgress] = useState(emptyProgress)
  const [ready, setReady] = useState(false)
  const [persistent, setPersistent] = useState(true)
  const pendingWrite = useRef(Promise.resolve())

  useEffect(() => {
    let active = true
    async function load() {
      try {
        const saved = await store.load()
        if (active) setProgress(saved)
      } catch {
        if (active) setPersistent(false)
      } finally {
        if (active) setReady(true)
      }
    }
    void load()
    return () => {
      active = false
    }
  }, [store])

  const update = useCallback(
    (change: CourseProgressUpdate) => {
      setProgress((current) => applyProgressUpdate(current, change))
      pendingWrite.current = pendingWrite.current
        .then(() => store.update(change))
        .catch(() => setPersistent(false))
    },
    [store]
  )

  const setLast = useCallback((last: string) => update({ last }), [update])
  const setQuiz = (lessonId: string, quiz: QuizState) => update({ lessonId, quiz })

  return { progress, ready, persistent, setQuiz, setLast }
}

export const blankQuiz: QuizState = {
  answers: {},
  checked: false,
  completed: false,
}
