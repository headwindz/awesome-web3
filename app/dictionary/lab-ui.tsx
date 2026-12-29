import { RotateCcw } from 'lucide-react'
import type { ReactNode } from 'react'

export const demoButton =
  'min-h-8 rounded-lg border border-border px-2 text-xs font-medium transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-45 aria-pressed:border-primary/30 aria-pressed:bg-primary/10 aria-pressed:text-primary max-[780px]:min-h-10'

export function DemoFrame({
  title,
  reset,
  onReset,
  children,
}: {
  title: string
  reset: string
  onReset: () => void
  children: ReactNode
}) {
  return (
    <section
      aria-labelledby="experiment-title"
      className="mt-6 grid min-w-0 grid-cols-1 gap-3 rounded-2xl border border-border bg-card p-3 text-sm leading-relaxed sm:p-4"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 id="experiment-title" className="font-medium leading-snug">{title}</h2>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-primary focus-visible:outline-2 focus-visible:outline-primary max-[780px]:min-h-10"
        >
          <RotateCcw size={14} aria-hidden />
          {reset}
        </button>
      </div>
      {children}
    </section>
  )
}

export type LabProps = { t: (en: string, zh: string) => string }
export function Actions({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap gap-1.5">{children}</div>
}
export function Action({
  children,
  onClick,
  active,
  disabled,
}: {
  children: ReactNode
  onClick: () => void
  active?: boolean
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={demoButton + ' py-1.5'}
    >
      {children}
    </button>
  )
}
export function Board({ children }: { children: ReactNode }) {
  return (
    <div
      className="grid gap-1.5 rounded-xl border border-border bg-background px-3 py-2 text-sm [overflow-wrap:anywhere]"
      aria-live="polite"
    >
      {children}
    </div>
  )
}
export function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-3 border-b border-border pb-1.5 last:border-0 last:pb-0">
      <span className="text-muted-foreground">{label}</span>
      <strong className="font-mono font-medium">{children}</strong>
    </div>
  )
}
