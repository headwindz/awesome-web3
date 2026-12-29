'use client'
import { useLearnLocale } from './learn-locale'
import { learnClass } from './styles'

import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Expand, Minimize, Pause, Play, RotateCcw } from 'lucide-react'
import type { FlowDefinition } from '@/data/learn/flows'
import { StepStrip } from './step-strip'
import { useReducedMotion } from './use-motion-preference'
export interface CanvasPlayback {
  reducedMotion: boolean
}
export function FlowPlayer({
  definition,
  step,
  onStep,
  labels,
  hud,
  children,
  hideCaption = false,
  compactGrid = false,
  blocked = false,
}: {
  definition: FlowDefinition
  step: number
  onStep: (step: number) => void
  labels?: string[]
  hud: ReactNode
  children: (playback: CanvasPlayback) => ReactNode
  hideCaption?: boolean
  compactGrid?: boolean
  blocked?: boolean
}) {
  const { t } = useLearnLocale()
  const [playing, setPlaying] = useState(false),
    [paused, setPaused] = useState(false),
    [zoom, setZoom] = useState(false),
    [replay, setReplay] = useState(0),
    [visible, setVisible] = useState(true)
  const reducedMotion = useReducedMotion(),
    svg = useRef<SVGSVGElement>(null),
    root = useRef<HTMLElement>(null),
    id = useId(),
    last = definition.frames.length - 1,
    frame = definition.frames[step]
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) setPlaying(false)
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting)
    )
    if (root.current) observer.observe(root.current)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (!playing || !visible || blocked || step === last) {
      if (blocked || step === last) setPlaying(false)
      return
    }
    const timer = setTimeout(() => onStep(step + 1), 4200)
    return () => clearTimeout(timer)
  }, [playing, visible, blocked, step, last, onStep])
  useEffect(() => {
    if (paused || !visible) svg.current?.pauseAnimations()
    else svg.current?.unpauseAnimations()
  }, [paused, visible, step, replay])
  const move = (next: number) => {
    setPlaying(false)
    onStep(next)
  }
  return (
    <section
      ref={root}
      className={learnClass('flow-demo')}
      aria-label={definition.title}
    >
      <div className={learnClass('flow-top')}>
        <strong>{definition.title}</strong>
        <span>{t('flow.stepCount', step + 1, last + 1)}</span>
      </div>
      <div className={learnClass('scene-workspace')}>
        <div className={learnClass('scene-visual')}>
          <div
            className={learnClass(
              `compact-diagram ${paused || !visible ? 'motion-paused' : ''} ${zoom ? 'diagram-zoomed' : ''}`
            )}
          >
            <div
              className={learnClass('compact-hud')}
              key={`hud-${step}-${replay}`}
            >
              {hud}
            </div>
            <div
              className={learnClass(
                `canvas-viewport ${compactGrid ? 'aspect-[600/200] max-h-[190px]' : 'aspect-[600/370] max-h-[240px]'}`
              )}
              tabIndex={zoom ? 0 : undefined}
              aria-label={
                zoom
                  ? t('flow.enlargedDiagramScrollInspect')
                  : t('flow.animatedDiagramAllComponentsVisible')
              }
            >
              <svg
                key={`${step}-${replay}-${reducedMotion}`}
                ref={svg}
                className={learnClass('compact-svg')}
                viewBox={compactGrid ? '0 0 600 200' : '0 0 600 370'}
                role="img"
                aria-labelledby={`${id}-title ${id}-description`}
              >
                <title id={`${id}-title`}>{frame.title}</title>
                <desc id={`${id}-description`}>{frame.body}</desc>
                {children({ reducedMotion })}
              </svg>
            </div>
            <div className={learnClass('compact-toolbar')}>
              <span>
                <i />
                {t('flow.request')}
                <i />
                {t('flow.record')}
              </span>
              <div className={learnClass('playback-buttons')}>
                <button
                  type="button"
                  aria-label={t('flow.replayAnimation')}
                  onClick={() => setReplay((v) => v + 1)}
                >
                  <RotateCcw size={15} />
                </button>
                <button
                  type="button"
                  aria-label={
                    paused
                      ? t('flow.resumeAnimation')
                      : t('flow.pauseAnimation')
                  }
                  aria-pressed={paused}
                  onClick={() => setPaused((v) => !v)}
                >
                  {paused ? <Play size={15} /> : <Pause size={15} />}
                </button>
                <button
                  type="button"
                  aria-label={
                    playing
                      ? t('flow.pauseAutomaticSteps')
                      : t('flow.autoplay')
                  }
                  aria-pressed={playing}
                  onClick={() => {
                    if (step === last) onStep(0)
                    setPlaying((v) => !v)
                  }}
                >
                  <span className={learnClass('auto-label')}>
                    {playing ? t('flow.stop') : t('flow.auto')}
                  </span>
                </button>
                <button
                  type="button"
                  aria-label={
                    zoom ? t('flow.fitWholeDiagram') : t('flow.enlargeDiagram')
                  }
                  aria-expanded={zoom}
                  onClick={() => setZoom((v) => !v)}
                >
                  {zoom ? <Minimize size={15} /> : <Expand size={15} />}
                </button>
              </div>
              <div
                className={learnClass(
                  `flow-controls ${!visible ? 'max-[780px]:hidden' : ''}`
                )}
              >
                <button
                  className={learnClass('secondary')}
                  type="button"
                  disabled={step === 0}
                  onClick={() => move(step - 1)}
                >
                  {t('flow.back')}
                </button>
                <button
                  className={learnClass('primary')}
                  type="button"
                  disabled={step === last}
                  onClick={() => move(step + 1)}
                >
                  {step === last
                    ? t('flow.endFlow')
                    : t(
                        'flow.nextNamedStep',
                        labels?.[step + 1] || t('flow.currentStep', step + 2)
                      )}
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className={learnClass('scene-guide')}>
          <div className={hideCaption ? 'sr-only' : learnClass('scene-active-caption')}>
            <span>{definition.nodes[frame.active]?.[0]}</span>
            <strong>{frame.payload}</strong>
            <p>{frame.detail}</p>
          </div>
          <div
            className={learnClass('flow-narration')}
            role="status"
            aria-live={playing ? 'off' : 'polite'}
          >
            <h4>{frame.title}</h4>
            <p>{frame.body}</p>
          </div>
        </div>
      </div>
      <StepStrip
        labels={labels ?? definition.frames.map((f) => f.title)}
        current={step}
        onChange={move}
      />
      <p className={learnClass('flow-note')}>{definition.note}</p>
    </section>
  )
}
