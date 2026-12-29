import { demoButton } from './lab-ui'
import { NativeSelect } from '@/components/ui/native-select'
import { scenarios } from './scenarios'
import { useState } from 'react'
import { Check, ChevronLeft, ChevronRight, Minus, Plus } from 'lucide-react'
import type { Reading } from './experiment'

export type Controls = {
  name: string
  zh: boolean
  label: string
  readings: Reading[]
  index: number
  select: (i: number) => void
}

const button = demoButton + ' inline-flex items-center justify-center gap-1'
const format = (n: number) => Number(n.toFixed(6)).toLocaleString('en-US', { maximumFractionDigits: 6 })

function Totals({ row }: { row: Reading }) {
  return (
    <dl className="grid grid-cols-2 gap-3">
      {row.bars.map(([label, n], i) => (
        <div key={label} className="min-w-0">
          <dt className="text-sm text-muted-foreground">{label}</dt>
          <dd className={'text-base font-semibold tabular-nums ' + (i ? '' : 'text-primary')}>{format(n)}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Curve({ readings, index, select, label }: Controls) {
  const max = Math.max(...readings.flatMap((row) => row.bars.map(([, n]) => n)))
  const x = (i: number) => 8 + (304 * i) / (readings.length - 1)
  const y = (i: number, k: number) => 112 - (102 * readings[i].bars[k][1]) / max
  return (
    <>
      <div className="mx-auto max-w-[480px] rounded-lg bg-muted/50 p-2">
        <svg viewBox="0 0 320 120" className="w-full" aria-hidden>
          {[10, 61, 112].map((v) => (
            <path key={v} d={`M8 ${v}h304`} className="stroke-border" />
          ))}
          <path d={`M${x(index)} 6V112`} stroke="currentColor" opacity=".45" />
          {[1, 0].map((k) => (
            <g key={k} className={k ? 'text-foreground' : 'text-primary'}>
              <polyline
                points={readings.map((_, i) => x(i) + ',' + y(i, k)).join(' ')}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeDasharray={k ? '5 3' : undefined}
              />
              <circle cx={x(index)} cy={y(index, k)} r={k ? 5 : 3.5} fill="currentColor" />
            </g>
          ))}
        </svg>
        <div className="flex justify-between text-xs tabular-nums">
          <span>{readings[0].input}</span>
          <span>{readings.at(-1)?.input}</span>
        </div>
      </div>
      <div className="flex justify-between gap-2">
        <label htmlFor="experiment-input">{label}</label>
        <strong>{readings[index].input}</strong>
      </div>
      <input
        id="experiment-input"
        className="block h-8 max-[780px]:h-10 w-full cursor-pointer accent-primary"
        type="range"
        min={0}
        max={readings.length - 1}
        value={index}
        aria-valuetext={readings[index].input}
        onChange={(e) => select(e.target.valueAsNumber)}
      />
      <dl className="space-y-2">
        {readings[index].bars.map(([key, n], i) => (
          <div key={key} className="flex items-center gap-2 text-sm">
            <span
              className={
                i
                  ? 'w-5 shrink-0 border-t-2 border-dashed border-foreground'
                  : 'w-5 shrink-0 border-t-2 border-primary'
              }
            />
            <dt>{key}</dt>
            <dd className="ml-auto font-mono">{format(n)}</dd>
          </div>
        ))}
      </dl>
    </>
  )
}

export function GasReceipt({ readings, index, select, label, zh }: Controls) {
  const [ran, run] = useState(false)
  const row = readings[index]
  const t = (en: string, cn: string) => (zh ? cn : en)
  const limit = Number(row.input)
  function update(n: number) {
    select(n)
    run(false)
  }
  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor="budget">{label}</label>
        <div className="w-32">
          <NativeSelect
            id="budget"
            className="min-h-8 py-1 font-mono text-xs max-[780px]:min-h-10"
            value={index}
            onChange={(e) => update(Number(e.target.value))}
          >
            {readings.map((r, i) => (
              <option key={i} value={i}>
                {format(Number(r.input))}
              </option>
            ))}
          </NativeSelect>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[51000, 52000, 80000].map((n) => (
          <button
            key={n}
            className={button}
            aria-pressed={n === limit}
            onClick={() => update(readings.findIndex((r) => Number(r.input) === n))}
          >
            {format(n)}
          </button>
        ))}
      </div>
      <button
        className="min-h-8 max-[780px]:min-h-10 w-full rounded-lg text-xs bg-primary px-3 font-medium text-primary-foreground disabled:opacity-60"
        disabled={ran}
        onClick={() => run(true)}
      >
        {ran ? t('Simulation complete', '模拟完成') : t('Simulate transaction', '模拟执行交易')}
      </button>
      <div
        aria-live="polite"
        className="rounded-lg border border-dashed border-border bg-muted/40 p-3 text-sm"
      >
        {ran ? (
          <>
            <strong className="block border-b border-dashed border-border pb-2">
              {limit < 52000
                ? t('Failed · out of gas', '失败 · Gas 耗尽')
                : t('Success · changes saved', '成功 · 状态已更新')}
            </strong>
            {row.bars.map(([key, n]) => (
              <div key={key} className="mt-2 flex justify-between">
                <span>{key}</span>
                <b className="font-mono">{format(n)}</b>
              </div>
            ))}
            <p className="mt-3">{row.note}</p>
          </>
        ) : (
          t('Choose a limit and run the call to see its receipt.', '选择上限并执行调用，查看模拟回执。')
        )}
      </div>
    </>
  )
}

export function ToggleSet({ name, index, select, readings, zh, label }: Controls) {
  const sign = name === 'SignatureThreshold'
  const size = sign ? 3 : 8
  const [off, setOff] = useState<number[]>(() => Array.from({ length: index }, (_, i) => size - i - 1))
  return (
    <>
      <div className={sign ? 'grid grid-cols-3 gap-2' : 'grid grid-cols-4 gap-2'}>
        {Array.from({ length: size }, (_, i) => {
          const active = !off.includes(i)
          return (
            <button
              key={i}
              className={button + ' flex-col py-1.5'}
              aria-pressed={active}
              onClick={() => {
                const next = active ? [...off, i] : off.filter((n) => n !== i)
                setOff(next)
                select(next.length)
              }}
            >
              <span className="font-mono text-base">{sign ? 'ABC'[i] : i + 1}</span>
              {active ? <Check size={18} /> : <Minus size={18} />}
              {sign
                ? active
                  ? zh
                    ? '已签名'
                    : 'Signed'
                  : zh
                    ? '离线'
                    : 'Offline'
                : active
                  ? zh
                    ? '出块'
                    : 'Block'
                  : zh
                    ? '空缺'
                    : 'Empty'}
            </button>
          )
        })}
      </div>
      <p className="text-sm">
        {label} · {index}
      </p>
      <Totals row={readings[index]} />
    </>
  )
}

export function Order({ name, index, select, zh }: Controls) {
  const shops = name === 'SpendConflict'
  const titles = shops
    ? zh
      ? ['咖啡店', '书店']
      : ['Café', 'Bookshop']
    : zh
      ? ['订单 A', '订单 B']
      : ['Order A', 'Order B']
  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        {titles.map((title, i) => (
          <button
            key={title}
            className={button + ' flex-col py-2'}
            aria-pressed={i === index}
            onClick={() => select(i)}
          >
            <span className="text-base">{title}</span>
            {zh ? '优先处理' : 'Process first'}
          </button>
        ))}
      </div>
      <ol className="rounded-lg bg-muted/50 px-3">
        {[index, 1 - index].map((i, j) => (
          <li
            key={i}
            className="flex flex-wrap items-center justify-between gap-2 py-1.5 text-sm first:border-b first:border-border"
          >
            <span>
              {j + 1}. {titles[i]}
            </span>
            <strong>
              {j
                ? zh
                  ? '失败'
                  : 'Rejected'
                : shops
                  ? zh
                    ? '收到 10'
                    : 'Received 10'
                  : zh
                    ? '获得最后一张票'
                    : 'Gets last ticket'}
            </strong>
          </li>
        ))}
      </ol>
    </>
  )
}

export function Steps({ name, index, select, readings, zh, label }: Controls) {
  const t = (en: string, cn: string) => (zh ? cn : en)
  const stages: Record<string, string[]> = {
    Relay: zh
      ? ['起点', '锁定', '传递证明', '验证并铸造']
      : ['Start', 'Lock', 'Relay proof', 'Verify & mint'],
    TicketHistory: zh ? ['小林', '小博', '小梅'] : ['Lin', 'Bo', 'Mei'],
    NextNonce: ['7', '8', '9', '10'],
    RowsAvailable: ['—', '+10', '+8', '+11'],
  }
  const row = readings[index],
    last = readings.length - 1
  const blocks = name === 'ConfirmationCount' || name === 'BlockSubsidy'
  const values = stages[name] ?? readings.map((r) => r.input)
  return (
    <>
      <div className="flex flex-wrap justify-between gap-2 text-sm">
        <span>{label}</span>
        <strong>{row.input}</strong>
      </div>
      {name === 'DisputeSteps' ? (
        <div className="grid grid-cols-8 gap-1" aria-hidden>
          {Array.from({ length: 64 }, (_, i) => (
            <span
              key={i}
              className={i < row.bars[0][1] ? 'h-3 rounded-sm bg-primary' : 'h-3 rounded-sm bg-muted'}
            />
          ))}
        </div>
      ) : (
        <div className={blocks ? 'grid grid-cols-3 gap-1 sm:flex' : 'flex flex-wrap gap-1'}>
          {values.map((value, i) => (
            <button
              key={i}
              className={
                button +
                ' min-w-0 flex-1 flex-col py-2 ' +
                (name === 'ConfirmationCount' && i > index ? 'bg-primary/10' : '')
              }
              aria-pressed={index === i}
              onClick={() => select(i)}
            >
              {value}
              {name === 'NextNonce' && (
                <span className="text-xs">
                  {i < index ? t('Used', '已用') : i === index ? t('Next', '当前') : t('Wait', '等待')}
                </span>
              )}
              {name === 'ConfirmationCount' && (
                <span className="text-xs">{i < index ? '—' : i - index + 1}</span>
              )}
            </button>
          ))}
        </div>
      )}
      {name === 'Relay' && (
        <p className="rounded-lg bg-muted p-3 text-center text-sm">
          {
            [
              t('10 available on A', 'A 链可用 10 枚'),
              t('A locks the deposit. B has no proof yet.', 'A 链已锁仓，B 链尚未收到证明。'),
              t('Proof delivered. B still needs to verify it.', '证明已送达，等待 B 链验证。'),
              t('B accepts the proof and issues 10 tokens.', 'B 链接受证明并铸造 10 枚代币。'),
            ][index]
          }
        </p>
      )}
      {name === 'ConfirmationCount' && (
        <p className="text-xs">
          {t(
            'Select the payment block. The number below each height counts confirmations up to that block.',
            '选择付款所在区块。高度下方的数字表示截至该块的确认数。'
          )}
        </p>
      )}
      {!blocks && (
        <div className="flex justify-between gap-2">
          <button className={button} disabled={!index} onClick={() => select(index - 1)}>
            <ChevronLeft size={16} />
            {t('Back', '上一步')}
          </button>
          <button className={button} disabled={index === last} onClick={() => select(index + 1)}>
            {name === 'DisputeSteps'
              ? t('Keep half', '保留一半')
              : name === 'NextNonce'
                ? t('Execute next', '执行下一笔')
                : t('Next step', '下一步')}
            <ChevronRight size={16} />
          </button>
        </div>
      )}
      <Totals row={row} />
    </>
  )
}

function Counter({ index, readings, select, label, zh }: Controls) {
  return (
    <div className="flex items-center justify-between gap-2">
      <button
        className={button + ' w-8 shrink-0 max-[780px]:w-10'}
        aria-label={zh ? '减少' : 'Decrease'}
        disabled={index === 0}
        onClick={() => select(index - 1)}
      >
        <Minus size={16} />
      </button>
      <span className="text-center text-sm">
        {label}
        <strong className="block text-base tabular-nums">{readings[index].input}</strong>
      </span>
      <button
        className={button + ' w-8 shrink-0 max-[780px]:w-10'}
        aria-label={zh ? '增加' : 'Increase'}
        disabled={index === readings.length - 1}
        onClick={() => select(index + 1)}
      >
        <Plus size={16} />
      </button>
    </div>
  )
}

export function Votes(props: Controls) {
  const { index, readings, zh, name } = props
  const row = readings[index],
    n = Number(row.input)
  return (
    <>
      <Counter {...props} />
      {name === 'VoteOverlap' ? (
        <div className="grid grid-cols-5 items-center gap-2 text-center text-sm">
          <span />
          {['A', 'B', 'C', 'D'].map((v) => (
            <strong key={v}>{v}</strong>
          ))}
          {[0, 1].map((k) => (
            <div className="contents" key={k}>
              <span>
                {zh ? '组' : 'Set'} {k + 1}
              </span>
              {[0, 1, 2, 3].map((i) => {
                const shared = i < n && i >= 4 - n
                const signed = k ? i >= 4 - n : i < n
                return (
                  <span
                    key={i}
                    className={
                      'rounded-md py-3 ' + (shared ? 'bg-primary text-primary-foreground' : 'bg-muted')
                    }
                  >
                    {signed ? (shared ? (zh ? '重叠' : 'Both') : '✓') : '—'}
                  </span>
                )
              })}
            </div>
          ))}
        </div>
      ) : (
        <div>
          <div className="grid grid-cols-10 gap-1 sm:grid-cols-20" aria-hidden>
            {Array.from({ length: 110 }, (_, i) => (
              <span
                key={i}
                className={
                  'h-2 rounded-sm ' +
                  (i < 60
                    ? 'bg-primary'
                    : i < 90
                      ? 'bg-foreground/60'
                      : i < 90 + n
                        ? 'border border-primary'
                        : 'bg-muted')
                }
              />
            ))}
          </div>
          <p className="mt-2 text-xs">
            {zh ? '赞成 60 · 反对 30 · 空心框为弃权票' : '60 for · 30 against · outlined seats abstain'}
          </p>
        </div>
      )}
      <Totals row={row} />
    </>
  )
}

export function Allocation(props: Controls) {
  const { index, readings, select, label } = props
  const row = readings[index],
    total = row.bars[0][1] + row.bars[1][1]
  return (
    <>
      <div className="flex items-center justify-center gap-3">
        <svg width="104" height="104" viewBox="0 0 100 100" className="shrink-0" aria-hidden>
          <circle cx="50" cy="50" r="40" fill="none" className="stroke-foreground/40" strokeWidth="12" />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            className="stroke-primary"
            strokeWidth="12"
            pathLength="100"
            strokeDasharray={(100 * row.bars[0][1]) / total + ' 100'}
            transform="rotate(-90 50 50)"
          />
          <text x="50" y="54" textAnchor="middle" fontSize="13" fill="currentColor">
            {format(total)}
          </text>
        </svg>
        <dl className="space-y-2 text-sm">
          {row.bars.map(([key, n], i) => (
            <div key={key} className={i ? '' : 'text-primary'}>
              <dt>{key}</dt>
              <dd className="font-mono text-base">{format(n)}</dd>
            </div>
          ))}
        </dl>
      </div>
      <label htmlFor="allocation" className="block text-sm">
        {label}
      </label>
      <NativeSelect
        className="min-h-8 py-1 text-xs tabular-nums max-[780px]:min-h-10"
        id="allocation"
        value={index}
        onChange={(e) => select(Number(e.target.value))}
      >
        {readings.map((r, i) => (
          <option key={i} value={i}>
            {r.input}
          </option>
        ))}
      </NativeSelect>
    </>
  )
}

export const presentations: Record<string, (props: Controls) => React.JSX.Element> = {
  ...scenarios,
  FuelBudget: GasReceipt,
  SignatureThreshold: ToggleSet,
  SlotClock: ToggleSet,
  TransactionOrder: Order,
  SpendConflict: Order,
  Relay: Steps,
  NextNonce: Steps,
  TicketHistory: Steps,
  RowsAvailable: Steps,
  DisputeSteps: Steps,
  ConfirmationCount: Steps,
  BlockSubsidy: Steps,
  VoteOverlap: Votes,
  VoteQuorum: Votes,
  VotingPower: Allocation,
  ChangeOutput: Allocation,
  Unlock: Allocation,
  ChannelBalance: Allocation,
  ReserveSwap: Allocation,
  PoolDepth: Curve,
  PoolReturns: Curve,
  BatchCost: Curve,
  CompoundInterest: Curve,
  SaleDepth: Curve,
  MiningShare: Curve,
  RewardShare: Curve,
  Throughput: Curve,
  PriceWindow: Curve,
  StakeWeight: Curve,
  FeeDensity: Curve,
  LiquidationThreshold: Curve,
  FeeCap: Curve,
  Backing: Curve,
  PoolDilution: Curve,
}
