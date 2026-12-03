'use client'

import { SectionMark } from '@/components/section-mark'
import { useEffect, useRef, useState } from 'react'
import { Check, ArrowRight, BookOpen } from 'lucide-react'
import {
  courseChapters,
  courseOrder,
  lessonById,
  lessonHref,
  parseLessonHash,
} from '@/data/learn/curriculum'
import { sources } from '@/data/learn/sources'
import type { CourseLesson } from '@/data/learn/lesson-types'
import { NativeSelect } from '@/components/ui/native-select'
import { KnowledgeCheck, type QuizState } from './knowledge-check'
import { CourseDemonstration } from './course-demonstration'
import { WalletLesson } from './wallet-lesson'
import { useCourseProgress, blankQuiz } from './use-course-progress'
const button =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring disabled:opacity-50'
export function LearnExperience() {
  const [selected, setSelected] = useState<string | null>(null)
  const { progress, ready, persistent, setQuiz, setLast } = useCourseProgress()
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    const sync = () => setSelected(parseLessonHash(location.hash))
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  useEffect(() => {
    if (ready && selected) setLast(selected)
  }, [ready, selected, setLast])
  useEffect(() => {
    if (ready && selected !== 'wallet-lesson') {
      document.title = selected
        ? `${lessonById[selected].title} · Learn`
        : 'Learn Web3 · Awesome Web3'
      window.scrollTo(0, 0)
      heading.current?.focus({ preventScroll: true })
    }
  }, [ready, selected])
  const complete = courseOrder.filter(
    (lesson) => progress.quizzes[lesson.id]?.completed
  ).length
  const index = courseOrder.findIndex((lesson) => lesson.id === selected)
  if (selected && !ready)
    return (
      <main className="p-8 text-sm text-muted-foreground" aria-busy="true">
        Loading saved course progress…
      </main>
    )
  if (selected === 'wallet-lesson')
    return (
      <>
        <WalletLesson
          quiz={progress.quizzes['wallet-lesson'] ?? blankQuiz}
          onQuizChange={(value) => setQuiz('wallet-lesson', value)}
        />
        <div className="mx-auto max-w-5xl px-5 py-8">
          <a href={lessonHref('accounts-recovery')} className={button}>
            Continue: Accounts, keys, and recovery <ArrowRight size={16} />
          </a>
        </div>
      </>
    )
  const lesson = selected ? lessonById[selected] : null
  return (
    <main className="learn-experience min-h-[calc(100dvh-56px)] bg-background text-foreground selection:bg-primary/15 selection:text-primary">
      {lesson ? (
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-7 pb-28 min-[1000px]:grid-cols-[230px_minmax(0,1fr)] min-[1000px]:gap-12 min-[1000px]:px-8">
          <aside className="hidden self-start min-[1000px]:sticky min-[1000px]:top-24 min-[1000px]:block">
            <a
              href="#overview"
              className="text-sm text-muted-foreground hover:text-primary"
            >
              ← Course overview
            </a>
            <h2 className="mt-8 text-xl font-semibold tracking-tight">
              {courseChapters[lesson.chapter].title}
            </h2>
            <nav aria-label="Chapter lessons" className="mt-5 grid gap-1">
              {courseChapters[lesson.chapter].lessons.map((item) => (
                <a
                  key={item.id}
                  href={lessonHref(item.id)}
                  aria-current={item.id === selected ? 'page' : undefined}
                  className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm leading-6 text-muted-foreground hover:bg-muted aria-[current=page]:bg-primary/10 aria-[current=page]:font-medium aria-[current=page]:text-primary"
                >
                  <span className="min-w-0 flex-1">{item.title}</span>
                  {progress.quizzes[item.id]?.completed && (
                    <Check size={16} aria-label="Completed" />
                  )}
                </a>
              ))}
            </nav>
            <p className="mt-7 border-t border-border pt-5 text-xs leading-6 text-muted-foreground">
              {complete} of 32 lessons complete.
              <br />
              {persistent
                ? 'Progress is saved in this browser.'
                : 'Storage is unavailable. Progress lasts for this session.'}
            </p>
          </aside>
          <div className="min-w-0">
            <div className="mb-7 grid gap-2 min-[1000px]:hidden">
              <label className="sr-only" htmlFor="course-lesson">
                Choose a lesson
              </label>
              <NativeSelect
                id="course-lesson"
                value={selected!}
                onChange={(e) => {
                  location.hash = lessonHref(e.target.value)
                }}
              >
                {courseChapters.map((chapter) => (
                  <optgroup key={chapter.title} label={chapter.title}>
                    {chapter.lessons.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.title}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </NativeSelect>
              <a href="#overview" className="text-xs text-primary">
                ← Course overview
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
              key={lesson.id}
              lesson={lesson}
              quiz={progress.quizzes[lesson.id] ?? blankQuiz}
              setQuiz={(value) => setQuiz(lesson.id, value)}
            />
            <nav
              aria-label="Course lesson navigation"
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
                  ← Overview
                </a>
              )}
              {index < courseOrder.length - 1 ? (
                <a
                  href={lessonHref(courseOrder[index + 1].id)}
                  className={`${button} max-w-full`}
                >
                  Next lesson <ArrowRight size={16} />
                </a>
              ) : (
                <a href="#overview" className={button}>
                  Review your learning path <ArrowRight size={16} />
                </a>
              )}
            </nav>
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-[1440px] px-5 py-10 sm:py-14 lg:px-10">
          <header className="grid items-center gap-6 border-b border-border pb-10 lg:grid-cols-[1fr_380px]">
            <div>
              <h1
                ref={heading}
                tabIndex={-1}
                className="text-4xl font-medium leading-[1.08] tracking-[-0.035em] outline-none sm:text-6xl"
              >
                Learn Web3,
                <br />
                <span className="text-primary">one idea at a time.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
                Understand the mechanisms, follow the assets, and learn to ask
                better questions. A complete path for curious readers. No coding
                required.
              </p>
              <a
                href={lessonHref(progress.last ?? courseOrder[0].id)}
                className={`${button} mt-7`}
              >
                {progress.last
                  ? 'Continue learning'
                  : 'Start with the big picture'}
                <ArrowRight size={16} />
              </a>
              <p className="mt-5 text-sm text-muted-foreground">
                8 chapters · 32 lessons · Interactive examples and understanding
                checks
              </p>
            </div>
            <div className="hidden lg:block">
              <SectionMark kind="learn" />
            </div>
          </header>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-y border-border py-5">
            <div>
              <h2 className="text-xl font-semibold">Your learning path</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Follow the sequence or open a question that interests you.
              </p>
            </div>
            <div className="min-w-40">
              <label
                htmlFor="course-progress"
                className="text-sm text-muted-foreground"
              >
                {ready ? complete : 0} of 32 complete
              </label>
              <progress
                id="course-progress"
                className="mt-2 block h-1.5 w-full overflow-hidden rounded-full accent-primary [&::-webkit-progress-bar]:bg-muted [&::-webkit-progress-value]:bg-primary"
                max={32}
                value={ready ? complete : 0}
              />
            </div>
          </div>
          <div className="mt-8 grid gap-12 min-[900px]:grid-cols-[minmax(0,1fr)_250px]">
            <section aria-label="Course syllabus" className="min-w-0">
              {courseChapters.map((chapter, i) => (
                <details
                  key={chapter.title}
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
                        {chapter.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">
                        {chapter.description}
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
                              className="shrink-0 text-emerald-600"
                              aria-label="Completed"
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
            <aside className="space-y-8 text-sm leading-7 text-muted-foreground">
              <div>
                <BookOpen size={24} className="mb-4 text-primary" />
                <h3 className="text-base font-semibold text-foreground">
                  Learn by explaining.
                </h3>
                <p className="mt-2">
                  Read the mechanism, step through an example, then make a
                  prediction. Check your reasoning and revisit the explanation
                  when needed.
                </p>
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  One connected course.
                </h3>
                <p className="mt-2">
                  Start with shared records, then learn authority, settlement,
                  applications, and the dependencies behind them. Every lesson
                  is available.
                </p>
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  Go deeper when you choose.
                </h3>
                <p className="mt-2">
                  Original explanations are paired with primary references and
                  optional courses. External resources are supplementary.
                </p>
                <a
                  href={sources.mit.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 block text-primary underline underline-offset-4"
                >
                  MIT: Blockchain and Money ↗
                </a>
                <p className="mt-1 text-xs leading-6">
                  Historical 2018 lecture course. Useful for foundations;
                  current protocol details differ.
                </p>
              </div>
              <p className="border-t border-border pt-5 text-xs leading-6">
                {persistent
                  ? 'Progress is saved locally in this browser.'
                  : 'Local storage is unavailable; progress is temporary.'}{' '}
                All simulations are fictional. No wallet, funds, or personal
                information are needed.
              </p>
            </aside>
          </div>
        </div>
      )}
    </main>
  )
}
function LessonBody({
  lesson,
  quiz,
  setQuiz,
}: {
  lesson: CourseLesson
  quiz: QuizState
  setQuiz: (value: QuizState) => void
}) {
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
        <strong className="mb-1 block font-semibold">Remember</strong>
        {lesson.takeaway}
      </div>
      <section className="my-8 max-w-[72ch]">
        <h2 className="text-xl font-semibold tracking-tight">
          Try explaining it
        </h2>
        <p className="mt-3 text-[15px] leading-8 text-muted-foreground">
          {lesson.transfer}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Make your prediction before checking the example. No submission is
          needed.
        </p>
      </section>
      <section
        aria-label="Lesson understanding checks"
        className="my-10 border-t border-border pt-8"
      >
        <h2 className="text-2xl font-semibold tracking-tight">
          Check your understanding
        </h2>
        <KnowledgeCheck
          questions={lesson.questions}
          requiredOpened={1}
          opened={1}
          value={quiz}
          onChange={setQuiz}
        />
      </section>
      <section className="border-t border-border pt-8">
        <h2 className="text-xl font-semibold tracking-tight">
          Continue with primary sources
        </h2>
        <p className="mt-2 text-xs leading-6 text-muted-foreground">
          Sources reviewed December 2, 2026. Examples simplify mechanics and use
          invented values. Deployment-specific rules and parameters can change.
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
