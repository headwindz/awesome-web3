'use client'
import { useLearnLocale } from './learn-locale'
import { learnClass } from './styles'

import { useEffect, useRef } from 'react'
export function StepStrip({
  labels,
  current,
  onChange,
}: {
  labels: string[]
  current: number
  onChange: (step: number) => void
}) {
  const { t } = useLearnLocale()
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const nav = ref.current,
      active = nav?.querySelector<HTMLElement>('[aria-current="step"]')
    if (!nav || !active) return
    const bounds = nav.getBoundingClientRect(),
      item = active.getBoundingClientRect()
    if (item.left < bounds.left || item.right > bounds.right)
      nav.scrollLeft +=
        item.left - bounds.left - (bounds.width - item.width) / 2
  }, [current])
  return (
    <nav
      className={learnClass('scene-storyboard')}
      aria-label={t('flow.flowStages')}
      ref={ref}
    >
      {labels.map((label, i) => (
        <button
          className="group inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-xs whitespace-nowrap text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-offset-[-2px] aria-[current=step]:bg-primary/10 aria-[current=step]:text-primary max-[780px]:min-h-10"
          key={i}
          type="button"
          aria-label={t('flow.namedStep', i + 1, label)}
          aria-current={current === i ? 'step' : undefined}
          onClick={() => onChange(i)}
        >
          <span className="grid size-4 place-items-center rounded-full bg-muted text-[10px] font-medium group-aria-[current=step]:bg-primary group-aria-[current=step]:text-primary-foreground">
            {i + 1}
          </span>
          <b className="font-medium">{label}</b>
        </button>
      ))}
    </nav>
  )
}
