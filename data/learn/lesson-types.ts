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
export function question(
  question: string,
  correct: string,
  distractorA: string,
  distractorB: string,
  explanation: string
): Question {
  const position =
    Array.from(question).reduce((sum, char) => sum + char.charCodeAt(0), 0) % 3
  const answers = [distractorA, distractorB]
  answers.splice(position, 0, correct)
  return { question, answers, correct: position, explanation }
}
// Named authoring helpers keep the curriculum declarative; UI and timing live elsewhere.
export function stage(
  label: string,
  title: string,
  body: string,
  values: [string, string, string, string],
  status: string
) {
  return { label, title, body, values, status }
}
export function section(title: string, ...paragraphs: string[]) {
  return { title, paragraphs }
}
