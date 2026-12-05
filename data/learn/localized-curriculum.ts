import type { Locale } from '@/lib/locale'
import { courseChapters, courseOrder, lessonById } from './curriculum'
import { whyWeb3Zh } from './lessons/foundations-zh'

const chineseLessons = { ...lessonById, [whyWeb3Zh.id]: whyWeb3Zh }
const chineseOrder = courseOrder.map((lesson) => chineseLessons[lesson.id] ?? lesson)
const chapterCopy = [
  ['整体概览', '理解共享账本为何存在，以及它何时有用。'],
  ['钱包、所有权与安全', '了解你控制什么，又授权了什么。'],
  ['追踪一笔交易', '从签名开始，追踪一笔付款直至结算。'],
  ['网络如何达成共识', '了解独立参与者如何就历史记录达成一致。'],
  ['智能合约与代币', '理解可编程规则与数字资产所有权。'],
  ['DeFi 运作机制', '追踪资产、激励和依赖关系。'],
  ['扩容与跨链', '理解操作离开基础层后有哪些变化。'],
  ['应用与独立判断', '学会向陌生应用提出更好的问题。'],
]
const chineseChapters = courseChapters.map((chapter, index) => ({
  ...chapter,
  title: chapterCopy[index][0],
  description: chapterCopy[index][1],
  lessons: chineseOrder.filter((lesson) => lesson.chapter === index),
}))

export const curriculumByLocale = {
  en: { courseChapters, courseOrder, lessonById },
  'zh-CN': {
    courseChapters: chineseChapters,
    courseOrder: chineseOrder,
    lessonById: chineseLessons,
  },
} satisfies Record<Locale, {
  courseChapters: typeof courseChapters
  courseOrder: typeof courseOrder
  lessonById: typeof lessonById
}>
