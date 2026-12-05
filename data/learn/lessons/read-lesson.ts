import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import matter from 'gray-matter'
import type { LessonDefinition } from '../lesson-order'
import type { CourseLesson } from '../lesson-types'
import { readInteractions } from './markdown-interactions'

const closingHeadings = {
  en: ['Takeaway', 'Apply it'],
  zh: ['要点', '学以致用'],
} as const

export function readLesson(
  definition: LessonDefinition,
  language: keyof typeof closingHeadings
): CourseLesson {
  const { id, chapter, resources } = definition
  const [takeawayTitle, transferTitle] = closingHeadings[language]
  const file = join(process.cwd(), 'data/learn/lessons', id, `${language}.md`)
  const { data, content } = matter(readFileSync(file, 'utf8'))
  const { title, objectives } = data
  if (
    typeof title !== 'string' || !title.trim() || !Array.isArray(objectives) ||
    objectives.some((objective) => typeof objective !== 'string')
  ) {
    throw new Error(`Expected localized title and objectives in ${file}`)
  }
  const { prose, demo, questions } = readInteractions(content, file, definition)
  const [lead, ...chunks] = prose.trim().split(/^##[ \t]+/m)
  const sections = chunks.map((chunk) => {
    const [heading, ...lines] = chunk.trim().split(/\r?\n/)
    const paragraphs = lines.join('\n').trim().split(/\n[ \t]*\n+/)
      .map((paragraph) => paragraph.replace(/\s*\n\s*/g, ' ').trim())
    return { title: heading.trim(), paragraphs }
  })
  const transfer = sections.pop()
  const summary = sections.pop()
  if (
    !lead.trim() ||
    !sections.length ||
    sections.some(({ title, paragraphs }) => !title || !paragraphs[0]) ||
    summary?.title !== takeawayTitle ||
    !summary.paragraphs[0] ||
    transfer?.title !== transferTitle ||
    !transfer.paragraphs[0]
  ) {
    throw new Error(`Incomplete Learn lesson body in ${file}`)
  }

  return {
    id,
    chapter,
    title,
    objectives,
    resources: [...resources],
    lead: lead.trim().replace(/\s*\n\s*/g, ' '),
    sections,
    demo,
    questions,
    takeaway: summary.paragraphs.join(' '),
    transfer: transfer.paragraphs.join(' '),
  }
}
