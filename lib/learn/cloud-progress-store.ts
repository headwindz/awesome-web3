import type { SupabaseClient } from '@supabase/supabase-js'
import {
  emptyProgress,
  readCourseProgress,
  type CourseProgress,
  type CourseProgressStore,
} from './progress-store'

export function createCloudCourseProgressStore(
  client: SupabaseClient,
  accountId: string,
  lessonIds: ReadonlySet<string>
): CourseProgressStore {
  async function save(progress: CourseProgress) {
    const { error } = await client.rpc('save_learn_progress', {
      account_id: accountId,
      quiz_patch: progress.quizzes,
      bookmark: progress.last,
      importing: false,
    })
    if (error) throw error
  }

  return {
    async load() {
      const { data, error } = await client.from('learn_progress')
        .select('quizzes, last_lesson')
        .eq('user_id', accountId)
        .maybeSingle()
      if (error) throw error
      return data
        ? readCourseProgress({ quizzes: data.quizzes, last: data.last_lesson }, lessonIds)
        : emptyProgress
    },
    update(change) {
      return save('last' in change
        ? { quizzes: {}, last: change.last }
        : { quizzes: { [change.lessonId]: change.quiz }, last: null })
    },
  }
}
