'use client'

import { learnText } from '@/i18n/learn-text'
import { LearnLocaleContext, WalletCourseContext } from './learn-locale'

import { learnAccountMessages } from '@/i18n/learn-account'
import { learnMessages } from '@/i18n/learn'

import type { Locale } from '@/lib/locale'
import { Hero } from '@/components/hero'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, ArrowRight, BookOpen, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { lessonHref, parseLessonHash } from '@/data/learn/lesson-routes'
import type { curriculumByLocale } from '@/data/learn/curriculum'
import { sourcesForLocale } from '@/data/learn/sources'
import type { CourseLesson } from '@/data/learn/lesson-types'
import { NativeSelect } from '@/components/ui/native-select'
import { KnowledgeCheck, type QuizState } from './knowledge-check'
import { CourseDemonstration } from './course-demonstration'
import { WalletLesson } from './wallet-lesson'
import { useCourseProgress, blankQuiz } from './use-course-progress'
import { useSiteAccount } from '@/components/site-account'
import { getSiteAuthClient } from '@/lib/auth/client'
import { createCloudCourseProgressStore } from '@/lib/learn/cloud-progress-store'
const button =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring disabled:opacity-50'
type LearnExperienceProps = {
  locale: Locale
  curriculum: (typeof curriculumByLocale)[Locale]
}

export function LearnExperience({ locale, curriculum }: LearnExperienceProps) {
  const { user } = useSiteAccount()
  return (
    <LearnLocaleContext.Provider value={locale}>
      <CourseContent
        key={user?.id ?? 'guest'}
        locale={locale}
        curriculum={curriculum}
      />
    </LearnLocaleContext.Provider>
  )
}

