import { useLearnLocale } from '../learn-locale'
import { useId, type ReactNode } from 'react'
import type { Demonstration } from '@/data/learn/lesson-types'
import { healthFactor, swapResult } from '@/lib/learn/demonstration'
import { Packet } from './primitives'
function lines(value: string, max = 25) {
  if (/\p{Script=Han}/u.test(value)) {
    const charactersPerLine = Math.floor(max * 0.6)
    return Array.from(
      { length: Math.ceil(value.length / charactersPerLine) },
      (_, i) => value.slice(i * charactersPerLine, (i + 1) * charactersPerLine)
    )
  }
  const result: string[] = []
  for (const word of value.split(' ')) {
    const previous = result[result.length - 1]
    if (previous && previous.length + word.length + 1 <= max)
      result[result.length - 1] += ` ${word}`
    else result.push(word)
  }
  return result
}
function Label({
  x,
  y,
  text,
  large = false,
  center = false,
  maxChars,
}: {
  x: number
  y: number
  text: string
  large?: boolean
  center?: boolean
  maxChars?: number
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={center ? 'middle' : 'start'}
      className={
        large
          ? 'fill-foreground text-[18px] font-medium'
          : 'fill-muted-foreground text-[14px]'
      }
    >
      {lines(text, maxChars ?? (large ? 23 : 27))
        .slice(0, 3)
        .map((line, i) => (
          <tspan x={x} dy={i ? 21 : 0} key={i}>
            {line}
          </tspan>
        ))}
    </text>
  )
}
function Panel({
  x,
  y,
  label,
  value,
  active = false,
  width = 244,
}: {
  x: number
  y: number
  label: string
  value: string
  active?: boolean
  width?: number
}) {
  return (
    <g className="transition-colors duration-500 motion-reduce:transition-none">
      <rect
        x={x}
        y={y}
        width={width}
        height={108}
        rx={12}
        className={
          active
            ? 'fill-accent stroke-primary [stroke-width:1.5]'
            : 'fill-card stroke-border [stroke-width:1]'
        }
      />
      <Label x={x + 16} y={y + 27} text={label} />
      <Label x={x + 16} y={y + 58} text={value} large />
    </g>
  )
}
export function MechanismDiagram({
  demo,
  step,
  input,
  reducedMotion,
}: {
  demo: Demonstration
  step: number
  input: number
  reducedMotion: boolean
}) {
  const { t } = useLearnLocale()
  const id = useId().replace(/:/g, ''),
    frame = demo.stages[step],
    v = frame.values,
    l = demo.labels
  const path =
    demo.kind === 'bridge'
      ? 'M150 170 C250 85 350 85 450 170'
      : demo.kind === 'chain'
        ? 'M95 165 H505'
        : demo.kind === 'order'
          ? 'M60 85 V295'
          : 'M150 110 C300 110 300 260 450 260'
  const route = (
    <path
      d={path}
      className="fill-none stroke-primary/60 [stroke-width:2]"
      strokeDasharray={step === 0 ? '5 7' : undefined}
    />
  )
  let drawing: ReactNode
  switch (demo.kind) {
    case 'chain':
      drawing = (
        <>
          <Label x={28} y={32} maxChars={72} text={t('diagram.committedHistory')} />
          {route}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect
                x={28 + i * 188}
                y={72}
                width={168}
                height={160}
                rx={12}
                className={
                  i === Math.min(step, 2)
                    ? 'fill-accent stroke-primary'
                    : 'fill-card stroke-border'
                }
              />
              <Label x={44 + i * 188} y={101} text={l[i]} />
              <Label x={44 + i * 188} y={137} text={v[i]} large />
              <path
                d={`M${44 + i * 188} 207 h32 m6 0 h16 m6 0 h25`}
                className="stroke-primary/50 [stroke-width:3]"
              />
            </g>
          ))}
          <Panel
            x={28}
            y={251}
            width={544}
            label={l[3]}
            value={v[3]}
            active={step === 3}
          />
        </>
      )
      break
    case 'network':
      drawing = (
        <>
          <Label
            x={28}
            y={32}
            maxChars={72}
            text={t('diagram.independentParticipantsDefinedWeight')}
          />
          {[110, 300, 490].map((x, i) => (
            <g key={x}>
              <path
                d={`M300 94 L${x} 196`}
                className="stroke-border [stroke-width:2]"
              />
              <circle
                cx={x}
                cy={196}
                r={35}
                className={
                  step > 0 && i < 2
                    ? 'fill-accent stroke-primary'
                    : 'fill-card stroke-border'
                }
              />
              <path
                d={`m${x - 11} 195 8 8 15-17`}
                className="fill-none stroke-primary [stroke-width:2]"
                opacity={step > 0 && i < 2 ? 1 : 0.2}
              />
            </g>
          ))}
          <rect
            x={184}
            y={48}
            width={232}
            height={80}
            rx={12}
            className="fill-card stroke-border"
          />
          <Label x={300} y={77} text={l[0]} center />
          <Label x={300} y={104} text={v[0]} center large />
          <Label x={110} y={254} text={v[1]} center />
          <Label x={490} y={254} text={v[2]} center />
          <rect
            x={28}
            y={286}
            width={544}
            height={65}
            rx={12}
            className="fill-accent stroke-primary/40"
          />
          <Label x={300} y={312} text={l[3]} center />
          <Label x={300} y={339} text={v[3]} large center />
        </>
      )
      break
    case 'pool': {
      const r = swapResult(input),
        done = step >= 2,
        px = done ? r.x : 100,
        py = done ? r.y : 1000
      const curve = Array.from({ length: 70 }, (_, i) => {
        const x = 70 + i * 2
        return `${i ? 'L' : 'M'}${40 + (x - 70) * 1.4},${310 - (100000 / x - 400) * 0.21}`
      }).join(' ')
      drawing = (
        <>
          <Label
            x={28}
            y={32}
            maxChars={72}
            text={t('diagram.constantProductXY100')}
          />
          <path
            d="M40 65 V310 H265"
            className="fill-none stroke-border [stroke-width:2]"
          />
          <path
            d={curve}
            className="fill-none stroke-primary [stroke-width:3]"
          />
          <circle
            cx={40 + (px - 70) * 1.4}
            cy={310 - (py - 400) * 0.21}
            r={7}
            className="fill-primary transition-all duration-700 motion-reduce:transition-none"
          />
          <Label x={45} y={58} text={t('diagram.yReserve')} />
          <Label x={182} y={340} text={t('diagram.xReserve')} />
          <Panel x={302} y={52} label={l[0]} value={v[0]} active={done} />
          <Panel x={302} y={174} label={l[1]} value={v[1]} active={done} />
          <Label x={310} y={313} text={l[2]} />
          <Label x={310} y={342} text={v[2]} large />
        </>
      )
      break
    }
    case 'collateral': {
      const c = step >= 2 ? input : 1000,
        h = healthFactor(c),
        bar = Math.min(250, (c / 1500) * 250)
      drawing = (
        <>
          <Label
            x={28}
            y={32}
            maxChars={72}
            text={t('diagram.collateralBufferFictionalThreshold')}
          />
          <Label x={38} y={74} text={t('diagram.collateral')} />
          <rect
            x={38}
            y={92}
            width={250}
            height={40}
            rx={8}
            className="fill-muted"
          />
          <rect
            x={38}
            y={92}
            width={bar}
            height={40}
            rx={8}
            className="fill-primary/75 transition-all duration-700 motion-reduce:transition-none"
          />
          <Label x={38} y={164} text={v[0]} large />
          <Label x={38} y={215} text={t('diagram.debtRemains')} />
          <rect
            x={38}
            y={235}
            width={83}
            height={40}
            rx={8}
            className="fill-feedback-warning/70"
          />
          <Label x={38} y={309} text={v[1]} large />
          <Panel
            x={315}
            y={66}
            label={t('diagram.healthFactor')}
            value={h.toFixed(2)}
            active
          />
          <path d="M333 218 H543" className="stroke-border [stroke-width:12]" />
          <path
            d={`M333 218 H${333 + (Math.min(h, 2) / 2) * 210}`}
            className={
              h < 1
                ? 'stroke-destructive [stroke-width:12]'
                : 'stroke-feedback-success [stroke-width:12]'
            }
          />
          <path
            d="M438 200 V238"
            className="stroke-foreground [stroke-width:2]"
          />
          <Label x={438} y={262} text={t('diagram.liquidationThreshold')} center />
          <Label
            x={333}
            y={308}
            text={h < 1 ? t('shared.eligibleLiquidation') : t('diagram.aboveThreshold')}
            large
          />
        </>
      )
      break
    }
    case 'bridge':
      drawing = (
        <>
          <rect
            x={18}
            y={20}
            width={270}
            height={334}
            rx={14}
            className="fill-muted/50 stroke-border"
          />
          <rect
            x={312}
            y={20}
            width={270}
            height={334}
            rx={14}
            className="fill-muted/50 stroke-border"
          />
          <Label x={38} y={49} text={t('diagram.sourceFirstRecord')} />
          <Label x={330} y={49} text={t('diagram.destinationSecondRecord')} />
          {route}
          <Panel x={30} y={70} label={l[0]} value={v[0]} active={step === 0} />
          <Panel x={30} y={228} label={l[1]} value={v[1]} active={step === 1} />
          <Panel x={326} y={70} label={l[2]} value={v[2]} active={step === 2} />
          <Panel
            x={326}
            y={228}
            label={l[3]}
            value={v[3]}
            active={step === 3}
          />
        </>
      )
      break
    case 'order':
      drawing = (
        <>
          <Label
            x={28}
            y={32}
            maxChars={72}
            text={t('diagram.executionOrderChangesContext')}
          />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <circle
                cx={47}
                cy={89 + i * 77}
                r={17}
                className="fill-accent stroke-primary"
              />
              <Label x={47} y={95 + i * 77} text={String(i + 1)} center />
              <rect
                x={80}
                y={57 + i * 77}
                width={492}
                height={65}
                rx={10}
                className={
                  i === 1 && step > 1
                    ? 'fill-accent stroke-primary'
                    : 'fill-card stroke-border'
                }
              />
              <Label x={96} y={81 + i * 77} text={l[i]} />
              <Label x={310} y={95 + i * 77} text={v[i]} large />
            </g>
          ))}
          <Label x={30} y={322} text={l[3]} />
          <Label x={250} y={337} text={v[3]} large />
        </>
      )
      break
    case 'document':
      drawing = (
        <>
          <path
            d="M38 40 H258 L288 70 V330 H38 Z"
            className="fill-card stroke-border"
          />
          <path d="M258 40 V70 H288" className="fill-none stroke-border" />
          <Label x={57} y={80} text={t('diagram.exactRequestRecord')} />
          <Label x={57} y={127} text={l[0]} />
          <Label x={57} y={158} text={v[0]} large />
          <path d="M57 192 H264" className="stroke-border" />
          <Label x={57} y={224} text={l[1]} />
          <Label x={57} y={255} text={v[1]} large />
          <Panel x={326} y={65} label={l[2]} value={v[2]} active={step >= 1} />
          <Panel x={326} y={218} label={l[3]} value={v[3]} active={step >= 2} />
        </>
      )
      break
    case 'identity':
      drawing = (
        <>
          <path
            d="M30 46 H245 L267 68 V268 H30Z"
            className="fill-card stroke-primary/50"
          />
          <Label x={48} y={82} text={t('diagram.claimMaterial')} />
          <Label x={48} y={125} text={l[0]} />
          <Label x={48} y={159} text={v[0]} large />
          <circle
            cx={220}
            cy={230}
            r={18}
            className="fill-accent stroke-primary"
          />
          <path
            d="m210 230 7 7 13-16"
            className="fill-none stroke-primary [stroke-width:2]"
          />
          <Panel x={320} y={46} label={l[1]} value={v[1]} active={step === 1} />
          <Panel x={320} y={171} label={l[2]} value={v[2]} active={step >= 2} />
          <Label x={30} y={312} text={l[3]} />
          <Label x={250} y={337} text={v[3]} large />
        </>
      )
      break
    case 'execution':
      drawing = (
        <>
          <Label
            x={28}
            y={32}
            maxChars={72}
            text={t('diagram.requestChecksState')}
          />
          <path
            d="M115 154 H485"
            className="stroke-primary/50 [stroke-width:2]"
          />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect
                x={24 + i * 191}
                y={74}
                width={170}
                height={151}
                rx={12}
                className={
                  i === Math.min(step, 2)
                    ? 'fill-accent stroke-primary'
                    : 'fill-card stroke-border'
                }
              />
              <Label x={39 + i * 191} y={103} text={l[i]} />
              <Label x={39 + i * 191} y={141} text={v[i]} large />
            </g>
          ))}
          <Panel
            x={28}
            y={250}
            width={544}
            label={l[3]}
            value={v[3]}
            active={step === 3}
          />
        </>
      )
      break
    case 'allocation':
      drawing = (
        <>
          <Label
            x={28}
            y={32}
            maxChars={72}
            text={t('diagram.separateQuantityPriceResult')}
          />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect
                x={28}
                y={52 + i * 75}
                width={544}
                height={63}
                rx={10}
                className={
                  i === step
                    ? 'fill-accent stroke-primary'
                    : 'fill-card stroke-border'
                }
              />
              <Label x={44} y={78 + i * 75} text={l[i]} />
              <Label x={303} y={88 + i * 75} text={v[i]} large />
            </g>
          ))}
        </>
      )
      break
    case 'dependencies':
      drawing = (
        <>
          <Label
            x={28}
            y={32}
            maxChars={72}
            text={t('diagram.traceDependencyThenFailure')}
          />
          <path
            d="M150 130 V205 H450 V250 M450 130 V250"
            className="fill-none stroke-primary/50 [stroke-width:2]"
          />
          <Panel x={28} y={55} label={l[0]} value={v[0]} active={step === 0} />
          <Panel x={328} y={55} label={l[1]} value={v[1]} active={step === 1} />
          <Panel x={28} y={245} label={l[2]} value={v[2]} active={step === 2} />
          <Panel
            x={328}
            y={245}
            label={l[3]}
            value={v[3]}
            active={step === 3}
          />
        </>
      )
      break
    default:
      drawing = (
        <>
          <Label
            x={28}
            y={32}
            maxChars={72}
            text={t('diagram.relatedRecordsDistinctAuthorities')}
          />
          {route}
          <Panel x={28} y={58} label={l[0]} value={v[0]} active={step === 0} />
          <Panel x={328} y={58} label={l[1]} value={v[1]} active={step === 1} />
          <Panel x={28} y={242} label={l[2]} value={v[2]} active={step === 2} />
          <Panel
            x={328}
            y={242}
            label={l[3]}
            value={v[3]}
            active={step === 3}
          />
        </>
      )
  }
  return (
    <g data-mechanism={demo.kind}>
      <defs>
        <clipPath id={`clip-${id}`}>
          <rect width={600} height={370} />
        </clipPath>
      </defs>
      <g clipPath={`url(#clip-${id})`}>
        {drawing}
        {step > 0 &&
          !reducedMotion &&
          ['bridge', 'ledger', 'dependencies'].includes(demo.kind) && (
            <Packet
              path={path}
              green={step === 3}
              reducedMotion={reducedMotion}
            />
          )}
      </g>
    </g>
  )
}
