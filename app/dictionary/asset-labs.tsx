import { useState } from 'react'
import { Action, Actions, Board, Row, type LabProps } from './lab-ui'

export function Gallery({ t }: LabProps) {
  const [meta, disable] = useState(false),
    [offline, stop] = useState(false),
    [copy, pin] = useState(false)
  const visible = !meta && (!offline || copy)
  return (
    <>
      <p>
        {t(
          'Trace token #8 through its metadata to a picture. Keep a second copy online and disconnect the original host.',
          '从代币 #8 的元数据追踪到图片。保留一份在线副本，再断开原主机。'
        )}
      </p>
      <Board>
        <Row label={t('Contract · owner', '合约 · 所有者')}>Lin</Row>
        <Row label="↳ tokenURI">{meta ? '404' : '8.json'}</Row>
        <Row label={t('↳ Image reference', '↳ 图片引用')}>{meta ? '—' : 'ipfs://bafy…8'}</Row>
        <div className="grid h-20 place-items-center rounded-md bg-background">
          {visible ? (
            <svg
              viewBox="0 0 120 80"
              className="h-16 text-primary"
              aria-label={t('Mountain print', '山景画')}
              role="img"
            >
              <circle cx="85" cy="23" r="15" fill="#f59e0b" />
              <path d="M0 74L44 9L92 74Z" fill="currentColor" />
              <path d="M38 74L84 37L120 74Z" fill="#14b8a6" />
            </svg>
          ) : (
            t('Image unavailable', '无法显示图片')
          )}
        </div>
      </Board>
      <Actions>
        {(
          [
            [t('Metadata offline', '元数据下线'), meta, disable],
            [t('Image host offline', '图片主机下线'), offline, stop],
            [t('Serve replica', '提供在线副本'), copy, pin],
          ] as const
        ).map(([label, active, toggle]) => (
          <Action key={label} active={active} onClick={() => toggle(!active)}>
            {label}
          </Action>
        ))}
      </Actions>
      <p>
        {meta
          ? t(
              'Without the JSON, this viewer cannot discover the image address.',
              '缺少 JSON 文件，查看器无法找到图片地址。'
            )
          : visible
            ? t(
                'Any reachable provider of the same IPFS content can supply the picture. Ownership stays onchain.',
                '任何可访问且持有相同 IPFS 内容的节点都能提供图片。归属记录保存在链上。'
              )
            : t(
                'The identifier still exists, but no provider in this example serves the bytes.',
                '标识仍在，但示例中已没有节点提供文件。'
              )}
      </p>
    </>
  )
}
export function Inventory({ t }: LabProps) {
  const [n, send] = useState(0),
    [crown, give] = useState(false)
  return (
    <>
      <p>
        {t(
          'Move items from Lin to Bo in a game contract. ID 1 has three interchangeable potions. ID 2 has a single crown.',
          '在游戏合约中把小林的物品送给小博。编号 1 有三瓶可互换的药水，编号 2 只有一顶王冠。'
        )}
      </p>
      <Board>
        {[t('Lin', '小林'), t('Bo', '小博')].map((s, i) => (
          <Row label={s} key={s}>
            {'🧪'.repeat(i ? n : 3 - n)}
            {crown === !!i ? ' 👑' : ''} {(i ? n : 3 - n) === 0 && crown !== !!i ? '—' : ''}
          </Row>
        ))}
      </Board>
      <Actions>
        <Action disabled={n === 3} onClick={() => send(n + 1)}>
          {t('Send a potion', '送一瓶药水')}
        </Action>
        <Action disabled={crown} onClick={() => give(true)}>
          {t('Send the crown', '送出王冠')}
        </Action>
      </Actions>
      <p>
        {t(
          'Each potion transfer changes a quantity. Sending the crown moves the entire supply of ID 2.',
          '每次送药水只需更新数量。送出王冠就转移了编号 2 的全部供应量。'
        )}
      </p>
    </>
  )
}
export function Forest({ t }: LabProps) {
  const [seed, set] = useState(7)
  let state = seed
  function random() {
    state = (state * 16807) % 2147483647
    return state / 2147483647
  }
  return (
    <>
      <p>
        {t(
          'Choose a seed, then return to 7. The same drawing rules use the seed to place twelve trees.',
          '选择一个种子值，再切回 7。同一套绘图规则根据种子值放置十二棵树。'
        )}
      </p>
      <svg
        className="mx-auto w-full max-w-[460px] rounded-lg bg-sky-200"
        viewBox="0 0 360 145"
        role="img"
        aria-label={t('Generated forest', '程序生成的森林') + ' ' + seed}
      >
        <circle cx="270" cy="40" r="24" fill="#fffbeb" />
        <path d="M0 85Q90 0 240 83L360 52V145H0Z" fill="#5fa995" />
        <ellipse cx="183" cy="120" rx="185" ry="34" fill="#58b6df" />
        {Array.from({ length: 12 }, (_, i) => {
          const h = 20 + random() * 44
          return (
            <g key={i} transform={'translate(' + (12 + random() * 336) + ' ' + (75 + i * 5) + ')'}>
              <path d="M0 0v-12" stroke="#713f12" strokeWidth="3" />
              <path d={'M-15 -7L0 -' + h + 'L15 -7Z'} fill={i < 6 ? '#047857' : '#134e4a'} />
            </g>
          )
        })}
      </svg>
      <Actions>
        {[7, 42, 99].map((n) => (
          <Action key={n} active={seed === n} onClick={() => set(n)}>
            {t('Seed ', '种子 ')}
            {n}
          </Action>
        ))}
      </Actions>
      <p>
        {t(
          'The lake and sun are fixed. Tree height and position come from a repeatable number sequence.',
          '湖泊和太阳固定不变，树的高度与位置来自可复现的数列。'
        )}
      </p>
    </>
  )
}
export function Resolve({ t }: LabProps) {
  const [changed, set] = useState(false),
    [unsupported, disable] = useState(false)
  return (
    <>
      <p>
        {t(
          'Lin received a payment at A. Update the name record to B and try a second wallet without a resolver.',
          '小林已在 A 地址收款。把域名记录更新为 B，再试试不支持解析的钱包。'
        )}
      </p>
      <Board>
        <Row label={t('Name record', '域名记录')}>Lin → {changed ? 'B' : 'A'}</Row>
        <Row label={t('New draft', '新付款草稿')}>
          {unsupported ? t('Cannot resolve', '无法解析') : changed ? 'B' : 'A'}
        </Row>
        <Row label={t('Old receipt', '旧回执')}>A</Row>
      </Board>
      <Actions>
        <Action active={changed} onClick={() => set(!changed)}>
          {t('Point to B', '指向 B')}
        </Action>
        <Action active={unsupported} onClick={() => disable(!unsupported)}>
          {t('Unsupported wallet', '不支持解析的钱包')}
        </Action>
      </Actions>
      <p>
        {t(
          'Only a fresh lookup uses the new destination. The settled payment already names an address.',
          '只有重新解析才会使用新地址。已结算的付款中记录的是当时的地址。'
        )}
      </p>
    </>
  )
}
export function Accounts({ t }: LabProps) {
  const [mint, choose] = useState('A'),
    [selected, set] = useState<number[]>([])
  const rows = [
    ['A', 3],
    ['A', 5],
    ['B', 7],
  ] as const
  const sum = rows.reduce((a, [m, n], i) => a + (m === mint && selected.includes(i) ? n : 0), 0)
  return (
    <>
      <p>
        {t(
          'Select accounts for one mint. All three show the same ticker, but only matching mint addresses count.',
          '选择同一铸币地址下的账户。三个账户的代币简称相同，只有铸币地址匹配的余额才能相加。'
        )}
      </p>
      <Actions>
        {['A', 'B'].map((m) => (
          <Action key={m} active={mint === m} onClick={() => choose(m)}>
            Mint {m}
          </Action>
        ))}
      </Actions>
      {rows.map(([m, n], i) => (
        <Action
          key={i}
          active={selected.includes(i)}
          onClick={() => set(selected.includes(i) ? selected.filter((j) => j !== i) : [...selected, i])}
        >
          #{i + 1} · Mint {m} · {n} GEM{' '}
          {selected.includes(i) && m !== mint ? t('(excluded)', '（已排除）') : ''}
        </Action>
      ))}
      <Board>
        <Row label={t('Selected total', '所选合计')}>
          {sum} GEM · {mint}
        </Row>
      </Board>
    </>
  )
}
export function Units({ t }: LabProps) {
  const [sats, set] = useState('2500')
  return (
    <>
      <label>
        {t('Enter a whole number of satoshis.', '输入整数个聪。')}
        <input
          className="mt-2 block min-h-8 max-[780px]:min-h-10 w-full rounded-md border border-border bg-background px-3"
          inputMode="numeric"
          value={sats}
          onChange={(e) => {
            if (/^\d{0,12}$/.test(e.target.value)) set(e.target.value)
          }}
        />
      </label>
      <Actions>
        {[1, 2500, 100000, 100000000].map((n) => (
          <Action key={n} onClick={() => set(String(n))}>
            {n.toLocaleString('en-US')}
          </Action>
        ))}
      </Actions>
      <Board>
        <Row label="BTC">
          {sats ? Number(sats.slice(0, -8)) + '.' + sats.slice(-8).padStart(8, '0') : '—'}
        </Row>
      </Board>
      <p>
        {t(
          'Place the decimal point eight digits from the right. The amount stays the same.',
          '从右向左数八位放置小数点。金额没有变化。'
        )}
      </p>
    </>
  )
}
