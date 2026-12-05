import type { Question } from './lesson-types'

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

export interface WalletExperiments {
  modelParts: {
    title: string
    body: string
    label: string
    description: string
    icon: string
  }[]
  custodyModels: {
    name: string
    authority: string
    caption: string
    control: string
    recovery: string
    dependency: string
    limit: string
  }[]
  permissions: {
    title: string
    button: string
    site: string
    request: string
    detail: string
    scope: string
    impact: string
    after: string
  }[]
  recoveryScenarios: {
    label: string
    title: string
    body: string
    record: string
    access: string
    security: string
    outcome: string
  }[]
  networks: {
    name: string
    kind: string
    native: string
    token: string
    description: string
  }[]
}

export interface WalletCourse extends WalletExperiments {
  sectionNames: string[]
  walletSections: LessonSection[]
  questions: Question[]
}
