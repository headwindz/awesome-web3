export interface QuizState {
  answers: Record<number, number>
  checked: boolean
  completed: boolean
}

export interface CourseProgress {
  quizzes: Record<string, QuizState>
  last: string | null
}

export type CourseProgressUpdate =
  | { lessonId: string; quiz: QuizState }
  | { last: string }

export interface CourseProgressStore {
  load(): Promise<CourseProgress>
  // Persist just the changed field so edits to other lessons can be preserved.
  update(change: CourseProgressUpdate): Promise<void>
}

export const emptyProgress: CourseProgress = { quizzes: {}, last: null }

export function applyProgressUpdate(
  progress: CourseProgress,
  change: CourseProgressUpdate
): CourseProgress {
  if ('last' in change) return { ...progress, last: change.last }
  return {
    ...progress,
    quizzes: { ...progress.quizzes, [change.lessonId]: change.quiz },
  }
}

export function readCourseProgress(
  saved: Partial<CourseProgress> | null,
  lessonIds: ReadonlySet<string>
): CourseProgress {
  const quizzes: Record<string, QuizState> = {}
  if (saved?.quizzes && typeof saved.quizzes === 'object') {
    for (const [id, quiz] of Object.entries(saved.quizzes)) {
      if (!lessonIds.has(id) || !quiz?.answers || typeof quiz.answers !== 'object')
        continue

      quizzes[id] = {
        answers: Object.fromEntries(
          Object.entries(quiz.answers).filter(
            ([index, answer]) =>
              /^\d+$/.test(index) &&
              Number.isInteger(answer) &&
              answer >= 0 &&
              answer < 3
          )
        ),
        checked: quiz.checked === true,
        completed: quiz.completed === true,
      }
    }
  }
  const last = saved?.last
  return { quizzes, last: typeof last === 'string' && lessonIds.has(last) ? last : null }
}
