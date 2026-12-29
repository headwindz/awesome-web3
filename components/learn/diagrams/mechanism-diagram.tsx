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
          ? 'fill-foreground text-[16px] font-medium'
          : 'fill-muted-foreground text-[14px]'
      }
    >
      {lines(text, maxChars ?? (large ? 29 : 30))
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
        height={62}
        rx={12}
        className={
          active
            ? 'fill-accent stroke-primary [stroke-width:1.5]'
            : 'fill-card stroke-border [stroke-width:1]'
        }
      />
      <Label x={x + 16} y={y + 22} text={label} />
      <Label x={x + 16} y={y + 46} text={value} large maxChars={width > 300 ? 60 : 36} />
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
      ? 'M150 75 C250 28 350 28 450 75'
      : demo.kind === 'chain'
        ? 'M95 80 H505'
        : demo.kind === 'order'
          ? 'M60 85 V295'
          : 'M150 71 C300 71 300 157 450 157'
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
          <Label x={28} y={24} maxChars={72} text={t('diagram.committedHistory')} />
          {route}
          {[0, 1, 2].map((i) => (
            <g key={i} className="[&>text]:text-[14px]">
              <rect
                x={28 + i * 188}
                y={36}
                width={168}
                height={82}
                rx={12}
                className={
                  i === Math.min(step, 2)
                    ? 'fill-accent stroke-primary'
                    : 'fill-card stroke-border'
                }
              />
              <Label x={38 + i * 188} y={58} text={l[i]} />
              <Label x={38 + i * 188} y={83} text={v[i]} large />
              <path
                d={`M${38 + i * 188} 104 h32 m6 0 h16 m6 0 h25`}
                className="stroke-primary/50 [stroke-width:3]"
              />
            </g>
          ))}
          <Panel
            x={28}
            y={128}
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
            y={22}
            maxChars={72}
            text={t('diagram.independentParticipantsDefinedWeight')}
          />
          {[110, 300, 490].map((x, i) => (
            <g key={x}>
              <path
                d={`M300 62 L${x} 102`}
                className="stroke-border [stroke-width:2]"
              />
              <circle
                cx={x}
                cy={102}
                r={14}
                className={
                  step > 0 && i < 2
                    ? 'fill-accent stroke-primary'
                    : 'fill-card stroke-border'
                }
              />
              <path
                d={`m${x - 11} 101 8 8 15-17`}
                className="fill-none stroke-primary [stroke-width:2]"
                opacity={step > 0 && i < 2 ? 1 : 0.2}
              />
            </g>
          ))}
          <rect
            x={184}
            y={30}
            width={232}
            height={49}
            rx={12}
            className="fill-card stroke-border"
          />
          <Label x={300} y={48} text={l[0]} center />
          <Label x={300} y={69} text={v[0]} center large />
          <Label x={110} y={134} text={v[1]} center />
          <Label x={490} y={134} text={v[2]} center />
          <rect
            x={28}
            y={143}
            width={544}
            height={51}
            rx={12}
            className="fill-accent stroke-primary/40"
          />
          <Label x={300} y={162} text={l[3]} center />
          <Label x={300} y={184} text={v[3]} large center />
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
        return `${i ? 'L' : 'M'}${40 + (x - 70) * 1.4},${166 - (100000 / x - 400) * 0.11}`
      }).join(' ')
      drawing = (
        <>
          <Label
            x={28}
            y={21}
            maxChars={72}
            text={t('diagram.constantProductXY100')}
          />
          <path
            d="M40 48 V166 H265"
            className="fill-none stroke-border [stroke-width:2]"
          />
          <path
            d={curve}
            className="fill-none stroke-primary [stroke-width:3]"
          />
          <circle
            cx={40 + (px - 70) * 1.4}
            cy={166 - (py - 400) * 0.11}
            r={7}
            className="fill-primary transition-all duration-700 motion-reduce:transition-none"
          />
          <Label x={45} y={42} text={t('diagram.yReserve')} />
          <Label x={182} y={188} text={t('diagram.xReserve')} />
          <Panel x={302} y={30} label={l[0]} value={v[0]} active={done} />
          <Panel x={302} y={99} label={l[1]} value={v[1]} active={done} />
          <Label x={310} y={184} text={l[2]} />
          <Label x={415} y={184} text={v[2]} large />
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
            y={23}
            maxChars={72}
            text={t('diagram.collateralBufferFictionalThreshold')}
          />
          <Label x={38} y={47} text={t('diagram.collateral')} />
          <rect
            x={38}
            y={56}
            width={250}
            height={20}
            rx={8}
            className="fill-muted"
          />
          <rect
            x={38}
            y={56}
            width={bar}
            height={20}
            rx={8}
            className="fill-primary/75 transition-all duration-700 motion-reduce:transition-none"
          />
          <Label x={38} y={96} text={v[0]} large />
          <Label x={38} y={124} text={t('diagram.debtRemains')} />
          <rect
            x={38}
            y={133}
            width={83}
            height={20}
            rx={8}
            className="fill-feedback-warning/70"
          />
          <Label x={38} y={175} text={v[1]} large />
          <Panel
            x={315}
            y={35}
            label={t('diagram.healthFactor')}
            value={h.toFixed(2)}
            active
          />
          <path d="M333 116 H543" className="stroke-border [stroke-width:12]" />
          <path
            d={`M333 116 H${333 + (Math.min(h, 2) / 2) * 210}`}
            className={
              h < 1
                ? 'stroke-destructive [stroke-width:12]'
                : 'stroke-feedback-success [stroke-width:12]'
            }
          />
          <path
            d="M438 104 V128"
            className="stroke-foreground [stroke-width:2]"
          />
          <Label x={438} y={151} text={t('diagram.liquidationThreshold')} center />
          <Label
            x={333}
            y={177}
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
            y={8}
            width={270}
            height={184}
            rx={14}
            className="fill-muted/50 stroke-border"
          />
          <rect
            x={312}
            y={8}
            width={270}
            height={184}
            rx={14}
            className="fill-muted/50 stroke-border"
          />
          <Label x={38} y={30} text={t('diagram.sourceFirstRecord')} />
          <Label x={330} y={30} text={t('diagram.destinationSecondRecord')} />
          {route}
          <Panel x={30} y={40} label={l[0]} value={v[0]} active={step === 0} />
          <Panel x={30} y={120} label={l[1]} value={v[1]} active={step === 1} />
          <Panel x={326} y={40} label={l[2]} value={v[2]} active={step === 2} />
          <Panel
            x={326}
            y={120}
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
            y={23}
            maxChars={72}
            text={t('diagram.executionOrderChangesContext')}
          />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <circle
                cx={47}
                cy={54 + i * 43}
                r={14}
                className="fill-accent stroke-primary"
              />
              <Label x={47} y={59 + i * 43} text={String(i + 1)} center />
              <rect
                x={80}
                y={36 + i * 43}
                width={492}
                height={36}
                rx={10}
                className={
                  i === 1 && step > 1
                    ? 'fill-accent stroke-primary'
                    : 'fill-card stroke-border'
                }
              />
              <Label x={96} y={59 + i * 43} text={l[i]} />
              <Label x={310} y={59 + i * 43} text={v[i]} large />
            </g>
          ))}
          <Label x={30} y={185} text={l[3]} />
          <Label x={250} y={185} text={v[3]} large />
        </>
      )
      break
    case 'document':
      drawing = (
        <>
          <path
            d="M38 12 H258 L288 42 V185 H38 Z"
            className="fill-card stroke-border"
          />
          <path d="M258 40 V70 H288" className="fill-none stroke-border" />
          <Label x={57} y={38} text={t('diagram.exactRequestRecord')} />
          <Label x={57} y={68} text={l[0]} />
          <Label x={57} y={93} text={v[0]} large />
          <path d="M57 192 H264" className="stroke-border" />
          <Label x={57} y={132} text={l[1]} />
          <Label x={57} y={157} text={v[1]} large />
          <Panel x={326} y={18} label={l[2]} value={v[2]} active={step >= 1} />
          <Panel x={326} y={113} label={l[3]} value={v[3]} active={step >= 2} />
        </>
      )
      break
    case 'identity':
      drawing = (
        <>
          <path
            d="M30 15 H245 L267 37 V154 H30Z"
            className="fill-card stroke-primary/50"
          />
          <Label x={48} y={38} text={t('diagram.claimMaterial')} />
          <Label x={48} y={69} text={l[0]} />
          <Label x={48} y={97} text={v[0]} large />
          <circle
            cx={220}
            cy={128}
            r={18}
            className="fill-accent stroke-primary"
          />
          <path
            d="m210 128 7 7 13-16"
            className="fill-none stroke-primary [stroke-width:2]"
          />
          <Panel x={320} y={15} label={l[1]} value={v[1]} active={step === 1} />
          <Panel x={320} y={92} label={l[2]} value={v[2]} active={step >= 2} />
          <Label x={30} y={184} text={l[3]} />
          <Label x={250} y={184} text={v[3]} large />
        </>
      )
      break
    case 'execution':
      drawing = (
        <>
          <Label
            x={28}
            y={24}
            maxChars={72}
            text={t('diagram.requestChecksState')}
          />
          <path
            d="M115 76 H485"
            className="stroke-primary/50 [stroke-width:2]"
          />
          {[0, 1, 2].map((i) => (
            <g key={i} className="[&>text]:text-[14px]">
              <rect
                x={24 + i * 191}
                y={39}
                width={170}
                height={72}
                rx={12}
                className={
                  i === Math.min(step, 2)
                    ? 'fill-accent stroke-primary'
                    : 'fill-card stroke-border'
                }
              />
              <Label x={34 + i * 191} y={64} text={l[i]} />
              <Label x={34 + i * 191} y={89} text={v[i]} large />
            </g>
          ))}
          <Panel
            x={28}
            y={127}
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
            y={23}
            maxChars={72}
            text={t('diagram.separateQuantityPriceResult')}
          />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect
                x={28}
                y={34 + i * 41}
                width={544}
                height={34}
                rx={10}
                className={
                  i === step
                    ? 'fill-accent stroke-primary'
                    : 'fill-card stroke-border'
                }
              />
              <Label x={44} y={56 + i * 41} text={l[i]} />
              <Label x={303} y={56 + i * 41} text={v[i]} large />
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
            y={25}
            maxChars={72}
            text={t('diagram.traceDependencyThenFailure')}
          />
          <path
            d="M150 71 V114 H450 V157 M450 71 V157"
            className="fill-none stroke-primary/50 [stroke-width:2]"
          />
          <Panel x={28} y={40} label={l[0]} value={v[0]} active={step === 0} />
          <Panel x={328} y={40} label={l[1]} value={v[1]} active={step === 1} />
          <Panel x={28} y={126} label={l[2]} value={v[2]} active={step === 2} />
          <Panel
            x={328}
            y={126}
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
            y={25}
            maxChars={72}
            text={t('diagram.relatedRecordsDistinctAuthorities')}
          />
          {route}
          <Panel x={28} y={40} label={l[0]} value={v[0]} active={step === 0} />
          <Panel x={328} y={40} label={l[1]} value={v[1]} active={step === 1} />
          <Panel x={28} y={126} label={l[2]} value={v[2]} active={step === 2} />
          <Panel
            x={328}
            y={126}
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
          <rect width={600} height={200} />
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
