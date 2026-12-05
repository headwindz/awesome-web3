'use client'
import { useLearnLocale } from './learn-locale'
import { learnClass } from './styles'

export function ChoiceGroup({
  labels,
  current,
  onChange,
  label,
}: {
  labels: string[]
  current: number
  onChange: (index: number) => void
  label?: string
}) {
  const { t } = useLearnLocale()
  return (
    <div
      className={learnClass('choices')}
      role="group"
      aria-label={label ?? t('choice-group.chooseExample')}
    >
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
