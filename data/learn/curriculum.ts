import { foundations } from './lessons/foundations'
import { walletDepth } from './lessons/wallet-depth'
import { transactions } from './lessons/transactions'
import { agreement } from './lessons/consensus'
import { contracts } from './lessons/contracts'
import { defi } from './lessons/defi'
import { scaling } from './lessons/scaling'
import { judgment } from './lessons/judgment'
import chapters from './chapters.json'
export const courseLessons = [
  ...foundations,
  ...walletDepth,
  ...transactions,
  ...agreement,
  ...contracts,
  ...defi,
  ...scaling,
  ...judgment,
]
export const walletEntry = {
  id: 'wallet-lesson',
  chapter: 1,
  title: 'What does a wallet actually hold?',
}
export const courseOrder = [
  ...foundations,
  walletEntry,
  ...walletDepth,
  ...transactions,
  ...agreement,
  ...contracts,
  ...defi,
  ...scaling,
  ...judgment,
]
export const courseChapters = chapters.map((chapter, index) => ({
  ...chapter,
  lessons: courseOrder.filter((lesson) => lesson.chapter === index),
}))
export const lessonById = Object.fromEntries(
  courseLessons.map((lesson) => [lesson.id, lesson])
)
export function lessonHref(id: string) {
  return id === 'wallet-lesson' ? '#wallet-lesson/1' : `#lesson/${id}`
}
export function parseLessonHash(hash: string) {
  if (/^#wallet-lesson(?:\/[1-8])?$/.test(hash)) return 'wallet-lesson'
  const id = hash.match(/^#lesson\/([a-z0-9-]+)$/)?.[1]
  return id && lessonById[id] ? id : null
}
