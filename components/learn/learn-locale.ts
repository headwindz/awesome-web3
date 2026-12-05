'use client'

import { createContext, useContext } from 'react'
import { learnText } from '@/i18n/learn-text'
import type { WalletCourse } from '@/data/learn/course'
import type { Locale } from '@/lib/locale'

export const LearnLocaleContext = createContext<Locale>('en')

export function useLearnLocale() {
  const locale = useContext(LearnLocaleContext)
  return { locale, t: learnText(locale) }
}

export const WalletCourseContext = createContext<WalletCourse | null>(null)

export function useWalletCourse() {
  const course = useContext(WalletCourseContext)
  if (!course) throw new Error('Missing wallet lesson data')
  return course
}
