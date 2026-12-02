'use client'
import { useEffect, useState } from 'react'
import type { Demonstration } from '@/data/learn/lesson-types'
import { demonstrationAt } from '@/lib/learn/demonstration'
import { FlowPlayer } from './flow-player'
import { MechanismDiagram } from './diagrams/mechanism-diagram'
const controls = {
  swap: {
    label: 'Sell X into the pool',
    min: 1,
    max: 100,
    step: 1,
    initial: 10,
    unit: 'X',
  },
  collateral: {
    label: 'Collateral market value',
    min: 400,
    max: 1500,
    step: 25,
    initial: 600,
    unit: 'USD',
  },
  gas: {
    label: 'Illustrative effective gas price',
    min: 1,
    max: 50,
    step: 1,
    initial: 10,
    unit: 'gwei',
  },
  vote: {
    label: 'Yes voting weight (No stays 100)',
    min: 0,
    max: 500,
    step: 10,
    initial: 150,
    unit: 'weight',
  },
}
export function CourseDemonstration({ demo }: { demo: Demonstration }) {
  const control =
    demo.control && demo.control !== 'hash' ? controls[demo.control] : null
  const [input, setInput] = useState(control?.initial ?? 10)
  const [step, setStep] = useState(0)
  const [message, setMessage] = useState('Send Bob 1')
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
          setDigest('SHA-256 is unavailable in this browser context.')
      })
    return () => {
      current = false
    }
  }, [message, demo.control])
  const adjusted = demonstrationAt(demo, input),
    frame = adjusted.stages[step]
  return (
    <section
      className="my-8 rounded-2xl border border-border bg-card p-3 sm:p-5"
      aria-label="Interactive mechanism"
    >
      {control && (
        <label className="mb-5 grid gap-2 text-sm font-medium">
          <span className="flex justify-between gap-4">
            {control.label}
            <output className="text-primary tabular-nums">
              {input} {control.unit}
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
        <div className="mb-5 grid gap-2 text-sm">
          <label htmlFor="hash-message" className="font-medium">
            Exact text to fingerprint
          </label>
          <input
            id="hash-message"
            value={message}
            maxLength={240}
            onChange={(e) => setMessage(e.target.value)}
            className="rounded-lg border border-input bg-background px-3 py-2 focus-visible:outline-2 focus-visible:outline-ring"
          />
          <span className="text-xs text-muted-foreground">
            SHA-256 · computed locally · changes with the exact bytes
          </span>
          <output
            className="break-all rounded-lg bg-muted p-3 font-mono text-xs leading-6"
            aria-label="SHA-256 digest"
          >
            {digest || 'Calculating…'}
          </output>
        </div>
      )}
      <FlowPlayer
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
              <span>Example state</span>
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
