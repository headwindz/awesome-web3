import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import matter from 'gray-matter'
import type { ContentBlock, Inline, WalletCourse, WalletExperiments } from '../course'
import { takeBlock, takeQuiz } from './markdown-interactions'
import sharedExperiments from './wallet-lesson/shared-experiments.json'

const paragraphBreak = /\n[ \t]*\n+/

function inline(text: string): Inline[] {
  const tokens = /\*\*(.+?)\*\*|\[([^\]]+)\]\((https?:\/\/[^)]+)\)|<br>|<span>(.+?)<\/span>/g
  const nodes: Inline[] = []
  let end = 0
  for (const match of Array.from(text.matchAll(tokens))) {
    const [token, strong, link, href, span] = match
    const start = match.index!
    if (start > end) nodes.push(text.slice(end, start))
    if (strong) nodes.push({ type: 'strong', children: inline(strong) })
    else if (link) nodes.push({ type: 'link', children: inline(link), href })
    else if (span) nodes.push({ type: 'span', children: inline(span) })
    else nodes.push({ type: 'break', children: [] })
    end = start + token.length
  }
  if (end < text.length) nodes.push(text.slice(end))
  return nodes
}

function parseBlocks(text: string): ContentBlock[] {
  return text.trim().split(/(^<details>\n[\s\S]+?^<\/details>$)/m).flatMap((chunk) => {
    if (!chunk.trim()) return []
    const details = chunk.match(/^<details>\n<summary>(.+)<\/summary>\n([\s\S]+)\n<\/details>$/)
    if (details) {
      return [{ type: 'details', title: details[1], blocks: parseBlocks(details[2]) }]
    }

    return chunk.trim().split(paragraphBreak).map((block): ContentBlock => {
      if (block === '<!-- experiment -->') return { type: 'experiment' }
      if (block.startsWith('### ')) return { type: 'heading', text: block.slice(4) }
      if (block.startsWith('> ')) return { type: 'callout', content: inline(block.slice(2)) }
      if (block.startsWith('- ')) {
        return { type: 'list', items: block.split('\n').map((line) => inline(line.slice(2))) }
      }
      if (block.startsWith('| ')) {
        const [header, , ...rows] = block.split('\n')
        return {
          type: 'table',
          rows: [header, ...rows].map((row) => row.slice(1, -1).split('|').map((cell) => cell.trim())),
        }
      }
      const source = block.startsWith('<!-- source -->\n')
      const content = source ? block.slice('<!-- source -->\n'.length) : block
      return { type: 'paragraph', source, content: inline(content) }
    })
  })
}

type LocalizedExperiments = Omit<WalletExperiments, keyof typeof sharedExperiments> & {
  modelParts: Omit<WalletExperiments['modelParts'][number], 'icon'>[]
  permissions: Omit<WalletExperiments['permissions'][number], 'site'>[]
  networks: Omit<WalletExperiments['networks'][number], 'native' | 'token'>[]
}

function mergeFixtures<Shared, Copy>(shared: Shared[], copy: Copy[]) {
  if (shared.length !== copy.length) {
    throw new Error('Wallet experiment entries must match the shared fixtures')
  }
  return shared.map((item, index) => ({ ...copy[index], ...item }))
}

export function readWalletLesson(
  language: 'en' | 'zh',
  correct: readonly number[]
): WalletCourse & { title: string } {
  const file = join(process.cwd(), 'data/learn/lessons/wallet-lesson', `${language}.md`)
  try {
    const { data, content } = matter(readFileSync(file, 'utf8'))
    const { title, sectionNames } = data
    const config = takeBlock(content, 'wallet-experiments')
    const experiments = matter(`---\n${config.text}---\n`).data as LocalizedExperiments
    const { prose, questions } = takeQuiz(config.prose, correct)
    const [preamble, ...sections] = prose.trim().split(/^##[ \t]+/m)
    if (
      typeof title !== 'string' || !title.trim() ||
      preamble || !Array.isArray(sectionNames) || sectionNames.length !== 8 ||
      sectionNames.length !== sections.length
    ) {
      throw new Error('Expected wallet metadata and eight sections')
    }
    const walletSections = sections.map((section, id) => {
      const headingEnd = section.indexOf('\n')
      const title = section.slice(0, headingEnd)
      const content = section.slice(headingEnd + 1).trim()
      const leadEnd = content.search(paragraphBreak)
      const lead = content.slice(0, leadEnd)
      const blocks = parseBlocks(content.slice(leadEnd))
      if (!title || !lead || blocks.filter((block) => block.type === 'experiment').length !== 1) {
        throw new Error(`Invalid wallet section ${id + 1}`)
      }
      return { id, title, lead, blocks }
    })
    return {
      title,
      sectionNames,
      walletSections,
      questions,
      ...experiments,
      modelParts: mergeFixtures(sharedExperiments.modelParts, experiments.modelParts),
      permissions: mergeFixtures(sharedExperiments.permissions, experiments.permissions),
      networks: mergeFixtures(sharedExperiments.networks, experiments.networks),
    }
  } catch (error) {
    throw new Error(`Invalid wallet lesson in ${file}: ${String(error)}`)
  }
}
