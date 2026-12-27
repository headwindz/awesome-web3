import type { Locale } from '@/lib/locale'
import Experiment, { type Reading } from './experiment'

export default function EntryDemo({ slug, locale }: { slug: string; locale: Locale }) {
  const t = (en: string, zh: string) => (locale === 'zh-CN' ? zh : en)
  const demo = (
    title: string,
    prompt: string,
    label: string,
    min: number,
    max: number,
    step: number,
    start: number,
    read: (n: number) => Reading
  ) => (
    <Experiment
      key={slug}
      title={title}
      prompt={prompt}
      label={label}
      reset={t('Reset', '重置')}
      readings={Array.from({ length: (max - min) / step + 1 }, (_, i) => read(min + i * step))}
      initial={(start - min) / step}
    />
  )

  switch (slug) {
    case 'amm-automated-market-maker':
    case 'price-impact':
    case 'liquidity':
    case 'liquidity-pool':
    case 'uniswap':
      return demo(
        t('How much does pool depth matter?', '池子深度怎样影响买价？'),
        t(
          'Buy two apples, then try five. Both pools start at 10 tokens per apple and keep the reserve product constant. Ignore fees.',
          '先买两个苹果，再试试五个。两个池子的起价都是每个苹果十枚代币，储备乘积保持不变。这里忽略手续费。'
        ),
        t('Apples bought', '购买数量'),
        1,
        8,
        1,
        2,
        (n) => ({
          input: String(n),
          bars: [
            [t('10 apples · tokens paid', '初始 10 个苹果 · 支付代币数量'), 1000 / (10 - n) - 100],
            [t('100 apples · tokens paid', '初始 100 个苹果 · 支付代币数量'), 100000 / (100 - n) - 1000],
          ],
          note: t(
            `You remove ${10 * n}% of the smaller pool’s apples and ${n}% of the larger pool’s. The smaller pool needs a steeper price rise to keep its product constant.`,
            `这笔交易买走小池子 ${10 * n}% 的苹果，大池子只少了 ${n}%。为保持乘积不变，小池子的价格涨得更多。`
          ),
        })
      )
    case 'health-factor':
    case 'loan-to-value-ltv':
    case 'liquidation':
    case 'collateral':
      return demo(
        t('When can liquidation begin?', '什么时候可以清算？'),
        t(
          'Lower the collateral to $125, then $120. Debt stays at $100 and the liquidation threshold is 80%.',
          '把抵押物价值降到 125 美元，再降到 120 美元。债务固定为 100 美元，清算阈值为 80%。'
        ),
        t('Collateral', '抵押物价值'),
        80,
        200,
        5,
        150,
        (n) => ({
          input: '$' + n,
          bars: [
            [t('Collateral × 80% ($)', '抵押物价值 × 80%（美元）'), n * 0.8],
            [t('Debt ($)', '债务（美元）'), 100],
          ],
          note:
            t(
              `LTV is ${(10000 / n).toFixed(1)}%. Dividing adjusted collateral by debt gives a health factor of ${(n / 125).toFixed(2)}. `,
              `贷款价值比为 ${(10000 / n).toFixed(1)}%。折算后的抵押物价值除以债务，健康系数为 ${(n / 125).toFixed(2)}。`
            ) +
            (n < 125
              ? t('The loan is eligible for liquidation.', '贷款已可被清算。')
              : n === 125
                ? t('One more drop puts it below 1.', '再跌一点就会低于 1。')
                : t('The loan is above the liquidation boundary.', '健康系数仍高于清算线。')),
        })
      )
    case 'impermanent-loss':
    case 'liquidity-provider-lp':
      return demo(
        t('What does rebalancing cost?', '自动再平衡会带来多少差额？'),
        t(
          'Start with 100 of each token at $1. Move A from $1 to $4 while B stays at $1. This full-range constant-product pool earns no fees.',
          '两种代币各 100 枚，初始单价均为 1 美元。把 A 调到 4 美元，B 保持 1 美元。这里用全区间恒定乘积池，忽略手续费。'
        ),
        t('Price of A', 'A 的单价'),
        1,
        9,
        1,
        1,
        (n) => ({
          input: '$' + n,
          bars: [
            [t('Pool share ($)', '池内份额（美元）'), 200 * Math.sqrt(n)],
            [t('Hold both ($)', '直接持有（美元）'), 100 * (1 + n)],
          ],
          note:
            t(
              `After arbitrage you hold ${(100 / Math.sqrt(n)).toFixed(2)} A and ${(100 * Math.sqrt(n)).toFixed(2)} B. The shortfall relative to holding is `,
              `套利后持仓为 ${(100 / Math.sqrt(n)).toFixed(2)} 枚 A 和 ${(100 * Math.sqrt(n)).toFixed(2)} 枚 B。与直接持有相比，差额占比为 `
            ) +
            (100 - (200 * Math.sqrt(n)) / (1 + n)).toFixed(2) +
            '%',
        })
      )
    case 'priority-fee':
    case 'base-fee':
    case 'gas':
    case 'gwei':
      return demo(
        t('How much of the tip fits?', '实际能付多少小费？'),
        t(
          'Raise the base fee past 27 gwei. The total cap is 30 gwei per gas and the tip cap is 3.',
          '把基础费调到 27 gwei 以上。每单位 gas 的总费率上限为 30 gwei，小费上限为 3 gwei。'
        ),
        t('Base fee', '基础费'),
        20,
        35,
        1,
        25,
        (n) => ({
          input: n + ' gwei',
          bars: [
            [t('Base fee + maximum tip (gwei)', '基础费加最高小费（gwei）'), n + 3],
            [t('Total cap (gwei)', '总费率上限（gwei）'), 30],
          ],
          note:
            n > 30
              ? t(
                  'The base fee alone exceeds the cap. This transaction must wait or be replaced.',
                  '仅基础费就超过上限，交易需要等待或被替换。'
                )
              : t(
                  `The tip is ${Math.min(3, 30 - n)} gwei. The sender pays ${Math.min(n + 3, 30)} gwei per gas because the tip must fit under both caps.`,
                  `实际小费为 ${Math.min(3, 30 - n)} gwei，每单位 gas 共付 ${Math.min(n + 3, 30)} gwei。小费必须同时满足两个上限。`
                ),
        })
      )
    case 'slippage':
    case 'swap':
    case 'dex-decentralized-exchange':
      return demo(
        t('Will the swap settle?', '兑换能成交吗？'),
        t(
          'The quote estimates 200 tokens. Try 199 and 198 with a minimum of 199. Assume every other check passes.',
          '报价预计可得 200 枚，最低接收量设为 199 枚。分别试试 199 和 198，假设其他检查均通过。'
        ),
        t('Available at execution', '执行时可得数量'),
        195,
        205,
        1,
        200,
        (n) => ({
          input: String(n),
          bars: [
            [t('Available tokens', '可得代币数量'), n],
            [t('Minimum tokens', '最低接收数量'), 199],
          ],
          note:
            n < 199
              ? t(
                  'The swap reverts. The network can still charge an execution fee.',
                  '低于下限，兑换回滚，网络仍可能收取执行费。'
                )
              : t(
                  `The swap delivers ${n} tokens. The minimum allows a better price too.`,
                  `兑换成交，收到 ${n} 枚。最低接收量也允许以更好的价格成交。`
                ),
        })
      )
    case 'quorum':
    case 'governance-token':
    case 'dao-decentralized-autonomous-organization':
      return demo(
        t('Can a majority still fall short?', '赞成票过半就能通过吗？'),
        t(
          'Try 9 and 10 abstentions. This example requires 100 participating votes, counts abstentions toward quorum and has 60 for and 30 against.',
          '分别试试 9 票和 10 票弃权。假设至少要有 100 票参与，弃权计入参与票数。赞成固定为 60 票，反对为 30 票。'
        ),
        t('Abstentions', '弃权票'),
        0,
        20,
        1,
        5,
        (n) => ({
          input: String(n),
          bars: [
            [t('Participating votes', '参与票数'), 90 + n],
            [t('Required votes', '最低参与票数'), 100],
          ],
          note:
            n < 10
              ? t(
                  `The proposal needs ${10 - n} more votes for quorum despite majority support.`,
                  `赞成票虽占多数，仍差 ${10 - n} 票才能达到参与门槛。`
                )
              : t(
                  'Quorum is met. The proposal passes because votes for exceed votes against.',
                  '参与票数已达标，且赞成票多于反对票，提案通过。'
                ),
        })
      )
    case 'block-height':
    case 'confirmations':
    case 'reorg-reorganization':
      return demo(
        t('What happens when a payment moves?', '付款换到另一个区块会怎样？'),
        t(
          'Keep the chain tip at 802. Move the same payment from block 800 to 802 after a reorganization.',
          '链头固定在 802。模拟重组后同一笔付款从第 800 块移到第 802 块。'
        ),
        t('Inclusion height', '收录高度'),
        797,
        802,
        1,
        800,
        (n) => ({
          input: String(n),
          bars: [
            [t('Confirmations', '确认数'), 803 - n],
            [t('Shop requirement', '商家要求的确认数'), 3],
          ],
          note:
            `802 − ${n} + 1 = ${803 - n}. ` +
            t('The inclusion block counts as the first confirmation. ', '收录交易的区块算第一次确认。') +
            (n > 800 ? t('The shop waits.', '商家仍需等待。') : t('The shop can ship.', '商家可以发货。')),
        })
      )
    case 'block':
    case 'sequencer':
    case 'front-running':
      return demo(
        t('Who gets the last ticket?', '最后一张票归谁？'),
        t(
          'Both orders pass a preview while one ticket remains. Reverse their execution order.',
          '只剩一张票时，两笔订单预演都能成功。试着交换执行顺序。'
        ),
        t('First order', '先执行的订单'),
        0,
        1,
        1,
        0,
        (n) => ({
          input: n ? 'B' : 'A',
          bars: [
            [t('Tickets for A', 'A 买到的票数'), 1 - n],
            [t('Tickets for B', 'B 买到的票数'), n],
          ],
          note: t(
            `${n ? 'B' : 'A'} buys the ticket. The second order sees zero stock and fails. Order alone cannot establish intent.`,
            `${n ? 'B' : 'A'} 买走了票。第二笔订单执行时库存已归零，因此失败。仅凭顺序无法判断是否有人故意抢先。`
          ),
        })
      )
    case 'token-approval-allowance':
    case 'erc-20':
    case 'token-permit':
      return demo(
        t('How much can the spender take?', '扣款方能转走多少？'),
        t(
          'A shop has a remaining allowance of 70 tokens. Raise the balance above 70 without changing the approval.',
          '商家还剩 70 枚授权额度。保持授权不变，把余额提高到 70 枚以上。'
        ),
        t('Token balance', '代币余额'),
        0,
        120,
        10,
        10,
        (n) => ({
          input: String(n),
          bars: [
            [t('Available balance', '可用余额'), n],
            [t('Remaining allowance', '剩余额度'), 70],
          ],
          note: t(
            `The shop can transfer up to ${Math.min(70, n)} tokens now. The smaller of the balance and the allowance sets the limit.`,
            `商家此时最多可转走 ${Math.min(70, n)} 枚，实际可扣数量取决于余额和额度中较小的一个。`
          ),
        })
      )
    default:
      return null
  }
}