function CourseContent({ locale, curriculum }: LearnExperienceProps) {
  const copy = learnMessages[locale]
  const t = learnText(locale)
  const sources = sourcesForLocale(locale)
  const { courseChapters, courseOrder, lessonById, wallet } = curriculum
  const [collapsed, setCollapsed] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)
  const account = useSiteAccount()
  const accountId = account.user?.id
  const lessonIds = useMemo(() => new Set(courseOrder.map(({ id }) => id)), [courseOrder])
  const cloudStore = useMemo(() => {
    const client = accountId && getSiteAuthClient()
    return client ? createCloudCourseProgressStore(client, accountId, lessonIds) : undefined
  }, [accountId, lessonIds])
  const { progress, ready: loaded, persistent, setQuiz, advance, flush } = useCourseProgress(cloudStore)
  const { registerPendingSave } = account
  useEffect(() => {
    if (cloudStore) return registerPendingSave(flush)
  }, [cloudStore, flush, registerPendingSave])
  const ready = account.ready && loaded
  const sync = learnAccountMessages[locale]
  const saveStatus = account.user ? (persistent ? sync.synced : sync.syncFailed) : sync.guest
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    const sync = () => setSelected(parseLessonHash(location.hash, lessonById))
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [lessonById])
  useEffect(() => {
    if (ready && selected !== 'wallet-lesson') {
      document.title = selected
        ? `${lessonById[selected].title} · ${copy.name}`
        : copy.title
      window.scrollTo(0, 0)
      heading.current?.focus({ preventScroll: true })
    }
  }, [copy, lessonById, ready, selected])
  const complete = courseOrder.filter(
    (lesson) => progress.quizzes[lesson.id]?.completed
  ).length
  const index = courseOrder.findIndex((lesson) => lesson.id === selected)
  if (selected && !ready)
    return (
      <main className="p-8 text-sm text-muted-foreground" aria-busy="true">
        {copy.loading}
      </main>
    )
  if (selected === 'wallet-lesson')
    return (
      <>
        <WalletCourseContext.Provider value={wallet}>
          <WalletLesson
            quiz={progress.quizzes['wallet-lesson'] ?? blankQuiz}
            onQuizChange={(value) => setQuiz('wallet-lesson', value)}
          />
        </WalletCourseContext.Provider>
        <div className="mx-auto max-w-5xl px-5 py-8">
          <a href={lessonHref('accounts-recovery')} className={button}
            onClick={() => advance('wallet-lesson', 'accounts-recovery')}>
            {copy.continueWallet} <ArrowRight size={16} />
          </a>
        </div>
      </>
    )
  const lesson = selected ? lessonById[selected] : null
  return (
    <main className="learn-experience min-h-[calc(100dvh-56px)] bg-background text-foreground selection:bg-primary/15 selection:text-primary">
      {lesson ? (
        <div className={`mx-auto grid max-w-7xl gap-8 px-4 py-7 pb-28 min-[1000px]:px-8 ${
          collapsed
            ? 'min-[1000px]:grid-cols-[36px_minmax(0,1fr)]'
            : 'min-[1000px]:grid-cols-[230px_minmax(0,1fr)] min-[1000px]:gap-12'
        }`}>
          <aside className="hidden self-start min-[1000px]:sticky min-[1000px]:top-24 min-[1000px]:block">
            <button
              type="button"
              className="absolute top-0 right-0 grid size-9 place-items-center rounded-lg border border-border bg-card text-muted-foreground hover:bg-muted hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
              aria-expanded={!collapsed}
              aria-controls="lesson-sidebar"
              aria-label={t(collapsed ? 'course.expandSidebar' : 'course.collapseSidebar')}
              onClick={() => setCollapsed(!collapsed)}
            >
              {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
            </button>
            <div id="lesson-sidebar" hidden={collapsed} className="pt-1.5">
              <a
                href="#overview"
                className="text-sm text-muted-foreground hover:text-primary"
              >
                {copy.overview}
              </a>
              <h2 className="mt-8 text-xl font-semibold tracking-tight">
                {copy.chapters[courseChapters[lesson.chapter].key].title}
              </h2>
              <nav aria-label={t('course.chapterLessons')} className="mt-5 grid gap-1">
                {courseChapters[lesson.chapter].lessons.map((item) => (
                  <a
                    key={item.id}
                    href={lessonHref(item.id)}
                    aria-current={item.id === selected ? 'page' : undefined}
                    className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm leading-6 text-muted-foreground hover:bg-muted aria-[current=page]:bg-primary/10 aria-[current=page]:font-medium aria-[current=page]:text-primary"
                  >
                    <span className="min-w-0 flex-1">{item.title}</span>
                    {progress.quizzes[item.id]?.completed && (
                      <Check size={16} aria-label={t('course.completed')} />
                    )}
                  </a>
                ))}
              </nav>
              <p className="mt-7 border-t border-border pt-5 text-xs leading-6 text-muted-foreground">
                {copy.completedLessons(complete)}
                <br />
                {saveStatus}
              </p>
            </div>
          </aside>
          <div className="min-w-0">
            <div className="mb-7 grid gap-2 min-[1000px]:hidden">
              <label className="sr-only" htmlFor="course-lesson">
                {copy.chooseLesson}
              </label>
              <NativeSelect
                id="course-lesson"
                value={selected!}
                onChange={(e) => {
                  location.hash = lessonHref(e.target.value)
                }}
              >
                {courseChapters.map((chapter) => (
                  <optgroup key={chapter.key} label={copy.chapters[chapter.key].title}>
                    {chapter.lessons.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.title}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </NativeSelect>
              <a href="#overview" className="text-xs text-primary">
                {copy.overview}
              </a>
            </div>
            <header className="mb-8 max-w-3xl">
              <h1
                ref={heading}
                tabIndex={-1}
                className="text-3xl font-semibold leading-tight tracking-tight outline-none sm:text-4xl"
              >
                {lesson.title}
              </h1>
              <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
                {lesson.lead}
              </p>
              <ul className="mt-5 grid gap-2 text-sm text-muted-foreground">
                {lesson.objectives.map((objective) => (
                  <li className="flex gap-2" key={objective}>
                    <Check size={15} className="mt-1 shrink-0 text-primary" />
                    {objective}
                  </li>
                ))}
              </ul>
            </header>
            <LessonBody
              locale={locale}
              key={lesson.id}
              lesson={lesson}
              quiz={progress.quizzes[lesson.id] ?? blankQuiz}
              setQuiz={(value) => setQuiz(lesson.id, value)}
            />
            <nav
              aria-label={t('course.courseLessonNavigation')}
              className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6"
            >
              {index > 0 ? (
                <a
                  href={lessonHref(courseOrder[index - 1].id)}
                  className="max-w-[45%] text-sm text-muted-foreground hover:text-primary"
                >
                  ← {courseOrder[index - 1].title}
                </a>
              ) : (
                <a href="#overview" className="text-sm text-primary">
                  {t('course.overview')}
                </a>
              )}
              {index < courseOrder.length - 1 ? (
                <a
                  href={lessonHref(courseOrder[index + 1].id)}
                  onClick={() => advance(lesson.id, courseOrder[index + 1].id)}
                  className={`${button} max-w-full`}
                >
                  {t('course.nextLesson')}
                  <ArrowRight size={16} />
                </a>
              ) : (
                <a href="#overview" className={button} onClick={() => advance(lesson.id, lesson.id)}>
                  {t('course.reviewYourLearningPath')}
                  <ArrowRight size={16} />
                </a>
              )}
            </nav>
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-[1440px] px-5 pb-10 sm:pb-14 lg:px-10">
          <Hero
            kind="learn"
            headingRef={heading}
            title={<>{copy.heroFirst}<br /><span className="text-primary">{copy.heroSecond}</span></>}
            description={copy.intro}
          >
            <a
              href={lessonHref(progress.last ?? courseOrder[0].id)}
              className={`${button} mt-7`}
            >
              {progress.last ? copy.continue : copy.start}
              <ArrowRight size={16} />
            </a>
            <p className="mt-5 text-sm text-muted-foreground">
              {copy.length}
            </p>
          </Hero>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border py-4">
            <div>
              <h2 className="text-xl font-semibold">{copy.path}</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {copy.pathIntro}
              </p>
            </div>
            <div className="min-w-40">
              <label
                htmlFor="course-progress"
                className="text-sm text-muted-foreground"
              >
                {copy.progress(ready ? complete : 0)}
              </label>
              <progress
                id="course-progress"
                className="mt-2 block h-1.5 w-full overflow-hidden rounded-full accent-primary [&::-webkit-progress-bar]:bg-muted [&::-webkit-progress-value]:bg-primary"
                max={32}
                value={ready ? complete : 0}
              />
            </div>
          </div>
          <div className="grid gap-12 min-[900px]:grid-cols-[minmax(0,1fr)_250px]">
            <section aria-label={t('course.courseSyllabus')} className="min-w-0">
              {courseChapters.map((chapter, i) => (
                <details
                  key={chapter.key}
                  className="group border-b border-border py-6"
                  open={
                    i === 0 ||
                    chapter.lessons.some((l) => l.id === progress.last)
                      ? true
                      : undefined
                  }
                >
                  <summary className="flex cursor-pointer list-none items-start gap-4 rounded-md focus-visible:outline-2 focus-visible:outline-ring">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border font-mono text-xs tabular-nums text-primary">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold tracking-tight">
                        {copy.chapters[chapter.key].title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">
                        {copy.chapters[chapter.key].description}
                      </p>
                    </div>
                    <span className="pt-1 text-xs text-muted-foreground">
                      {
                        chapter.lessons.filter(
                          (l) => progress.quizzes[l.id]?.completed
                        ).length
                      }
                      /4
                    </span>
                  </summary>
                  <ul className="mt-4 pl-13">
                    {chapter.lessons.map((item) => (
                      <li key={item.id} className="border-t border-border/60">
                        <a
                          href={lessonHref(item.id)}
                          className="flex min-h-14 items-center justify-between gap-4 py-3 text-sm hover:text-primary focus-visible:outline-2 focus-visible:outline-ring"
                        >
                          <span>{item.title}</span>
                          {progress.quizzes[item.id]?.completed ? (
                            <Check
                              size={16}
                              className="shrink-0 text-feedback-success"
                              aria-label={t('course.completed')}
                            />
                          ) : (
                            <ArrowRight
                              size={15}
                              className="shrink-0 text-muted-foreground"
                            />
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </section>
            <aside className="space-y-8 text-sm leading-7 text-muted-foreground min-[900px]:pt-6">
              <div>
                <BookOpen size={24} className="mb-4 text-primary" />
                <h3 className="text-base font-semibold text-foreground">
                  {t('course.learnExplaining')}
                </h3>
                <p className="mt-2">
                  {t(
                    'course.readMechanismStepThroughExample'
                  )}
                </p>
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  {t('course.oneConnectedCourse')}
                </h3>
                <p className="mt-2">
                  {t(
                    'course.startSharedRecordsThenLearn'
                  )}
                </p>
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  {t('course.goDeeperWhenYouChoose')}
                </h3>
                <p className="mt-2">
                  {t(
                    'course.originalExplanationsPairedPrimaryReferences'
                  )}
                </p>
                <a
                  href={sources.mit.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 block text-primary underline underline-offset-4"
                >
                  {t('course.mitBlockchainMoney')}
                </a>
                <p className="mt-1 text-xs leading-6">
                  {t(
                    'course.historical2018LectureCourseUseful'
                  )}
                </p>
              </div>
              <p className="border-t border-border pt-5 text-xs leading-6">
                {saveStatus}{' '}
                {t(
                  'course.allSimulationsFictionalNoWallet'
                )}
              </p>
            </aside>
          </div>
        </div>
      )}
    </main>
  )
}
function LessonBody({
  locale,
  lesson,
  quiz,
  setQuiz,
}: {
  locale: Locale
  lesson: CourseLesson
  quiz: QuizState
  setQuiz: (value: QuizState) => void
}) {
  const copy = learnMessages[locale]
  const t = learnText(locale)
  const sources = sourcesForLocale(locale)
  return (
    <article>
      {lesson.sections.map((section, i) => (
        <div key={section.title}>
          <section className="mb-8 max-w-[72ch]">
            <h2 className="mb-3 text-xl font-semibold tracking-tight sm:text-2xl">
              {section.title}
            </h2>
            {section.paragraphs.map((paragraph, j) => (
              <p
                key={j}
                className="mt-3 text-[15px] leading-8 text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </section>
          {i === 1 && <CourseDemonstration demo={lesson.demo} />}
        </div>
      ))}
      <div className="my-8 rounded-xl bg-primary/8 p-5 text-sm leading-7 text-foreground">
        <strong className="mb-1 block font-semibold">{copy.remember}</strong>
        {lesson.takeaway}
      </div>
      <section className="my-8 max-w-[72ch]">
        <h2 className="text-xl font-semibold tracking-tight">{copy.explain}</h2>
        <p className="mt-3 text-[15px] leading-8 text-muted-foreground">
          {lesson.transfer}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {t(
            'course.makeYourPredictionBeforeChecking'
          )}
        </p>
      </section>
      <section
        aria-label={t('course.lessonUnderstandingChecks')}
        className="my-10 border-t border-border pt-8"
      >
        <h2 className="text-2xl font-semibold tracking-tight">{copy.check}</h2>
        <KnowledgeCheck
          locale={locale}
          questions={lesson.questions}
          value={quiz}
          onChange={setQuiz}
        />
      </section>
      <section className="border-t border-border pt-8">
        <h2 className="text-xl font-semibold tracking-tight">{copy.sources}</h2>
        <p className="mt-2 text-xs leading-6 text-muted-foreground">
          {t(
            'course.sourcesReviewedDecember22026'
          )}
        </p>
        <ul className="mt-5 grid gap-5">
          {lesson.resources.map((id) => {
            const source = sources[id]
            return (
              <li key={id}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-primary underline underline-offset-4"
                >
                  {source.title} ↗
                </a>
                <span className="ml-2 text-xs text-muted-foreground">
                  {source.format}
                </span>
                <p className="mt-1 max-w-[72ch] text-sm leading-7 text-muted-foreground">
                  {source.description}
                </p>
              </li>
            )
          })}
        </ul>
      </section>
    </article>
  )
}
