import { useState } from 'react'
import { Action, Actions, Board, Row, type LabProps } from './lab-ui'

export function Sequence({ t }: LabProps) {
  const [events, append] = useState<string[]>([])
  return (
    <>
      <p>
        {t(
          'Two messages share a timestamp. Insert them in either order, with optional clock ticks between them.',
          '两条消息的时间戳相同。任选顺序插入消息，中间可以加入时钟刻度。'
        )}
      </p>
      <Actions>
        {['A', 'B', '·'].map((v) => (
          <Action
            key={v}
            disabled={events.length >= 8 || (v !== '·' && events.includes(v))}
            onClick={() => append([...events, v])}
          >
            {v === '·' ? t('Tick', '推进一格') : v + ' · 12:00'}
          </Action>
        ))}
      </Actions>
      <Board>
        <div className="flex flex-wrap gap-2">
          {['◆', ...events].map((v, i) => (
            <span key={i} className="rounded border border-border bg-card p-2 font-mono">
              {i} {v}
            </span>
          ))}
        </div>
        {events.includes('A') && events.includes('B')
          ? events.indexOf('A') < events.indexOf('B')
            ? 'A → B'
            : 'B → A'
          : t('Waiting for both messages', '等待两条消息入列')}
      </Board>
      <p>
        {t(
          'These positions model successive hash steps. They show recorded order. They cannot tell who clicked first or settle consensus.',
          '这些位置模拟连续哈希步骤，只表示记录顺序，无法判断谁先点击，也无法单独达成共识。'
        )}
      </p>
    </>
  )
}
export function Sidechain({ t }: LabProps) {
  const [paused, pause] = useState(true),
    [base, next] = useState(100),
    [side, produce] = useState(12)
  return (
    <>
      <p>
        {t(
          'A payment waits for sidechain block 13. Advance both clocks with sidechain production paused, then resume it.',
          '一笔付款等待侧链第 13 个区块。先在侧链暂停时推进时间，再恢复出块。'
        )}
      </p>
      <Board>
        <Row label={t('Base height', '主链高度')}>{base}</Row>
        <Row label={t('Sidechain height', '侧链高度')}>{side}</Row>
        <Row label={t('Payment', '付款')}>
          {side === 12 ? t('Pending', '待打包') : t('Included in #13', '已打包至 #13')}
        </Row>
      </Board>
      <Actions>
        <Action
          onClick={() => {
            next(base + 1)
            if (!paused) produce(side + 1)
          }}
        >
          {t('Advance one round', '推进一轮')}
        </Action>
        <Action active={paused} onClick={() => pause(!paused)}>
          {t('Sidechain paused', '侧链暂停')}
        </Action>
      </Actions>
      <p>
        {t(
          'Each active chain produces one block per round in this model. Base chain progress cannot include a sidechain payment.',
          '模型中每条运行中的链每轮产生一个区块。主链继续出块也无法打包侧链付款。'
        )}
      </p>
    </>
  )
}
export function ExitLab({ t }: LabProps) {
  const [proof, save] = useState(false),
    [gone, stop] = useState(false),
    [filed, file] = useState(false)
  return (
    <>
      <p>
        {t(
          'This simplified Plasma exit needs a receipt and its inclusion proof. Try an exit after the operator disappears.',
          '这个简化的 Plasma 退出流程需要收据和包含证明。尝试在运营方下线后退出。'
        )}
      </p>
      <Board>
        <Row label={t('Parent commitment', '主链承诺')}>0x91…c4</Row>
        <Row label={t('Local evidence', '本地证据')}>{proof ? t('Receipt + proof', '收据和证明') : '—'}</Row>
      </Board>
      <Actions>
        <Action disabled={gone || proof} onClick={() => save(true)}>
          {t('Save evidence', '保存证据')}
        </Action>
        <Action disabled={gone} onClick={() => stop(true)}>
          {t('Take operator offline', '让运营方下线')}
        </Action>
        <Action disabled={!gone || filed} onClick={() => file(true)}>
          {t('Request exit', '申请退出')}
        </Action>
      </Actions>
      <p>
        {filed
          ? proof
            ? t(
                'Evidence submitted. The challenge period must still pass.',
                '证据已提交，仍需等待挑战期结束。'
              )
            : t(
                'Missing evidence. The commitment alone cannot reconstruct your receipt.',
                '缺少证据。仅凭承诺无法还原收据。'
              )
          : gone
            ? t(
                'Downloads have stopped. Try the exit with what you saved.',
                '下载已停止。尝试用已保存的资料退出。'
              )
            : t('The operator is still serving records.', '运营方仍在提供记录。')}
      </p>
    </>
  )
}
export function Work({ t }: LabProps) {
  const [blocks, add] = useState(1),
    [valid, set] = useState(true)
  return (
    <>
      <p>
        {t(
          'Compare branches with equal work per block. A includes the shop payment. B omits it.',
          '比较每个区块工作量相同的两条分支。A 包含商家收款，B 未包含。'
        )}
      </p>
      <Board>
        <Row label="A">◆ → ▣ → ▣</Row>
        <Row label="B">
          ◆ {' → ▣'.repeat(blocks)}
          {valid ? '' : ' ×'}
        </Row>
        {!valid
          ? t(
              'A wins. Invalid blocks cannot count toward a valid history.',
              '选择 A。无效区块无法计入有效历史。'
            )
          : blocks === 2
            ? t('Equal work. This node keeps A, which it saw first.', '工作量相等。此节点保留先看到的 A。')
            : blocks > 2
              ? t(
                  'B has more work. The payment is no longer confirmed on this branch.',
                  'B 的工作量更大。该付款在这条分支上失去确认。'
                )
              : t('A has more work. The payment is confirmed.', 'A 工作量更大，付款已确认。')}
      </Board>
      <Actions>
        <Action disabled={blocks >= 4} onClick={() => add(blocks + 1)}>
          {t('Extend B', '延长 B')}
        </Action>
        <Action active={!valid} onClick={() => set(!valid)}>
          {t('Invalid signature in B', 'B 含无效签名')}
        </Action>
      </Actions>
      <p>
        {t(
          'This illustrates branch selection. A majority increases expected block production without guaranteeing the next block.',
          '这里只模拟分支选择。多数算力提高预期出块速度，无法保证挖到下一个区块。'
        )}
      </p>
    </>
  )
}
export function Coin({ t, avax = false }: LabProps & { avax?: boolean }) {
  const [second, set] = useState(false)
  return (
    <>
      <p>
        {avax
          ? t('Inspect the same asset on two Avalanche chains.', '分别查看两条 Avalanche 链上的同一种资产。')
          : t(
              'Select an asset to see where an Ethereum wallet reads its balance.',
              '选择资产，查看以太坊钱包从哪里读取余额。'
            )}
      </p>
      <Actions>
        {(avax ? ['C-Chain', 'P-Chain'] : ['ETH', 'WETH']).map((v, i) => (
          <Action key={v} active={second === !!i} onClick={() => set(!!i)}>
            {v}
          </Action>
        ))}
      </Actions>
      <Board>
        <Row label={t('Source', '来源')}>
          {avax ? (second ? 'P-Chain' : 'C-Chain') : second ? 'WETH.balanceOf' : 'eth_getBalance'}
        </Row>
        <Row label={t('Balance', '余额')}>
          {avax ? (second ? '0 AVAX' : '4 AVAX') : second ? '2 WETH' : '0 ETH'}
        </Row>
      </Board>
      <p>
        {avax
          ? t(
              'Viewing the P-Chain does not move the 4 AVAX. Moving funds between chains needs a separate transfer.',
              '查看 P 链不会移动这 4 AVAX。跨链转移需要单独操作。'
            )
          : t(
              'The contract records 2 WETH. This account still lacks native ETH for a standard self-funded gas payment.',
              '合约记有 2 WETH。该账户仍缺少自行支付常规手续费所需的原生 ETH。'
            )}
      </p>
    </>
  )
}
export function Claim({ t, coffee = false }: LabProps & { coffee?: boolean }) {
  const [sent, send] = useState(false),
    [accept, set] = useState(false)
  return (
    <>
      <p>
        {coffee
          ? t(
              'Transfer a warehouse token to Bo. Separately, change whether the warehouse recognizes the new holder.',
              '把仓单代币转给小博。再单独调整仓库是否承认新持有人。'
            )
          : t(
              'Give Bo ten digital stamps. Change whether the café accepts them for a drink.',
              '把十枚数字印章送给小博。切换咖啡店是否接受印章兑换饮品。'
            )}
      </p>
      <Actions>
        <Action disabled={sent} onClick={() => send(true)}>
          {t('Transfer to Bo', '转给小博')}
        </Action>
        <Action active={accept} onClick={() => set(!accept)}>
          {coffee ? t('Warehouse recognizes Bo', '仓库认可小博') : t('Café accepts stamps', '咖啡店接受印章')}
        </Action>
      </Actions>
      <Board>
        <Row label={t('Recorded holder', '链上持有人')}>{sent ? t('Bo', '小博') : t('Lin', '小林')}</Row>
        <Row label={t('Can Bo redeem?', '小博能否兑换？')}>
          {sent && accept ? t('Yes', '可以') : t('No', '不可以')}
        </Row>
      </Board>
      <p>
        {!sent
          ? t('Bo needs the onchain balance first.', '小博还需要先获得链上余额。')
          : accept
            ? t('Both conditions in this example are satisfied.', '本例中的两个条件都已满足。')
            : t(
                'The transfer succeeded. Redemption still depends on the issuer’s rules.',
                '转账已经成功。能否兑换仍取决于发行方规则。'
              )}
      </p>
    </>
  )
}
