import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { z } from 'zod'
import { DictionaryTopic } from '../app/dictionary/topic'

const directory = path.join(process.cwd(), 'data', 'dictionary')
const metadataSchema = z.object({
  term: z.string().trim().min(1),
  topic: z.nativeEnum(DictionaryTopic),
  definition: z.string().trim().min(1),
  aliases: z.array(z.string().trim().min(1)).default([]),
}).strict()

function readEntry(file: string, files: Set<string>) {
  function invalid(message: string): never {
    throw new Error(`data/dictionary/${file}: ${message}`)
  }

  const slug = path.posix.basename(file, '.md')
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) invalid('Use a lowercase URL slug as the filename')

  const { data, content } = (() => {
    try {
      return matter(readFileSync(path.join(directory, file), 'utf8'))
    } catch (error) {
      return invalid(`Could not read entry: ${String(error)}`)
    }
  })()
  const metadata = metadataSchema.safeParse(data)
  if (!metadata.success) {
    invalid(metadata.error.issues.map(({ path, message }) => `${path.join('.')}: ${message}`).join(', '))
  }

  if (metadata.data.topic !== path.posix.dirname(file)) {
    invalid(`Topic "${metadata.data.topic}" must match the topic folder`)
  }

  const explanation: string[] = []
  const sections: { heading: string; paragraphs: string[] }[] = []
  const headings = new Set<string>()
  let flow: { label: string; description: string }[] | undefined
  let sources: { title: string; url: string }[] = []
  let heading = ''

  for (const block of content.trim().split(/\r?\n[ \t]*\r?\n/)) {
    let text = block.trim()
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
      const relative = /^(?:\.\/|\.\.\/[a-z0-9-]+\/)([a-z0-9-]+)\.md$/.exec(target)
      const resolved = path.posix.join(path.posix.dirname(file), target)
      if (!relative || !files.has(resolved)) {
        return invalid(`Unresolved dictionary link "${target}" (expected ./entry-slug.md or ../topic/entry-slug.md)`)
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

  return { ...metadata.data, slug, explanation, sections, flow, sources }
}

export function loadDictionary() {
  const files = new Set<string>()
  const slugFiles = new Map<string, string>()

  for (const folder of readdirSync(directory, { withFileTypes: true })) {
    if (folder.isFile() && folder.name.endsWith('.md')) {
      throw new Error(`data/dictionary/${folder.name}: Move this entry into its topic folder`)
    }
    if (!folder.isDirectory()) continue

    for (const entry of readdirSync(path.join(directory, folder.name), { withFileTypes: true })) {
      if (!entry.isFile() || !entry.name.endsWith('.md')) continue
      const file = path.posix.join(folder.name, entry.name)
      const slug = path.posix.basename(file, '.md')
      const duplicate = slugFiles.get(slug)
      if (duplicate) throw new Error(`data/dictionary/${file}: Duplicate slug "${slug}" also used by ${duplicate}`)
      slugFiles.set(slug, file)
      files.add(file)
    }
  }

  return Array.from(files, (file) => readEntry(file, files)).sort((a, b) => a.term.localeCompare(b.term))
}
