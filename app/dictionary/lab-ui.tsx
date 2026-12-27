import type { ReactNode } from 'react'
export type LabProps = { t: (en: string, zh: string) => string }
export function Actions({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap gap-2">{children}</div>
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
      className="min-h-11 rounded-lg border border-border px-3 py-2 text-sm font-medium hover:bg-muted aria-pressed:border-primary aria-pressed:bg-primary/10 aria-pressed:text-primary disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-primary"
    >
      {children}
    </button>
  )
}
export function Board({ children }: { children: ReactNode }) {
  return (
    <div
      className="grid gap-2 rounded-lg bg-muted/60 p-3 text-sm [overflow-wrap:anywhere]"
      aria-live="polite"
    >
      {children}
    </div>
  )
}
export function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-3 border-b border-border pb-2 last:border-0 last:pb-0">
      <span className="text-muted-foreground">{label}</span>
      <strong className="font-mono font-medium">{children}</strong>
    </div>
  )
}
