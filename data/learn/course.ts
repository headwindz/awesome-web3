import wallet from './wallet.json'
import sections from './sections.json'

export type Inline =
  string | { type: string; children: Inline[]; href?: string }
export type ContentBlock =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; content: Inline[]; source?: boolean }
  | { type: 'callout'; content: Inline[] }
  | { type: 'list'; items: Inline[][] }
  | { type: 'table'; rows: string[][] }
  | { type: 'details'; title: string; blocks: ContentBlock[] }
  | { type: 'experiment' }
export interface LessonSection {
  id: number
  title: string
  lead: string
  blocks: ContentBlock[]
}

export const walletSections = sections as LessonSection[]
export const {
  sectionNames,
  modelParts,
  custodyModels,
  permissions,
  recoveryScenarios,
  networks,
  questions,
} = wallet
