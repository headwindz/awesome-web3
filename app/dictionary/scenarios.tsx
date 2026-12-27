import { useState } from 'react'
import type { Controls } from './experiment-controls'

const choice =
  'min-h-11 rounded-lg border border-border px-2 text-sm tabular-nums hover:bg-muted aria-pressed:border-primary aria-pressed:bg-primary/10 aria-pressed:text-primary focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-40'
const panel = 'rounded-lg bg-muted/50 p-3 text-sm'
const numbers = (length: number) => Array.from({ length }, (_, i) => i)

function Options({ label, readings, select, index }: Controls) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm">{label}</legend>
      <div className="flex flex-wrap gap-1.5">
        {readings.map(({ input }, i) => (
          <button
            key={input}
            className={choice + ' min-w-11 flex-1'}
            aria-pressed={index === i}
            onClick={() => select(i)}
          >
            {input}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

function Adjust({ label, readings, select, index, zh }: Controls) {
  return (
    <div className="flex items-center justify-between gap-2">
      <button
        className={choice + ' w-11 shrink-0'}
        disabled={!index}
        aria-label={zh ? '减少' : 'Decrease'}
        onClick={() => select(index - 1)}
      >
        −
      </button>
      <div className="text-center text-sm">
        {label}
        <strong className="block text-xl tabular-nums">{readings[index].input}</strong>
      </div>
      <button
        className={choice + ' w-11 shrink-0'}
        disabled={index === readings.length - 1}
        aria-label={zh ? '增加' : 'Increase'}
        onClick={() => select(index + 1)}
      >
        +
      </button>
    </div>
  )
}

function Facts({ rows }: { rows: [string, string | number][] }) {
  return (
    <dl aria-live="polite" className={panel + ' divide-y divide-border'}>
      {rows.map(([label, value]) => (
        <div key={label} className="flex flex-wrap justify-between gap-2 py-2">
          <dt>{label}</dt>
          <dd className="text-right font-medium tabular-nums text-primary">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

function state({ zh, index, readings }: Controls) {
  const { input, bars } = readings[index]
  return {
    t: (en: string, cn: string) => (zh ? cn : en),
    n: Number(input),
    input,
    a: bars[0][1],
    b: bars[1][1],
    bars,
  }
}

function Explanation({ children }: { children: string }) {
  return (
    <p aria-live="polite" className="border-t border-border pt-3 text-sm leading-relaxed">
      {children}
    </p>
  )
}

function Trade(p: Controls) {
  const { t, a, b } = state(p)
  const swap = p.name === 'SwapLimit'
  const [submitted, submit] = useState(false)
  const ok = a >= b
  return (
    <>
      <Adjust
        {...p}
        select={(i) => {
          submit(false)
          p.select(i)
        }}
      />
      <Facts
        rows={
          swap
            ? [
                [t('Quoted output', '预计收到'), 200],
                [t('Minimum accepted', '最低接收量'), b],
              ]
            : [
                [t('Borrowed', '借入'), 1000],
                [t('Fee', '费用'), 1],
                [t('Repayment due', '应还'), b],
              ]
        }
      />
      <button
        className={choice + ' w-full bg-primary font-medium text-primary-foreground hover:bg-primary/90'}
        disabled={submitted}
        onClick={() => submit(true)}
      >
        {swap ? t('Simulate swap', '模拟兑换') : t('Run all three steps', '模拟执行三个步骤')}
      </button>
      <div aria-live="polite">
        {submitted &&
          (swap ? (
            <strong>
              {ok
                ? t(`Settled · received ${a} tokens`, `成交 · 收到 ${a} 枚`)
                : t('Reverted · no tokens exchanged', '回滚 · 未兑换代币')}
            </strong>
          ) : (
            <>
              <div className={'flex justify-between gap-1 text-sm ' + (ok ? 'text-primary' : 'line-through')}>
                {[t('Borrow', '借款'), '→', t('Trade', '交易'), '→', t('Repay', '还款')].map((s, i) => (
                  <span key={i}>{s}</span>
                ))}
              </div>
              <p className="mt-2">
                {ok
                  ? t(`Committed · ${a - b} left before network fees`, `已完成 · 扣网络费前剩余 ${a - b}`)
                  : t(`Short by ${b - a}. All three steps roll back.`, `还差 ${b - a}，三个步骤全部回滚。`)}
              </p>
            </>
          ))}
      </div>
      {submitted && <Explanation>{p.readings[p.index].note}</Explanation>}
    </>
  )
}

function Wallet(p: Controls) {
  const { t, a, b } = state(p)
  const [extra, setExtra] = useState(false)
  const [amount, setAmount] = useState(50)
  if (p.name === 'WalletPolicy')
    return (
      <>
        <Adjust {...p} />
        <div className="grid grid-cols-2 gap-2">
          <div className={panel}>{t('Signer A · signed', '签名人 A · 已签')}</div>
          <button className={choice} aria-pressed={extra} onClick={() => setExtra(!extra)}>
            {extra ? t('Remove B’s signature', '移除 B 的签名') : t('Add B’s signature', '添加 B 的签名')}
          </button>
        </div>
        <Facts
          rows={[
            [t('Signatures supplied / required', '已有签名 / 所需签名'), `${a + Number(extra)} / ${b}`],
            [
              t('Policy check', '规则检查'),
              a + Number(extra) >= b ? t('Approved', '通过') : t('Waiting for B', '等待 B 签名'),
            ],
          ]}
        />
      </>
    )
  return (
    <>
      <Adjust {...p} />
      <fieldset>
        <legend className="mb-2 text-sm">{t('Shop requests (tokens)', '商家请求扣款（枚）')}</legend>
        <div className="grid grid-cols-4 gap-2">
          {[10, 50, 70, 80].map((v) => (
            <button key={v} className={choice} aria-pressed={v === amount} onClick={() => setAmount(v)}>
              {v}
            </button>
          ))}
        </div>
      </fieldset>
      <Facts
        rows={[
          [t('Balance check', '余额检查'), a >= amount ? '✓ ' + a : t('Insufficient', '不足')],
          [t('Allowance check', '授权检查'), b >= amount ? '✓ ' + b : t('Over limit', '超出额度')],
          [
            t('Transfer result', '转账结果'),
            amount <= Math.min(a, b)
              ? t(`Allowed · ${b - amount} allowance left`, `可扣款 · 剩余额度 ${b - amount}`)
              : t('Rejected', '拒绝'),
          ],
        ]}
      />
    </>
  )
}

function Deadline(p: Controls) {
  const { t, a, b, input, n } = state(p)
  const [attempt, setAttempt] = useState(false)
  const permit = p.name === 'PermitClock',
    escrow = p.name === 'EscrowDeadline'
  const ready = permit || escrow ? b > 0 : a >= b
  return (
    <>
      <Options
        {...p}
        select={(i) => {
          setAttempt(false)
          p.select(i)
        }}
      />
      <div className={panel}>
        <div className="flex justify-between gap-2">
          <span>
            {permit
              ? t('Submit at', '提交时间')
              : escrow
                ? t('Hours held', '已托管小时数')
                : t('Thursday', '周四')}
          </span>
          <strong>{permit ? input : escrow ? n : n - 36 + ':00'}</strong>
        </div>
        <div className="mt-3 flex justify-between gap-2">
          <span>
            {permit
              ? t('Deadline', '截止时间')
              : escrow
                ? t('Refund opens', '可退款时间')
                : t('Earliest execution', '最早执行时间')}
          </span>
          <strong>{escrow ? '72 h' : '12:00'}</strong>
        </div>
      </div>
      <button className={choice + ' w-full'} onClick={() => setAttempt(true)} disabled={attempt}>
        {permit
          ? t('Submit permit', '提交许可')
          : escrow
            ? t('Claim refund', '申请退款')
            : t('Execute upgrade', '执行升级')}
      </button>
      <div aria-live="polite">
        {attempt && (
          <strong>
            {permit
              ? t(`Allowance at 13:00 · ${b}`, `13:00 的额度 · ${b}`)
              : escrow
                ? ready
                  ? t('100 returned to buyer', '已退还买家 100')
                  : t('100 still locked', '100 仍在托管中')
                : ready
                  ? t('Upgrade executed', '升级已执行')
                  : t('Too early · still queued', '尚未到期 · 仍在队列中')}
          </strong>
        )}
      </div>
      <Explanation>
        {attempt && ready && !permit
          ? escrow
            ? t(
                'The claim moved the funds. Reaching the deadline only made the claim possible.',
                '申请退款后资金才会转出。达到期限只意味着可以申请。'
              )
            : t(
                'The delay made the upgrade eligible. Calling execute applied it.',
                '等待期满后升级具备执行资格，调用执行操作才会生效。'
              )
          : p.readings[p.index].note}
      </Explanation>
    </>
  )
}

function Fork(p: Controls) {
  const { t, n, a, b } = state(p)
  const [tighten, setTighten] = useState(false)
  return (
    <>
      <div className="grid grid-cols-2 gap-2">
        {[t('Raise cap', '放宽上限'), t('Lower cap', '收紧上限')].map((s, i) => (
          <button key={s} className={choice} aria-pressed={tighten === !!i} onClick={() => setTighten(!!i)}>
            {s}
          </button>
        ))}
      </div>
      <Options {...p} />
      <div className="grid grid-cols-2 gap-2">
        {(tighten ? [b, a] : [a, b]).map((cap, i) => (
          <div key={cap} className={panel}>
            {i ? t('Updated node', '新节点') : t('Old node', '旧节点')}
            <p className="my-2 font-mono">
              {n} {n <= cap ? '≤' : '>'} {cap}
            </p>
            <strong className={n <= cap ? 'text-primary' : ''}>
              {n <= cap ? t('✓ Accept', '✓ 接受') : t('× Reject', '× 拒绝')}
            </strong>
          </div>
        ))}
      </div>
    </>
  )
}

function Schedule(p: Controls) {
  const { t, n, a } = state(p)
  return (
    <>
      <Options {...p} />
      <div className="grid grid-cols-2 gap-2">
        {[1, 2].map((round) => (
          <div key={round} className={panel}>
            {t('Round', '轮次')} {round}
            {round === 1 && (
              <p className="mt-2 rounded border border-border p-2">A → {t('Account 2', '账户 2')}</p>
            )}
            {round === a && (
              <p className="mt-2 rounded border border-primary p-2">
                B → {t('Account', '账户')} {n}
              </p>
            )}
            {round > a && <p className="mt-2">{t('Idle', '空闲')}</p>}
          </div>
        ))}
      </div>
    </>
  )
}

function Blocks(p: Controls) {
  const { t, n, bars } = state(p)
  const lag = p.name === 'NodeLag',
    race = p.name === 'SupplyRace'
  return (
    <>
      <fieldset>
        <legend className="mb-2 text-sm">{p.label}</legend>
        <div className={race ? 'grid grid-cols-3 gap-2' : 'grid grid-cols-3 gap-2 sm:grid-cols-6'}>
          {p.readings.map(({ input }, i) => {
            const height = Number(input)
            return (
              <button
                key={i}
                className={choice + ' py-2'}
                onClick={() => p.select(i)}
                aria-pressed={p.index === i}
              >
                {input}
                <span className="block text-xs">
                  {lag
                    ? height === 104
                      ? t('Deposit', '入账')
                      : height <= n
                        ? t('Synced', '已同步')
                        : t('Pending', '待同步')
                    : race
                      ? height <= 300
                        ? t('Item', '有货')
                        : t('Sold out', '售罄')
                      : height === 100
                        ? t('Snapshot', '快照')
                        : height < n
                          ? t('No pass', '无票')
                          : t('Held', '持有')}
                </span>
              </button>
            )
          })}
        </div>
      </fieldset>
      <Facts rows={bars} />
      {lag && (
        <button className={choice + ' w-full'} disabled={n === 106} onClick={() => p.select(p.index + 1)}>
          {t('Sync one block', '同步下一个区块')}
        </button>
      )}
    </>
  )
}

function ProofPath({ depth, zh }: { depth: number; zh: boolean }) {
  const [right, setRight] = useState(false)
  const height = depth * 26 + 28
  const x = (i: number) => 130 + (right ? 1 : -1) * Math.min(i * 22, 62)
  const y = (i: number) => 14 + i * 26
  return (
    <div className={panel}>
      <div className="grid grid-cols-2 gap-2">
        {[zh ? '最左叶子' : 'First leaf', zh ? '最右叶子' : 'Last leaf'].map((title, i) => (
          <button key={title} className={choice} aria-pressed={right === !!i} onClick={() => setRight(!!i)}>
            {title}
          </button>
        ))}
      </div>
      <svg
        viewBox={`0 0 260 ${height}`}
        className="mx-auto mt-2 w-full max-w-xs"
        role="img"
        aria-label={
          zh
            ? `从叶子到根，路径共需 ${depth} 个兄弟哈希`
            : `Path from leaf to root with ${depth} sibling hashes`
        }
      >
        {numbers(depth).map((i) => {
          const sibling = x(i) + (right ? -1 : 1) * 48
          return (
            <g key={i}>
              <path
                d={`M${x(i)} ${y(i)} L${sibling} ${y(i + 1)}`}
                className="stroke-foreground/60"
                strokeDasharray="3 2"
              />
              <path
                d={`M${x(i)} ${y(i)} L${x(i + 1)} ${y(i + 1)}`}
                className="stroke-primary"
                strokeWidth={2}
              />
              <rect x={sibling - 4} y={y(i + 1) - 4} width="8" height="8" className="fill-foreground" />
              <text
                x={sibling + (right ? -9 : 9)}
                y={y(i + 1) + 4}
                textAnchor={right ? 'end' : 'start'}
                className="fill-foreground text-xs"
              >
                H{depth - i}
              </text>
            </g>
          )
        })}
        {numbers(depth + 1).map((i) => (
          <circle key={i} cx={x(i)} cy={y(i)} r={5} className="fill-primary" />
        ))}
        <text x="141" y="18" className="fill-foreground text-xs">
          {zh ? '根' : 'Root'}
        </text>
        <text
          x={x(depth) + (right ? 10 : -10)}
          y={y(depth) + 4}
          textAnchor={right ? 'start' : 'end'}
          className="fill-foreground text-xs"
        >
          {zh ? '叶子' : 'Leaf'}
        </text>
      </svg>
      <p>
        {zh
          ? '沿实线向上走，每层用一个方块所示的兄弟哈希。切换叶子时，兄弟节点会换边，证明长度不变。'
          : 'Follow the solid line up. Each square supplies one sibling hash. Switching leaves changes the side of each sibling while the proof length stays the same.'}
      </p>
    </div>
  )
}

function Network(p: Controls) {
  const { a, b, t } = state(p)
  const tree = p.name === 'MerkleProof'
  return (
    <>
      <Adjust {...p} />
      {tree ? (
        <ProofPath depth={a} zh={p.zh} />
      ) : (
        <div className={panel}>
          {p.readings.slice(0, p.index + 1).map(({ bars }, i) => (
            <div key={i} className="flex items-center gap-3 py-2">
              <span className="w-10 shrink-0 font-mono">×{bars[0][1]}</span>
              <div className="flex flex-wrap gap-1" aria-hidden>
                {numbers(bars[0][1]).map((j) => (
                  <i key={j} className="size-2 rounded-full bg-primary" />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
      <Facts rows={p.readings[p.index].bars} />
      <button
        className={choice + ' w-full'}
        disabled={p.index === p.readings.length - 1}
        onClick={() => p.select(p.index + 1)}
      >
        {tree
          ? t(`Double leaves → ${b} hashes`, `叶子翻倍 → ${b} 个哈希`)
          : t('Forward to three more peers each', '每个节点再转发给三个邻居')}
      </button>
    </>
  )
}

function Route(p: Controls) {
  const { n, t, a, b } = state(p)
  return (
    <>
      <Adjust {...p} />
      <div className="grid grid-cols-[auto_1fr_auto_1fr_auto] items-center gap-2 text-center text-sm">
        <strong>{t('Alice', '小艾')}</strong>
        <span className="border-b-2 border-primary">80 →</span>
        <strong>{t('Ben', '小本')}</strong>
        <span className={n >= b ? 'border-b-2 border-primary' : 'border-b-2 border-dashed'}>
          {n} {n >= b ? '→' : '×'}
        </span>
        <strong>{t('Chen', '小陈')}</strong>
      </div>
      <Facts
        rows={[
          [t('Route capacity', '路径容量'), `min(80, ${n}) = ${a}`],
          [
            t('60-unit transfer', '转账 60'),
            a >= b ? t('Delivered', '已送达') : t('Blocked at Ben', '小本无法转出'),
          ],
        ]}
      />
    </>
  )
}

function Split(p: Controls) {
  const { t, n, a, b } = state(p)
  return (
    <>
      <Options {...p} />
      <div className="flex flex-wrap gap-2">
        {numbers(n).map((i) => (
          <div className={panel + ' flex-1 text-center'} key={i}>
            #{i + 1}
            <span className="mt-1 block whitespace-nowrap text-xs text-primary">{'●'.repeat(a)}</span>
          </div>
        ))}
      </div>
      <Facts
        rows={[
          [t('Distributed', '已分配'), `${n} × ${a} = ${n * a}`],
          [t('Left in contract', '合约剩余'), b],
        ]}
      />
    </>
  )
}

function Feed(p: Controls) {
  const { t, a, b, n } = state(p)
  const [whole, fraction] = (123450000 / 10 ** n).toFixed(n).split('.')
  return (
    <>
      <Options {...p} />
      <div className={panel + ' text-center'}>
        <p className="font-mono">
          123450000 ÷ 10<sup>{n}</sup>
        </p>
        <p className="mt-2 font-mono text-2xl">
          {whole}
          <strong className="text-primary">.{fraction}</strong>
        </p>
      </div>
      <Facts
        rows={[
          [t('Reference value', '参考值'), b],
          [t('Decoded / reference', '解读值 / 参考值'), (a / b).toFixed(1) + '×'],
        ]}
      />
    </>
  )
}

function Oracle(p: Controls) {
  const { t, a, b } = state(p)
  const [published, setPublished] = useState<number>()
  return (
    <>
      <p className={panel}>{t('Actual delay · 130 min', '实际延误 · 130 分钟')}</p>
      <Adjust {...p} />
      <button className={choice + ' w-full'} disabled={published === a} onClick={() => setPublished(a)}>
        {t('Publish report to contract', '向合约发布报告')}
      </button>
      <Facts
        rows={[
          [t('Last published delay', '合约收到的延误时间'), published === undefined ? '—' : published],
          [
            t('Contract decision', '合约判定'),
            published === undefined
              ? t('Awaiting report', '等待报告')
              : published >= b
                ? t('Pay', '赔付')
                : t('No payout', '不赔付'),
          ],
        ]}
      />
      <Explanation>
        {published === undefined || published !== a
          ? t(
              'Editing a draft leaves the contract unchanged. Publish to update the decision.',
              '修改草稿不会改变合约状态。发布后合约才会重新判定。'
            )
          : p.readings[p.index].note}
      </Explanation>
    </>
  )
}

function Accounting(p: Controls) {
  const { t, input, n, a, b } = state(p)
  const [redeem, setRedeem] = useState(false)
  if (p.name === 'PegGap')
    return (
      <>
        <Adjust {...p} />
        <div className="grid grid-cols-2 gap-2">
          {[t('Sell', '卖出'), t('Redeem', '赎回')].map((s, i) => (
            <button
              key={i}
              className={choice + ' py-3'}
              aria-pressed={redeem === !!i}
              onClick={() => setRedeem(!!i)}
            >
              {s}
              <strong className="block text-lg">${i ? b : a}</strong>
            </button>
          ))}
        </div>
        <p className={panel}>
          {redeem ? '$100 − $1' : `100 × $${(n / 100).toFixed(2)}`} = ${redeem ? b : a} ·{' '}
          {a === b
            ? t('Equal proceeds', '收益相同')
            : (redeem ? b > a : a > b)
              ? t('Higher proceeds', '到账较多')
              : t('Lower proceeds', '到账较少')}
        </p>
      </>
    )
  let rows: [string, string | number][]
  switch (p.name) {
    case 'SupplyChange':
      rows = [
        [t('Initial supply', '初始供应量'), a],
        [t('Burned', '销毁'), '−100'],
        [t('Issued', '发行'), '+' + n],
        [t('Ending supply', '期末供应量'), b],
      ]
      break
    case 'BondRunoff':
      rows = [
        [t('Bonds held', '持债'), a],
        [t('Matured', '到期'), '−10'],
        [t('Reinvested', '再投资'), '+' + n],
        [t('Ending holdings', '期末持仓'), b],
      ]
      break
    case 'VaultValue':
      rows = [
        [t('Before withdrawal', '取款前'), `20 × $5 = $${a}`],
        [t('After withdrawal', '取款后'), `10 × $${n} = $${b}`],
      ]
      break
    case 'Conservation':
      rows = [
        [t('Initial total', '原总额'), a],
        [t('Alice + Ben', '小艾 + 小本'), `10 + ${n} = ${b}`],
        [t('Conservation check', '守恒检查'), a === b ? t('Pass', '通过') : t('Fail', '未通过')],
      ]
      break
    default:
      rows = [
        [t('One token traded', '一枚成交价'), input],
        [t('Circulating tokens', '流通量'), '1,000,000'],
        [t('Market cap', '市值'), '$' + (a * 1000000).toLocaleString('en-US')],
      ]
  }
  return (
    <>
      <Adjust {...p} />
      <Facts rows={rows} />
    </>
  )
}

export const scenarios = {
  SwapLimit: Trade,
  AtomicLoan: Trade,
  SpendingLimit: Wallet,
  WalletPolicy: Wallet,
  PermitClock: Deadline,
  EscrowDeadline: Deadline,
  QueueClock: Deadline,
  RuleChange: Fork,
  AccountConflict: Schedule,
  NodeLag: Blocks,
  Snapshot: Blocks,
  SupplyRace: Blocks,
  PeerRelay: Network,
  MerkleProof: Network,
  RouteCapacity: Route,
  IntegerSplit: Split,
  FeedScale: Feed,
  Insurance: Oracle,
  SupplyChange: Accounting,
  BondRunoff: Accounting,
  VaultValue: Accounting,
  Conservation: Accounting,
  MarketCap: Accounting,
  PegGap: Accounting,
}
