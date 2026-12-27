import { useState } from 'react'
import { Actions, Action, Board, Row, type LabProps } from './lab-ui'

export function Network({ t }: { t: LabProps['t'] }) {
  const [id, set] = useState(1)
  const [claimed, claim] = useState(false)
  const networks = [
    [1, 'Ethereum', '3 ETH'],
    [56, 'BNB Smart Chain', '0 BNB'],
    [137, 'Polygon PoS', '7 POL'],
    [11155111, 'Sepolia', claimed ? '0.1 test ETH' : '0 test ETH'],
  ] as const
  const [chain, name, balance] = networks.find((n) => n[0] === id)!
  return (
    <>
      <p>
        {t(
          'Switch networks for 0x7a…19. Claim practice funds on Sepolia, then check Ethereum again.',
          '切换 0x7a…19 所在的网络。在 Sepolia 领取测试币，再回到以太坊查看余额。'
        )}
      </p>
      <Actions>
        {networks.map(([key, label]) => (
          <Action key={key} active={key === id} onClick={() => set(key)}>
            {label}
          </Action>
        ))}
      </Actions>
      <Board>
        <Row label="Chain ID">{chain}</Row>
        <Row label={t('Fee balance', '可支付手续费的余额')}>{balance}</Row>
        <Row label={t('Token balance', '代币余额')}>
          {id === 56 || id === 11155111 ? '50 GAME' : '0 GAME'}
        </Row>
      </Board>
      {id === 11155111 && (
        <Actions>
          <Action disabled={claimed} onClick={() => claim(true)}>
            {t('Claim 0.1 test ETH', '领取 0.1 测试 ETH')}
          </Action>
        </Actions>
      )}
      <p>
        {id === 56
          ? t(
              'GAME is here, but this transfer needs BNB for gas. ETH on Ethereum cannot cover it.',
              '这里有 GAME，但这笔转账需要 BNB 支付手续费。以太坊上的 ETH 无法支付这笔费用。'
            )
          : id === 11155111
            ? t(
                'The faucet credits only Sepolia. Even a matching token symbol can refer to a different contract.',
                '水龙头只给 Sepolia 账户入账。同名代币也可能对应不同的合约。'
              )
            : t(
                'Each network keeps its own balances. Switching views moves no funds.',
                '每个网络独立记账。切换视图不会转移资金。'
              )}
      </p>
    </>
  )
}
export function Access({ t, kind }: LabProps & { kind: 'loan' | 'game' | 'vote' | 'wallet' }) {
  const [down, close] = useState(false),
    [other, open] = useState(false),
    [voted, vote] = useState(false)
  const record = {
    loan: t('Debt · 80 units', '债务 · 80 单位'),
    game: t('Sword #8 · Lin', '宝剑 #8 · 小林'),
    vote: voted ? t('12 yes', '12 票赞成') : t('11 yes', '11 票赞成'),
    wallet: '0x7a…19 · 3 ETH',
  }[kind]
  return (
    <>
      <p>
        {t(
          'Both apps read one public record. Take app A offline and try app B.',
          '两个应用读取同一条公开记录。让应用 A 下线，再试试应用 B。'
        )}
      </p>
      <Board>
        <Row label={t('Chain', '链上记录')}>{record}</Row>
        <Row label="App A">{down ? t('Offline', '已下线') : record}</Row>
        <Row label="App B">{other ? record : '—'}</Row>
      </Board>
      <Actions>
        <Action active={down} onClick={() => close(!down)}>
          {down ? t('Restart A', '重启 A') : t('Stop A', '关闭 A')}
        </Action>
        <Action active={other} onClick={() => open(!other)}>
          {other ? t('Close B', '关闭 B') : t('Open B', '打开 B')}
        </Action>
        {kind === 'vote' && (
          <Action disabled={!other || voted} onClick={() => vote(true)}>
            {t('Vote yes via B', '通过 B 投赞成票')}
          </Action>
        )}
      </Actions>
      <p>
        {
          {
            loan: t(
              'The debt remains even when neither site displays it.',
              '即使两个网站都不显示，债务仍然存在。'
            ),
            game: t(
              'B can show ownership. Playing with the sword still depends on the game server.',
              'B 能显示归属。要在游戏中使用宝剑，仍需要游戏服务器。'
            ),
            vote: t(
              'Here the contract accepts a signed vote through either client. Every connected view reads the new count.',
              '这里的合约接受任一客户端提交的签名投票。所有在线界面都会显示新的票数。'
            ),
            wallet: t(
              'Seeing the same 3 ETH twice adds no funds. Spending still requires authorization.',
              '两个界面显示的是同一笔 3 ETH。花费这笔钱仍需授权。'
            ),
          }[kind]
        }
      </p>
    </>
  )
}
export function Custody({ t }: LabProps) {
  const [step, set] = useState(0)
  return (
    <>
      <p>
        {t(
          'Buy half a coin on an exchange, then follow the withdrawal. Assume zero fees.',
          '在交易所买入半枚币，再跟踪提现过程。假设手续费为零。'
        )}
      </p>
      <Board>
        <Row label={t('Exchange credit', '交易所账户余额')}>{step === 1 ? '0.5' : '0'}</Row>
        <Row label={t('Awaiting settlement', '等待结算')}>{step === 2 ? '0.5' : '0'}</Row>
        <Row label={t('Your address', '个人地址')}>{step === 3 ? '0.5' : '0'}</Row>
      </Board>
      <Actions>
        {[t('Buy 0.5', '买入 0.5'), t('Request withdrawal', '申请提现'), t('Settle onchain', '链上结算')].map(
          (v, i) => (
            <Action key={v} disabled={step !== i} onClick={() => set(i + 1)}>
              {v}
            </Action>
          )
        )}
      </Actions>
      <p>
        {
          [
            t('The exchange controls its signing keys.', '交易所掌握其账户的签名密钥。'),
            t(
              'The trade changed the internal ledger. Your address has received nothing yet.',
              '成交只改变内部账本。个人地址尚未收到币。'
            ),
            t(
              'The service has reserved your balance. It still has to send the payment.',
              '平台已冻结待提余额，仍需发起付款。'
            ),
            t(
              'The receiving address now holds the coin. Future spending uses its own authorization.',
              '币已到达收款地址。再次支出需要该地址的授权。'
            ),
          ][step]
        }
      </p>
    </>
  )
}
export function Signer({ t }: LabProps) {
  const [online, set] = useState(false),
    [stage, advance] = useState(0)
  return (
    <>
      <p>
        {t(
          'An online viewer prepares a payment. Choose where the signing key lives.',
          '联网设备拟好一笔付款。选择签名密钥所在的设备。'
        )}
      </p>
      <Actions>
        {[t('Offline device', '离线设备'), t('Connected phone', '联网手机')].map((s, i) => (
          <Action
            key={s}
            active={online === !!i}
            onClick={() => {
              set(!!i)
              advance(0)
            }}
          >
            {s}
          </Action>
        ))}
      </Actions>
      <Board>
        <Row label={t('Online device', '联网设备')}>
          {
            [
              t('Draft', '草稿'),
              online ? t('Ready', '待签名') : t('Waiting', '等待签名'),
              online ? t('Signed', '已签名') : t('Waiting', '等待签名'),
              t('Signed', '已签名'),
              t('Broadcast', '已广播'),
            ][stage]
          }
        </Row>
        <Row label={t('Signing device', '签名设备')}>
          {online
            ? t('Phone', '手机')
            : stage === 1
              ? t('Review draft', '核对草稿')
              : stage >= 2
                ? t('Signed offline', '已离线签名')
                : t('Disconnected', '未连接')}
        </Row>
      </Board>
      <Actions>
        {stage < 4 && (
          <Action onClick={() => advance(online && stage === 1 ? 3 : stage + 1)}>
            {
              [
                online ? t('Review on phone', '手机核对') : t('Scan draft offline', '离线扫描草稿'),
                t('Sign payment', '签署付款'),
                t('Scan signed result back', '扫码传回签名结果'),
                t('Broadcast', '广播'),
              ][stage]
            }
          </Action>
        )}
      </Actions>
      <p>
        {stage === 4
          ? t(
              'Broadcast sends the signed request to peers. Inclusion is still pending.',
              '广播把已签名的请求发给其他节点，仍需等待打包。'
            )
          : online
            ? t(
                'The phone can sign and broadcast on the same device.',
                '手机可以在同一设备上完成签名和广播。'
              )
            : t(
                'Only the draft and signed result cross the gap. The key stays offline.',
                '跨设备传递的只有草稿和签名结果，密钥始终离线。'
              )}
      </p>
    </>
  )
}
export function Restore({ t }: LabProps) {
  const [branch, set] = useState(0),
    [count, scan] = useState(1)
  return (
    <>
      <p>
        {t(
          'A restored wallet is missing 3 ETH. Search two branches of a fictional backup.',
          '恢复钱包后找不到原来的 3 ETH。试着在示例备份的两个分支中查找。'
        )}
      </p>
      <Actions>
        {[0, 1].map((i) => (
          <Action
            key={i}
            active={branch === i}
            onClick={() => {
              set(i)
              scan(1)
            }}
          >
            m/44′/60′/{i}′/0
          </Action>
        ))}
      </Actions>
      <Board>
        {Array.from({ length: count }, (_, i) => (
          <Row key={i} label={'↳ /' + i}>
            {
              [
                ['0xA…1', '0xB…2', '0xC…3'],
                ['0xD…4', '0xE…5', '0xF…6'],
              ][branch][i]
            }{' '}
            · {branch === 0 && i === 1 ? 3 : 0} ETH
          </Row>
        ))}
      </Board>
      <Actions>
        <Action disabled={count === 3} onClick={() => scan(count + 1)}>
          {t('Check next index', '检查下一个索引')}
        </Action>
      </Actions>
      <p>
        {!branch && count > 1
          ? t(
              'Index 1 reveals the existing balance. The backup reconstructs keys while the chain supplies balances.',
              '索引 1 找到了原有余额。备份用于恢复密钥，余额来自链上。'
            )
          : t(
              'An empty first address tells you nothing about its siblings.',
              '第一个地址为空，其他地址仍可能有余额。'
            )}
      </p>
    </>
  )
}
