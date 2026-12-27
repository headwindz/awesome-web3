import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { z } from 'zod'
import type { Locale } from './locale'
import { DictionaryTopic } from '../app/dictionary/topic'

const directory = path.join(process.cwd(), 'data', 'dictionary')
const metadataSchema = z.object({
  term: z.string().trim().min(1),
  topic: z.nativeEnum(DictionaryTopic),
  definition: z.string().trim().min(1),
  aliases: z.array(z.string().trim().min(1)).default([]),
}).strict()

function readEntry(file: string, files: Set<string>) {
  const source = path.join(directory, file)
  function invalid(message: string): never {
    throw new Error(`${path.relative(process.cwd(), source)}: ${message}`)
  }

  const entry = path.posix.dirname(file)
  const slug = path.posix.basename(entry)
  const topic = path.posix.dirname(entry)

  const { data, content } = (() => {
    try {
      return matter(readFileSync(source, 'utf8'))
    } catch (error) {
      return invalid(`Could not read entry: ${String(error)}`)
    }
  })()
  const metadata = metadataSchema.safeParse(data)
  if (!metadata.success) {
    invalid(metadata.error.issues.map(({ path, message }) => `${path.join('.')}: ${message}`).join(', '))
  }

  if (metadata.data.topic !== topic) {
    invalid(`Topic "${metadata.data.topic}" must match the topic folder`)
  }

  const explanation: string[] = []
  const sections: { heading: string; paragraphs: string[] }[] = []
  const headings = new Set<string>()
  let flow: { label: string; description: string }[] | undefined
  let sources: { title: string; url: string }[] = []
  let heading = ''
  let demo: string | undefined

  for (const block of content.trim().split(/\r?\n[ \t]*\r?\n/)) {
    let text = block.trim()
    if (text.startsWith('<')) {
      if (demo || !/^<[A-Z][a-zA-Z0-9]* \/>$/.test(text) || heading === 'How it works' || heading === 'Further reading') {
        invalid('Use one standalone MDX component such as <PoolDepth /> in article prose')
      }
      demo = text
    }
    const section = /^## (.+)$/.exec(text)
    if (section) {
      if (headings.has(section[1])) invalid(`Duplicate section "${section[1]}"`)
      heading = section[1]
      headings.add(heading)
      if (heading !== 'How it works' && heading !== 'Further reading') {
        sections.push({ heading, paragraphs: [] })
      }
      continue
    }

    if (heading === 'Further reading') {
      if (sources.length) invalid('Keep Further reading links in one bullet list')
      sources = text.split(/\r?\n/).map((line) => {
        const link = /^- \[([^\]]+)\]\((https?:\/\/[^\s]+)\)$/.exec(line)
        if (!link) return invalid(`Expected "- [Title](https://…)" in Further reading: ${line}`)
        try {
          new URL(link[2])
        } catch {
          invalid(`Invalid source URL "${link[2]}"`)
        }
        return { title: link[1], url: link[2] }
      })
      continue
    }

    text = text.replace(/\]\(([^)]+)\)/g, (link, target: string) => {
      if (/^https?:\/\//.test(target)) return link
      const relative = /^\.\.\/(?:\.\.\/[a-z0-9-]+\/)?([a-z0-9-]+)\/(?:en|zh)\.md$/.exec(target)
      const resolved = path.posix.join(path.posix.dirname(file), target)
      if (!relative || !files.has(resolved)) {
        return invalid(`Unresolved dictionary link "${target}" (expected ../entry-slug/en.md or ../../topic/entry-slug/en.md, with zh.md for Chinese)`)
      }
      return `](./${relative[1]}.md)`
    })

    if (heading === 'How it works') {
      if (flow) invalid('Keep How it works steps in one numbered list')
      flow = text.split(/\r?\n/).map((line, index) => {
        const step = /^(\d+)\. \*\*(.+?)\*\*: (\S.*)$/.exec(line)
        if (!step || Number(step[1]) !== index + 1) {
          return invalid(`Expected "${index + 1}. **Label**: Description" in How it works: ${line}`)
        }
        return { label: step[2], description: step[3] }
      })
      continue
    }

    const paragraph = text.replace(/\r?\n/g, ' ')
    if (paragraph) (heading ? sections.at(-1)!.paragraphs : explanation).push(paragraph)
  }

  if (!explanation.length) invalid('Add an explanation before the first section')
  if (headings.has('How it works') && !flow) invalid('Add a numbered list under How it works')
  if (sources.length < 2) invalid('Add at least two links under Further reading')
  for (const section of sections) {
    if (!section.paragraphs.length) invalid(`Add a paragraph under "${section.heading}"`)
  }

  return { ...metadata.data, slug, demo, explanation, sections, flow, sources }
}

export function loadDictionary(locale: Locale = 'en') {
  const files = new Set<string>()
  const entries = new Map<string, string>()

  for (const topic of readdirSync(directory, { withFileTypes: true })) {
    if (topic.isFile() && topic.name.endsWith('.md')) {
      throw new Error(`data/dictionary/${topic.name}: Move this entry into a topic and slug folder`)
    }
    if (!topic.isDirectory()) continue

    for (const term of readdirSync(path.join(directory, topic.name), { withFileTypes: true })) {
      const folder = path.posix.join(topic.name, term.name)
      if (term.isFile() && term.name.endsWith('.md')) {
        throw new Error(`data/dictionary/${folder}: Move this entry into a slug folder`)
      }
      if (!term.isDirectory()) continue

      const slug = term.name
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
        throw new Error(`data/dictionary/${folder}: Use a lowercase URL slug as the folder name`)
      }
      const duplicate = entries.get(slug)
      if (duplicate) throw new Error(`data/dictionary/${folder}: Duplicate slug "${slug}" also used by ${duplicate}`)

      const englishFile = path.posix.join(folder, 'en.md')
      const entryFiles = readdirSync(path.join(directory, folder), { withFileTypes: true })
        .filter((file) => file.isFile())
        .map((file) => path.posix.join(folder, file.name))
      if (!entryFiles.includes(englishFile)) {
        throw new Error(`data/dictionary/${folder}: Missing en.md`)
      }

      entries.set(slug, folder)
      for (const file of entryFiles) files.add(file)
    }
  }

  return Array.from(entries.values(), (folder) => {
    const entry = readEntry(path.posix.join(folder, 'en.md'), files)
    const translationFile = path.posix.join(folder, 'zh.md')
    if (locale === 'en' || !files.has(translationFile)) return entry

    const translation = readEntry(translationFile, files)
    if (entry.demo !== translation.demo) throw new Error(`${folder}: Use the same demo in both languages`)
    return {
      ...translation,
      term: `${translation.term} (${entry.term})`,
      aliases: Array.from(new Set([...translation.aliases, ...entry.aliases])),
    }
  }).sort((a, b) => a.term.localeCompare(b.term, locale))
}
