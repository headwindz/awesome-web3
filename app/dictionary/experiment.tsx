'use client'

import { useState } from 'react'
import { presentations } from './experiment-controls'
import { DemoFrame } from './lab-ui'

export type Reading = {
  input: string
  bars: [string, number][]
  note: string
}

export default function Experiment({
  name,
  zh,
  title,
  prompt,
  label,
  readings,
  initial,
  reset,
}: {
  name: string
  zh: boolean
  title: string
  prompt: string
  label: string
  readings: Reading[]
  initial: number
  reset: string
}) {
  const View = presentations[name]
  const [revision, resetView] = useState(0)
  const [index, select] = useState(initial)
  const { input, bars, note } = readings[index]
  const scale = Math.max(...readings.flatMap((row) => row.bars.map(([, value]) => value)))
  return (
    <DemoFrame
      title={title}
      reset={reset}
      onReset={() => {
        select(initial)
        resetView((v) => v + 1)
      }}
    >
      <p className="text-foreground/85">{prompt}</p>
      {View ? (
        <div className="space-y-3">
          <View key={revision} {...{ name, zh, label, readings, index, select }} />
          {![
            'FuelBudget',
            'SwapLimit',
            'AtomicLoan',
            'Insurance',
            'QueueClock',
            'EscrowDeadline',
            'PermitClock',
          ].includes(name) && (
            <p aria-live="polite" className="border-t border-border pt-2 text-sm leading-relaxed">
              {note}
            </p>
          )}
        </div>
      ) : (
        <>
          <div className="flex justify-between gap-2 font-medium">
            <label htmlFor="experiment-input">{label}</label>
            <span className="tabular-nums text-primary">{input}</span>
          </div>
          <input
            id="experiment-input"
            type="range"
            min={0}
            max={readings.length - 1}
            value={index}
            aria-valuetext={input}
            onChange={(event) => select(event.target.valueAsNumber)}
            className="block h-8 max-[780px]:h-10 w-full cursor-pointer rounded accent-primary focus-visible:outline-2 focus-visible:outline-primary"
          />
          <div aria-live="polite" aria-atomic="true" className="space-y-2">
            {bars.map(([name, value], i) => (
              <div key={name}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-2 text-sm">
                  <span>{name}</span>
                  <span className="font-mono font-medium">{Number(value.toFixed(6))}</span>
                </div>
                <div aria-hidden className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className={i ? 'h-full bg-foreground/60' : 'h-full bg-primary'}
                    style={{ width: (value / scale) * 100 + '%' }}
                  />
                </div>
              </div>
            ))}
            <p className="border-t border-border pt-2 text-sm leading-relaxed">{note}</p>
          </div>
        </>
      )}
    </DemoFrame>
  )
}
