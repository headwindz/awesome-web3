import { useEffect, useState } from 'react'
import { Action, Actions, Board, Row, type LabProps } from './lab-ui'

export function Verify({ t, hash = false }: LabProps & { hash?: boolean }) {
  const [edit, set] = useState(0),
    [other, switchKey] = useState(false)
  const [results, save] = useState<string[] | null>(null)
  const messages = ['Pay Lin 5', 'Pay Lin 50', 'Pay Lin 5 ']
  useEffect(() => {
    let active = true
    async function run() {
      const bytes = messages.map((m) => new TextEncoder().encode(m))
      if (hash)
        return Promise.all(
          bytes.map(async (data) =>
            Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', data)), (n) =>
              n.toString(16).padStart(2, '0')
            ).join('')
          )
        )
      const key = () =>
        crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign', 'verify'])
      const [a, b] = await Promise.all([key(), key()])
      const alg = { name: 'ECDSA', hash: 'SHA-256' }
      const signature = await crypto.subtle.sign(alg, a.privateKey, bytes[0])
      return Promise.all(
        [a, b].flatMap((pair) =>
          bytes.map(async (data) =>
            (await crypto.subtle.verify(alg, pair.publicKey, signature, data)) ? 'yes' : 'no'
          )
        )
      )
    }
    run()
      .then((values) => {
        if (active) save(values)
      })
      .catch(() => {
        if (active) save([])
      })
    return () => {
      active = false
    }
  }, [hash])
  const valid = results?.[edit + (other ? 3 : 0)] === 'yes'
  return (
    <>
      <p>
        {hash
          ? t(
              'Compare the SHA-256 digest of each UTF-8 message. Highlighted digits differ from the original.',
              '比较各条 UTF-8 消息的 SHA-256 摘要。高亮数字表示与原文摘要不同的位置。'
            )
          : t(
              'This browser signs “Pay Lin 5” once with a temporary key A. Try verifying the same signature after an edit.',
              '浏览器用临时密钥 A 对“Pay Lin 5”签名一次。修改消息后，试着验证原签名。'
            )}
      </p>
      <Actions>
        {[t('Original', '原文'), t('Append 0', '末尾加 0'), t('Add a space', '加空格')].map((v, i) => (
          <Action key={v} active={edit === i} onClick={() => set(i)}>
            {v}
          </Action>
        ))}
      </Actions>
      {!hash && (
        <Actions>
          {['A', 'B'].map((k, i) => (
            <Action active={other === !!i} key={k} onClick={() => switchKey(!!i)}>
              {t('Public key ', '公钥 ')}
              {k}
            </Action>
          ))}
        </Actions>
      )}
      <Board>
        <Row label={t('Message', '消息')}>“{messages[edit].replace(/ $/, '␣')}”</Row>
        {!results ? (
          '…'
        ) : !results.length ? (
          t(
            'Web Crypto unavailable. Use HTTPS or localhost.',
            '无法使用 Web Crypto，请通过 HTTPS 或 localhost 打开。'
          )
        ) : hash ? (
          <code className="break-all">
            {[...results[edit]].map((v, i) => (
              <span className={results[0][i] !== v ? 'bg-primary/15 text-primary' : ''} key={i}>
                {v}
              </span>
            ))}
          </code>
        ) : (
          <Row label="ECDSA · P-256">{valid ? t('✓ Valid', '✓ 验证通过') : t('× Invalid', '× 验证失败')}</Row>
        )}
      </Board>
      <p>
        {edit === 2
          ? t(
              '␣ marks one trailing space. That extra byte changes the input.',
              '␣ 表示末尾的空格。多一个字节就改变了输入。'
            )
          : hash
            ? t('Return to the original text to reproduce its digest.', '切回原文即可复现原来的摘要。')
            : other
              ? t(
                  'Key B belongs to a different pair. Even the original message fails this check.',
                  '公钥 B 属于另一对密钥，原文也无法通过验证。'
                )
              : t(
                  'Only the exact signed bytes pass with public key A. Verification requires no private key.',
                  '只有签名时的原始字节才能通过公钥 A 的验证。验签无需私钥。'
                )}
      </p>
    </>
  )
}
export function Parents({ t }: LabProps) {
  const [height, go] = useState(2),
    [edit, change] = useState(false)
  return (
    <>
      <p>
        {t(
          'Follow the stored parent IDs in this three-block chain. Edit block 1 and inspect the link from block 2. IDs are abbreviated examples.',
          '沿着父区块标识回溯这条三块链。修改区块 1，再检查区块 2 的引用。标识为示意缩写。'
        )}
      </p>
      <div className="flex flex-wrap items-center gap-2">
        {[2, 1, 0].map((i) => (
          <Action active={height === i} key={i} onClick={() => go(i)}>
            #{i} {i === 2 && edit ? '×' : i ? '→' : '◆'}
          </Action>
        ))}
      </div>
      <Board>
        <Row label="ID">{['A0', edit ? 'C9' : 'B1', 'D2'][height]}</Row>
        <Row label={t('Stored parent', '记录的父区块')}>{['—', 'A0', 'B1'][height]}</Row>
      </Board>
      <Actions>
        <Action active={edit} onClick={() => change(!edit)}>
          {edit ? t('Restore #1', '还原 #1') : t('Edit #1', '修改 #1')}
        </Action>
        <Action disabled={!height || (height === 2 && edit)} onClick={() => go(height - 1)}>
          {t('Follow parent', '查看父区块')}
        </Action>
      </Actions>
      <p>
        {!height
          ? t(
              'Genesis has no earlier block. The client needs a known starting point.',
              '创世区块没有前序区块。客户端需要已知的起点。'
            )
          : edit
            ? t(
                'Block 1 now has ID C9. Block 2 still points to B1, so the edited chain fails the link check.',
                '区块 1 的标识变为 C9，区块 2 仍指向 B1，因此链接检查失败。'
              )
            : t('Each stored parent matches the previous block’s ID.', '每条引用都与前一区块的标识一致。')}
      </p>
    </>
  )
}
export function Decode({ t }: LabProps) {
  const [amount, set] = useState(25),
    [field, select] = useState(0)
  const labels = [t('Selector', '函数选择器'), t('Recipient', '收款地址'), t('Raw amount', '原始数量')]
  return (
    <>
      <p>
        {t(
          'Inspect an ERC-20 call to the token contract with 0 ETH attached. Select a byte range to decode it.',
          '查看一笔发往 ERC-20 代币合约、附带 0 ETH 的调用。选择字节段查看解码结果。'
        )}
      </p>
      <div className="grid min-w-0 gap-1">
        {['a9059cbb', '19'.padStart(64, '0'), amount.toString(16).padStart(64, '0')].map((v, i) => (
          <Action active={field === i} key={i} onClick={() => select(i)}>
            <span className="block text-left font-mono text-xs break-all">
              {['00–03', '04–35', '36–67'][i]} · {v}
            </span>
          </Action>
        ))}
      </div>
      <Board>
        <Row label={labels[field]}>
          {['transfer(address,uint256)', '0x' + '19'.padStart(40, '0'), String(amount)][field]}
        </Row>
      </Board>
      <Actions>
        {[25, 50].map((n) => (
          <Action
            key={n}
            active={amount === n}
            onClick={() => {
              set(n)
              select(2)
            }}
          >
            {n} {t('units', '单位')}
          </Action>
        ))}
      </Actions>
      <p>
        {t(
          'Changing the amount rewrites the last 32 bytes. The selector and recipient stay fixed. Execution can still fail.',
          '数量变化只改写最后 32 字节。函数选择器和收款地址保持不变。实际执行仍可能失败。'
        )}
      </p>
    </>
  )
}
export function ProxyLab({ t }: LabProps) {
  const [v2, upgrade] = useState(false),
    [n, save] = useState(4)
  return (
    <>
      <p>
        {t(
          'Call a counter, upgrade its logic, then call again. The review covered V1 alone.',
          '调用计数器，升级逻辑后再次调用。审计范围仅包含 V1。'
        )}
      </p>
      <Board>
        <Row label={t('Proxy storage', '代理存储')}>0xA · {n}</Row>
        <Row label={t('↳ Logic', '↳ 执行逻辑')}>{v2 ? 'V2 · +2' : 'V1 · +1'}</Row>
        <Row label={t('Audit scope', '审计范围')}>
          {v2 ? t('Outside scope', '超出范围') : t('Revision matches', '版本一致')}
        </Row>
      </Board>
      <Actions>
        <Action onClick={() => save(n + (v2 ? 2 : 1))}>increment()</Action>
        <Action disabled={v2} onClick={() => upgrade(true)}>
          {t('Upgrade to V2', '升级到 V2')}
        </Action>
      </Actions>
      <p>
        {v2
          ? t(
              'Storage survived this compatible upgrade. The old audit cannot establish how the new code behaves.',
              '这次兼容升级保留了原有存储。旧审计无法说明新代码的行为。'
            )
          : t(
              'The proxy holds the count. V1 supplies the rule for updating it.',
              '代理保存计数，V1 提供更新规则。'
            )}
      </p>
    </>
  )
}
export function Receipt({ t }: LabProps) {
  const [status, set] = useState(0),
    [retry, send] = useState(false)
  return (
    <>
      <p>
        {t(
          'Track one Ethereum payment by its shortened ID. Rebroadcast the same signed bytes or choose an execution outcome.',
          '用缩写标识跟踪一笔以太坊付款。重新广播相同的签名数据，或选择执行结果。'
        )}
      </p>
      <Board>
        <Row label={t('Transaction ID', '交易标识')}>0x73…ae</Row>
        <Row label={t('Broadcasts', '广播次数')}>{retry ? 2 : 1}</Row>
        <Row label={t('Receipt', '回执')}>
          {
            [
              t('Pending', '等待打包'),
              t('Block 8 · Success', '区块 8 · 成功'),
              t('Block 8 · Reverted', '区块 8 · 回滚'),
            ][status]
          }
        </Row>
        <Row label={t('Received', '到账')}>{status === 1 ? 1 : 0} ETH</Row>
        <Row label={t('Sender cost', '发送方支出')}>{[0, 1.002, 0.002][status]} ETH</Row>
      </Board>
      <Actions>
        <Action disabled={!!status || retry} onClick={() => send(true)}>
          {t('Rebroadcast', '重新广播')}
        </Action>
        <Action disabled={!!status} onClick={() => set(1)}>
          {t('Include · success', '打包并成功执行')}
        </Action>
        <Action disabled={!!status} onClick={() => set(2)}>
          {t('Include · revert', '打包但执行回滚')}
        </Action>
      </Actions>
      <p>
        {status
          ? t(
              'Both outcomes assume a 0.002 ETH fee. A revert undoes the transfer but still consumes gas.',
              '两种结果均假设费用为 0.002 ETH。回滚会撤销转账，但仍消耗 gas。'
            )
          : t(
              'Repeated broadcasts share one ID. An ID alone proves no payment.',
              '重复广播共用一个标识。仅凭标识无法证明付款成功。'
            )}
      </p>
    </>
  )
}
