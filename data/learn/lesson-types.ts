export interface Question {
  question: string
  answers: string[]
  correct: number
  explanation: string
}
export type SceneKind =
  | 'ledger'
  | 'chain'
  | 'network'
  | 'document'
  | 'pool'
  | 'collateral'
  | 'bridge'
  | 'execution'
  | 'allocation'
  | 'identity'
  | 'order'
  | 'dependencies'
export interface Demonstration {
  kind: SceneKind
  title: string
  labels: [string, string, string, string]
  stages: {
    label: string
    title: string
    body: string
    values: [string, string, string, string]
    status: string
  }[]
  control?: 'swap' | 'collateral' | 'gas' | 'vote' | 'hash'
  note: string
}
export interface CourseLesson {
  id: string
  chapter: number
  title: string
  lead: string
  objectives: string[]
  sections: { title: string; paragraphs: string[] }[]
  demo: Demonstration
  questions: Question[]
  takeaway: string
  transfer: string
  resources: string[]
}
