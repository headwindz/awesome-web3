'use client'
import { learnClass } from './styles'

import { useCallback, useEffect, useReducer, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { NativeSelect } from '@/components/ui/native-select'
import { sectionNames, walletSections } from '@/data/learn/course'
import { initialSimulation, simulationReducer } from '@/lib/learn/simulation'
import { Experiment } from './experiments'
import { KnowledgeCheck, type QuizState } from './knowledge-check'
import { LessonContent } from './lesson-content'

export function WalletLesson({
  quiz,
  onQuizChange: setQuiz,
}: {
  quiz: QuizState
  onQuizChange: (value: QuizState) => void
}) {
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
      section === null
        ? 'Learn Web3 · Awesome Web3'
        : `${sectionNames[section]} · Learn`
    if (section !== null) {
      heading.current?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    }
  }, [section])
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
              ← Course overview
            </button>
            <h2>Wallets, keys &amp; control</h2>
            <p className={learnClass('aside-intro')}>
              One complete topic. Eight connected sections.
            </p>
            <nav aria-label="Lesson sections">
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
                      aria-label="Opened"
                    />
                  )}
                </button>
              ))}
            </nav>
            <div className={learnClass('reading-progress')}>
              <progress
                max={8}
                value={visited.length}
                aria-label="Sections opened"
              />
              <p>{visited.length} of 8 sections opened</p>
              <p>
                {quiz.completed
                  ? 'Lesson complete'
                  : '5 understanding checks at the end'}
              </p>
            </div>
            <p className={learnClass('aside-foot')}>
              All balances, accounts, and actions are simulated. Section visits
              reset when you leave this lesson. Course completion is saved in
              this browser.
            </p>
          </aside>
          <div className={learnClass('course-main')}>
            <div className={learnClass('mobile-sections')}>
              <label
                className={learnClass('visually-hidden')}
                htmlFor="section-select"
              >
                In this lesson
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
                Course overview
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
              aria-label="Lesson navigation"
            >
              <button
                type="button"
                className={learnClass('secondary')}
                disabled={section === 0}
                onClick={() => navigate(section - 1)}
              >
                ← Previous section
              </button>
              <span>Section {section + 1} of 8</span>
              {section < 7 && (
                <button
                  type="button"
                  className={learnClass('primary')}
                  onClick={() => navigate(section + 1)}
                >
                  Next section →
                </button>
              )}
            </nav>
          </div>
        </div>
      ) : null}
    </main>
  )
}
