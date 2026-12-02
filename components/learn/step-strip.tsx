'use client'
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
      aria-label="Flow stages"
      ref={ref}
    >
      {labels.map((label, i) => (
        <button
          key={i}
          type="button"
          aria-label={`Step ${i + 1}: ${label}`}
          aria-current={current === i ? 'step' : undefined}
          onClick={() => onChange(i)}
        >
          <span>{i + 1}</span>
          <b>{label}</b>
        </button>
      ))}
    </nav>
  )
}
