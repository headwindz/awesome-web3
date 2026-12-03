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

const storageKey = 'awesome-web3-learn-v1'

export function createLocalCourseProgressStore(
  lessonIds: ReadonlySet<string>,
  getStorage: () => Pick<Storage, 'getItem' | 'setItem'> = () => window.localStorage
): CourseProgressStore {
  function read(raw: string | null): CourseProgress {
    if (!raw) return emptyProgress

    let saved: Partial<CourseProgress> | null
    try {
      saved = JSON.parse(raw)
    } catch {
      return emptyProgress
    }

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

  return {
    async load() {
      return read(getStorage().getItem(storageKey))
    },
    async update(change) {
      const storage = getStorage()
      const progress = read(storage.getItem(storageKey))
      storage.setItem(storageKey, JSON.stringify(applyProgressUpdate(progress, change)))
    },
  }
}
