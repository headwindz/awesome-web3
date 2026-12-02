'use client'
import { learnClass } from './styles'

export function ChoiceGroup({
  labels,
  current,
  onChange,
  label = 'Choose an example',
}: {
  labels: string[]
  current: number
  onChange: (index: number) => void
  label?: string
}) {
  return (
    <div className={learnClass('choices')} role="group" aria-label={label}>
      {labels.map((text, i) => (
        <button
          className={learnClass('choice')}
          type="button"
          key={i}
          aria-pressed={i === current}
          onClick={() => onChange(i)}
        >
          {text}
        </button>
      ))}
    </div>
  )
}
