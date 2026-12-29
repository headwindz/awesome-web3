'use client'
import { useLearnLocale } from './learn-locale'
import { useEffect, useState } from 'react'
import type { Demonstration } from '@/data/learn/lesson-types'
import { demonstrationAt } from '@/lib/learn/demonstration'
import { FlowPlayer } from './flow-player'
import { MechanismDiagram } from './diagrams/mechanism-diagram'
const controls = {
  swap: {
    label: 'demo.swapAmount',
    min: 1,
    max: 100,
    step: 1,
    initial: 10,
    unit: 'X',
  },
  collateral: {
    label: 'demo.collateralValue',
    min: 400,
    max: 1500,
    step: 25,
    initial: 600,
    unit: 'USD',
  },
  gas: {
    label: 'demo.gasPrice',
    min: 1,
    max: 50,
    step: 1,
    initial: 10,
    unit: 'gwei',
  },
  vote: {
    label: 'demo.yesVotingWeight',
    min: 0,
    max: 500,
    step: 10,
    initial: 150,
    unit: 'weight',
  },
} as const
export function CourseDemonstration({ demo }: { demo: Demonstration }) {
  const { t } = useLearnLocale()
  const control =
    demo.control && demo.control !== 'hash' ? controls[demo.control] : null
  const [input, setInput] = useState<number>(control?.initial ?? 10)
  const [step, setStep] = useState(0)
  const [message, setMessage] = useState(() => t('demo.hashExample'))
  const [digest, setDigest] = useState('')
  useEffect(() => {
    if (demo.control !== 'hash') return
    let current = true
    crypto.subtle
      .digest('SHA-256', new TextEncoder().encode(message))
      .then((bytes) => {
        if (current)
          setDigest(
            Array.from(new Uint8Array(bytes), (byte) =>
              byte.toString(16).padStart(2, '0')
            ).join('')
          )
      })
      .catch(() => {
        if (current)
          setDigest(t('demo.hashUnavailable'))
      })
    return () => {
      current = false
    }
  }, [message, demo.control, t])
  const adjusted = demonstrationAt(demo, input, t),
    frame = adjusted.stages[step]
  return (
    <section
      className="my-8 rounded-2xl border border-border bg-card p-3 sm:p-4"
      aria-label={t('demo.interactiveMechanism')}
    >
      {control && (
        <label className="mb-3 grid gap-2 text-sm font-medium">
          <span className="flex justify-between gap-4">
            {t(control.label)}
            <output className="text-primary tabular-nums">
              {input} {control.unit === 'weight' ? t('demo.weight') : control.unit}
            </output>
          </span>
          <input
            type="range"
            min={control.min}
            max={control.max}
            step={control.step}
            value={input}
            onChange={(event) => setInput(Number(event.target.value))}
            className="w-full cursor-pointer accent-primary"
          />
        </label>
      )}
      {demo.control === 'hash' && (
        <div className="mb-3 grid gap-2 text-sm">
          <label htmlFor="hash-message" className="font-medium">
            {t('demo.exactTextFingerprint')}
          </label>
          <input
            id="hash-message"
            value={message}
            maxLength={240}
            onChange={(e) => setMessage(e.target.value)}
            className="rounded-lg border border-input bg-background px-3 py-2 focus-visible:outline-2 focus-visible:outline-ring"
          />
          <span className="text-xs text-muted-foreground">
            {t('demo.sha256ComputedLocallyChanges')}
          </span>
          <output
            className="break-all rounded-lg bg-muted p-3 font-mono text-xs leading-6"
            aria-label={t('demo.sha256Digest')}
          >
            {digest || t('demo.calculating')}
          </output>
        </div>
      )}
      <FlowPlayer
        compactGrid
        hideCaption
        definition={{
          title: demo.title,
          nodes: demo.labels.map((label) => [label]),
          frames: adjusted.stages.map((stage, i) => ({
            title: stage.title,
            body: stage.body,
            active: Math.min(i, 3),
            payload: stage.status,
            detail: stage.values.join(' · '),
          })),
          note: demo.note,
        }}
        labels={demo.stages.map((stage) => stage.label)}
        step={step}
        onStep={setStep}
        hud={
          <>
            <div>
              <span>{t('demo.exampleState')}</span>
              <strong>{frame.status}</strong>
            </div>
            <div>
              <span>{demo.labels[3]}</span>
              <strong>{frame.values[3]}</strong>
            </div>
          </>
        }
      >
        {({ reducedMotion }) => (
          <MechanismDiagram
            demo={adjusted}
            step={step}
            input={input}
            reducedMotion={reducedMotion}
          />
        )}
      </FlowPlayer>
    </section>
  )
}
