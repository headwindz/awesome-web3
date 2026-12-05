'use client'
import { useLearnLocale, useWalletCourse } from './learn-locale'
import { learnClass } from './styles'

import { useCallback, useEffect, useReducer, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { NativeSelect } from '@/components/ui/native-select'
import { initialSimulation, simulationReducer } from '@/lib/learn/simulation'
import { Experiment } from './experiments'
import { KnowledgeCheck, type QuizState } from './knowledge-check'
import { learnMessages } from '@/i18n/learn'
import { LessonContent } from './lesson-content'

export function WalletLesson({
  quiz,
  onQuizChange: setQuiz,
}: {
  quiz: QuizState
  onQuizChange: (value: QuizState) => void
}) {
  const { t, locale } = useLearnLocale()
  const { sectionNames, walletSections, questions } = useWalletCourse()
  const copy = learnMessages[locale]
  const [section, setSection] = useState<number | null>(null),
    [visited, setVisited] = useState<number[]>([])
  const [simulation, dispatch] = useReducer(
    simulationReducer,
    initialSimulation
  )
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    const sync = () => {
      const match = window.location.hash.match(/^#wallet-lesson(?:\/(\d+))?$/)
      const next = match
        ? Math.max(0, Math.min(7, Number(match[1] || 1) - 1))
        : null
      setSection(next)
      if (next !== null)
        setVisited((value) => (value.includes(next) ? value : [...value, next]))
    }
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  useEffect(() => {
    document.title =
      section === null ? copy.title : `${sectionNames[section]} · ${copy.name}`
    if (section !== null) {
      heading.current?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    }
  }, [section, sectionNames, copy])
  const navigate = useCallback((next: number | null) => {
    window.location.hash =
      next === null
        ? 'overview'
        : `wallet-lesson/${Math.max(0, Math.min(7, next)) + 1}`
  }, [])
  const current = section === null ? null : walletSections[section]
  return (
    <main className={learnClass('learn-experience')}>
      {current && section !== null ? (
        <div className={learnClass('course-shell')} data-section={section}>
          <aside className={learnClass('course-aside')}>
            <button
              type="button"
              className={learnClass('back-course')}
              onClick={() => navigate(null)}
            >
              {copy.overview}
            </button>
            <h2>{t('wallet.walletsKeysControl')}</h2>
            <p className={learnClass('aside-intro')}>
              {t('wallet.oneCompleteTopicEightConnected')}
            </p>
            <nav aria-label={t('wallet.lessonSections')}>
              {sectionNames.map((name, i) => (
                <button
                  type="button"
                  className={learnClass('section-link')}
                  key={name}
                  aria-current={i === section ? 'step' : undefined}
                  onClick={() => navigate(i)}
                >
                  <span className={learnClass('section-num')}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{name}</span>
                  {visited.includes(i) && (
                    <Check
                      className={learnClass('section-seen')}
                      size={14}
                      aria-label={t('wallet.opened')}
                    />
                  )}
                </button>
              ))}
            </nav>
            <div className={learnClass('reading-progress')}>
              <progress
                max={8}
                value={visited.length}
                aria-label={t('wallet.sectionsOpened')}
              />
              <p>{t('wallet.sectionsOpenedCount', visited.length)}</p>
              <p>
                {quiz.completed
                  ? t('wallet.lessonComplete')
                  : t('wallet.quizLength')}
              </p>
            </div>
            <p className={learnClass('aside-foot')}>
              {t(
                'wallet.allBalancesAccountsActionsSimulated'
              )}
            </p>
          </aside>
          <div className={learnClass('course-main')}>
            <div className={learnClass('mobile-sections')}>
              <label
                className={learnClass('visually-hidden')}
                htmlFor="section-select"
              >
                {t('wallet.inLesson')}
              </label>
              <NativeSelect
                id="section-select"
                value={section}
                onChange={(e) => navigate(Number(e.target.value))}
              >
                {sectionNames.map((name, i) => (
                  <option value={i} key={name}>
                    {i + 1}. {name}
                  </option>
                ))}
              </NativeSelect>
              <button
                className={learnClass('overview-mobile')}
                type="button"
                onClick={() => navigate(null)}
              >
                {t('wallet.courseOverview')}
              </button>
            </div>
            <article>
              <header className={learnClass('section-heading')}>
                <h1 ref={heading} tabIndex={-1}>
                  {current.title}
                </h1>
                <p>{current.lead}</p>
              </header>
              <LessonContent
                blocks={current.blocks}
                experiment={
                  section === 7 ? (
                    <KnowledgeCheck
                      locale={locale}
                      questions={questions}
                      value={quiz}
                      onChange={setQuiz}
                      opened={visited.length}
                    />
                  ) : (
                    <Experiment
                      section={section}
                      state={simulation}
                      dispatch={dispatch}
                    />
                  )
                }
              />
            </article>
            <nav
              className={learnClass('course-pagination')}
              aria-label={t('wallet.lessonNavigation')}
            >
              <button
                type="button"
                className={learnClass('secondary')}
                disabled={section === 0}
                onClick={() => navigate(section - 1)}
              >
                {t('wallet.previousSection')}
              </button>
              <span>{t('wallet.sectionPosition', section + 1)}</span>
              {section < 7 && (
                <button
                  type="button"
                  className={learnClass('primary')}
                  onClick={() => navigate(section + 1)}
                >
                  {t('wallet.nextSection')}
                </button>
              )}
            </nav>
          </div>
        </div>
      ) : null}
    </main>
  )
}
