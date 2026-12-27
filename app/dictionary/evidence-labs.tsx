import { useState } from 'react'
import { Action, Actions, Board, Row, type LabProps } from './lab-ui'

export function Votes({ t }: LabProps) {
  const [votes, add] = useState<string[]>([])
  return (
    <>
      <p>
        {t(
          'Choose which attestations one validator signs for the same target epoch. A and B contain different votes.',
          '选择同一验证者在同一目标时期签署的证明。A 和 B 的投票内容不同。'
        )}
      </p>
      <Actions>
        {['A', 'B'].map((v) => (
          <Action key={v} disabled={votes.includes(v)} onClick={() => add([...votes, v])}>
            {t('Sign ', '签署 ')}
            {v}
          </Action>
        ))}
      </Actions>
      <Board>
        <Row label={t('Signed evidence', '签名证据')}>{votes.join(' + ') || '—'}</Row>
        {
          [
            t(
              'A missed vote may cost rewards. There is no double vote to prove.',
              '漏投可能损失奖励。这里没有双投证据。'
            ),
            t('One vote alone shows no conflict.', '一张票无法证明冲突。'),
            t(
              'The pair demonstrates a double vote. Ethereum can slash the validator once valid evidence is included.',
              '两份证明构成双投证据。有效证据被打包后，以太坊可以罚没该验证者的部分质押。'
            ),
          ][votes.length]
        }
      </Board>
    </>
  )
}
export function Authority({ t }: LabProps) {
  const [approved, allow] = useState(false),
    [signed, set] = useState<boolean | null>(null)
  return (
    <>
      <p>
        {t(
          'Company F can read the shipping ledger. Test its right to propose a block before and after approval.',
          '公司 F 可查看运输账本。试试它在获批前后能否提议区块。'
        )}
      </p>
      <Board>
        <Row label={t('Authorized signers', '获准签名者')}>A B C D E {approved ? 'F' : ''}</Row>
        <Row label={t('Last proposal by F', 'F 上次提议')}>
          {signed === null ? '—' : signed ? t('Eligible', '资格通过') : t('Rejected', '已拒绝')}
        </Row>
      </Board>
      <Actions>
        <Action onClick={() => set(approved)}>{t('Propose as F', '以 F 身份提议')}</Action>
        <Action active={approved} onClick={() => allow(!approved)}>
          {approved ? t('Remove F', '移除 F') : t('Admit F', '批准 F')}
        </Action>
      </Actions>
      <p>
        {t(
          'Membership changes affect the next proposal. Eligible blocks still need to meet the other consensus rules.',
          '成员变更影响下一次提议。通过资格检查的区块仍需满足其他共识规则。'
        )}
      </p>
    </>
  )
}
export function BlobLab({ t }: LabProps) {
  const [late, prune] = useState(false),
    [archive, save] = useState(false)
  return (
    <>
      <p>
        {t(
          'Try saving a rollup batch before the node stops serving it. Then look for the batch bytes.',
          '试着在节点停止提供数据前保存一份汇总批次，再查找批次原文。'
        )}
      </p>
      <Board>
        <Row label={t('Transaction reference', '交易中的引用')}>0x01…ac</Row>
        <Row label={t('Node copy', '节点副本')}>{late ? '—' : '[A, B, C]'}</Row>
        <Row label={t('Archive', '归档副本')}>{archive ? '[A, B, C]' : '—'}</Row>
      </Board>
      <Actions>
        <Action disabled={late || archive} onClick={() => save(true)}>
          {t('Archive batch', '保存批次')}
        </Action>
        <Action disabled={late} onClick={() => prune(true)}>
          {t('Advance beyond retention', '超过保留期')}
        </Action>
      </Actions>
      <p>
        {late && !archive
          ? t(
              'The reference survives. Recovering the bytes requires finding another copy.',
              '引用仍在。要恢复原文，需找到其他副本。'
            )
          : t(
              'A contract can read the versioned hash. A separate download supplies the batch.',
              '合约可以读取版本化哈希，批次原文需要另行下载。'
            )}
      </p>
    </>
  )
}
export function Ticket({ t }: LabProps) {
  const [valid, choose] = useState(true),
    [privateMode, set] = useState(false)
  return (
    <>
      <p>
        {t(
          'Compare what the gate sees when you show a ticket or prove membership in the valid set. This models disclosure only.',
          '比较出示票据和证明票据属于有效集合时，闸机分别能看到什么。这里只模拟信息披露。'
        )}
      </p>
      <Actions>
        {['T-17', 'T-93'].map((id, i) => (
          <Action key={id} active={valid === !i} onClick={() => choose(!i)}>
            {id}
          </Action>
        ))}
      </Actions>
      <Actions>
        <Action active={!privateMode} onClick={() => set(false)}>
          {t('Show ticket', '出示票据')}
        </Action>
        <Action active={privateMode} onClick={() => set(true)}>
          {t('Prove membership', '证明集合成员身份')}
        </Action>
      </Actions>
      <Board>
        <Row label={t('Serial seen by gate', '闸机可见的序列号')}>
          {privateMode ? t('Hidden', '隐藏') : valid ? 'T-17' : 'T-93'}
        </Row>
        <Row label={t('Gate', '闸机')}>{valid ? t('Admit', '放行') : t('Reject', '拒绝')}</Row>
      </Board>
      <p>
        {valid
          ? t(
              'T-17 is valid. Hiding the serial still reveals eligibility. Preventing reuse needs a separate check.',
              'T-17 有效。隐藏序列号后仍会披露入场资格。防止重复入场还需额外检查。'
            )
          : t(
              'T-93 is outside the set. The holder cannot produce a valid proof.',
              'T-93 不在集合内，持票人无法生成有效证明。'
            )}
      </p>
    </>
  )
}
export function Pda({ t }: LabProps) {
  const [player, set] = useState(0),
    [game, change] = useState(0),
    [created, save] = useState<number[]>([])
  const index = game * 2 + player
  return (
    <>
      <p>
        {t(
          'Locate a score account, create it, then switch player or program. Labels stand in for real derived addresses.',
          '定位并创建积分账户，再切换玩家或程序。这里用标签代替真实派生地址。'
        )}
      </p>
      <Actions>
        {['Lin', 'Bo'].map((v, i) => (
          <Action key={v} active={i === player} onClick={() => set(i)}>
            score + {v}
          </Action>
        ))}
      </Actions>
      <Actions>
        {['A', 'B'].map((v, i) => (
          <Action key={v} active={i === game} onClick={() => change(i)}>
            {t('Program ', '程序 ')}
            {v}
          </Action>
        ))}
      </Actions>
      <Board>
        <Row label={t('Derived address', '派生地址')}>PDA · {['K', 'M', 'R', 'Y'][index]}</Row>
        <Row label={t('Score account', '积分账户')}>
          {created.includes(index) ? t('Created', '已创建') : t('Absent', '未创建')}
        </Row>
      </Board>
      <Actions>
        <Action disabled={created.includes(index)} onClick={() => save([...created, index])}>
          {t('Create account', '创建账户')}
        </Action>
      </Actions>
      <p>
        {t(
          'Deriving the address allocates no storage. Returning to the same inputs locates the same address.',
          '派生地址不会分配存储空间。切回原来的输入就能再次定位同一地址。'
        )}
      </p>
    </>
  )
}
