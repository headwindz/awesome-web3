import { chapterKeys } from './chapters'
import { lessonOrder } from './lesson-order'
import { readLesson } from './lessons/read-lesson'
import { readWalletLesson } from './lessons/read-wallet-lesson'
import type { CourseLesson } from './lesson-types'

function readCurriculum(language: 'en' | 'zh') {
  const walletDefinition = lessonOrder.find((lesson) => lesson.id === 'wallet-lesson')!
  const wallet = readWalletLesson(language, walletDefinition.correct)
  const walletEntry = { id: walletDefinition.id, chapter: walletDefinition.chapter, title: wallet.title }
  const courseLessons: CourseLesson[] = []
  const courseOrder = lessonOrder.map((definition) => {
    if (!definition.demo) return walletEntry
    const lesson = readLesson(definition, language)
    courseLessons.push(lesson)
    return lesson
  })
  const courseChapters = chapterKeys.map((key, index) => ({
    key,
    lessons: courseOrder.filter((lesson) => lesson.chapter === index),
  }))
  const lessonById = Object.fromEntries(courseLessons.map((lesson) => [lesson.id, lesson]))
  return { courseLessons, courseChapters, courseOrder, lessonById, wallet }
}

export const curriculumByLocale = {
  en: readCurriculum('en'),
  'zh-CN': readCurriculum('zh'),
}
