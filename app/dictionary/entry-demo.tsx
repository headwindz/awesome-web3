import type { Locale } from '@/lib/locale'
import Experiment, { type Reading } from './experiment'

export default function EntryDemo({ name, locale }: { name: string; locale: Locale }) {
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
      key={name}
      title={title}
      prompt={prompt}
      label={label}
      reset={t('Reset', '重置')}
      readings={Array.from({ length: (max - min) / step + 1 }, (_, i) => read(min + i * step))}
      initial={(start - min) / step}
    />
  )

  switch (name) {
    case 'PoolDepth':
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
    case 'LiquidationThreshold':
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
    case 'PoolReturns':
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
    case 'FeeCap':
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
    case 'SwapLimit':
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
    case 'VoteQuorum':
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
    case 'ConfirmationCount':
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
    case 'TransactionOrder':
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
    case 'SpendingLimit':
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
    case 'BlockSubsidy':
      return demo(
        t('Does the whole payout halve?', '矿工收入也会减半吗？'),
        t(
          'Move from block 839999 to 840000. Assume each block pays 0.75 BTC in fees.',
          '从第 839999 块移到第 840000 块。假设每块手续费都是 0.75 BTC。'
        ),
        t('Block height', '区块高度'),
        839998,
        840002,
        1,
        839999,
        (n) => {
          const subsidy = n < 840000 ? 6.25 : 3.125
          return {
            input: String(n),
            bars: [
              [t('New BTC', '新增 BTC'), subsidy],
              [t('Maximum payout (BTC)', '最高收入（BTC）'), subsidy + 0.75],
            ],
            note: t(
              'The fee stays fixed, so the payout falls from 7 to 3.875 BTC, a 44.6% drop.',
              '手续费不变，总收入从 7 降到 3.875 BTC，降幅约为 44.6%。'
            ),
          }
        }
      )
    case 'MerkleProof':
      return demo(
        t('How fast does a proof grow?', '证明会变长多少？'),
        t(
          'Double the leaves from 8 to 16 in a perfect binary tree. Count only sibling hashes.',
          '把满二叉树的叶子从 8 个增加到 16 个。这里只统计兄弟节点的哈希。'
        ),
        t('Leaves', '叶子数'),
        1,
        16,
        1,
        3,
        (n) => ({
          input: String(2 ** n),
          bars: [
            [t('Hashes in this proof', '当前证明所需哈希数'), n],
            [t('After doubling the leaves', '叶子数翻倍后所需哈希数'), n + 1],
          ],
          note: t(
            'Each level contributes one sibling. Doubling the tree adds just one level to the path.',
            '每层需要一个兄弟节点的哈希。叶子翻倍，验证路径只多一层。'
          ),
        })
      )
    case 'CompoundInterest':
      return demo(
        t('What does reinvesting earn?', '复投能多赚多少？'),
        t(
          'Start with 100 units at a fixed 1% per month. Compare the gains after 2 and 12 months, ignoring fees.',
          '本金 100，假设月利率固定为 1%，不计费用。比较第 2 个月和第 12 个月的累计收益。'
        ),
        t('Months', '月数'),
        1,
        12,
        1,
        2,
        (n) => ({
          input: String(n),
          bars: [
            [t('Interest reinvested', '复投累计收益'), 100 * (1.01 ** n - 1)],
            [t('Interest withdrawn', '每月提取的利息合计'), n],
          ],
          note: t(
            'Only reinvested interest earns more interest. At month 12 the gain on 100 gives the APY as a percentage.',
            '留在账户里的利息也能生息。满 12 个月时，收益除以本金 100，换算成百分比就是 APY。'
          ),
        })
      )
    case 'MarketCap':
      return demo(
        t('What changes with the last trade?', '最新成交价如何影响市值？'),
        t(
          'Raise the price from $2 to $3 with one million tokens circulating.',
          '假设流通量为 100 万枚，把单价从 2 美元调到 3 美元。'
        ),
        t('Price per token', '每枚价格'),
        1,
        5,
        0.5,
        2,
        (n) => ({
          input: '$' + n,
          bars: [
            [t('Market cap ($ millions)', '市值（百万美元）'), n],
            [t('At the original price ($ millions)', '按原价计算（百万美元）'), 2],
          ],
          note: t(
            'Every token gets the latest price in this calculation. A $1 rise adds $1 million to the estimate even if only one token traded.',
            '计算时所有代币都按最新价估值。哪怕只成交一枚，单价涨 1 美元，市值就增加 100 万美元。'
          ),
        })
      )
    case 'SignatureThreshold':
      return demo(
        t('Can the club pay its bill?', '俱乐部能付款吗？'),
        t(
          'Take two of three officers offline. Assume everyone available signs the same payment.',
          '试试让三位负责人中的两位离线。假设在线的人都签署同一笔付款。'
        ),
        t('Offline officers', '离线人数'),
        0,
        3,
        1,
        1,
        (n) => ({
          input: String(n),
          bars: [
            [t('Signatures collected', '已收集签名数'), 3 - n],
            [t('Required', '所需签名数'), 2],
          ],
          note:
            n <= 1
              ? t(
                  'Two signatures suffice. The third officer can be absent.',
                  '两人签名就够了，第三人可以缺席。'
                )
              : t(
                  'The payment must wait. Signing twice with one key cannot fill two places.',
                  '付款还得等。同一把密钥签两次也只算一人。'
                ),
        })
      )
    case 'BatchCost':
      return demo(
        t('Which costs can a batch share?', '批量提交能分摊哪些成本？'),
        t(
          'Double a batch from 100 to 200 transfers. Assume 100 fixed cost units per batch plus one per transfer. These are illustrative costs.',
          '把每批转账从 100 笔加到 200 笔。假设提交一批固定花费 100 个单位，每笔另付 1 个单位。这里用的是示例数字。'
        ),
        t('Transfers', '转账笔数'),
        50,
        1000,
        50,
        100,
        (n) => ({
          input: String(n),
          bars: [
            [t('Fixed cost per transfer', '每笔分摊的固定成本'), 100 / n],
            [t('Total cost per transfer', '每笔总成本'), 1 + 100 / n],
          ],
          note: t(
            'Twice as many transfers halve each share of the fixed cost. The extra unit per transfer remains.',
            '笔数翻倍，每笔分摊的固定成本减半，但每笔单独产生的 1 个单位仍要支付。'
          ),
        })
      )
    case 'ChangeOutput':
      return demo(
        t('Where does the change go?', '零钱去了哪里？'),
        t(
          'Spend both outputs worth 11,000 sats in total. Increase the payment to 10,500 sats with a fixed 500-sat fee.',
          '花掉总计 11,000 聪的两笔输出。手续费固定为 500 聪，把付款额调到 10,500 聪。'
        ),
        t('Payment (sats)', '付款（聪）'),
        5000,
        10500,
        500,
        9000,
        (n) => ({
          input: String(n),
          bars: [
            [t('Recipient (sats)', '收款人（聪）'), n],
            [t('Change (sats)', '找零（聪）'), 10500 - n],
          ],
          note:
            n === 10500
              ? t(
                  'The payment and fee use both inputs in full. No change output is needed.',
                  '付款和手续费刚好用完两笔输入，无需找零。'
                )
              : t(
                  'Both old outputs are spent. Your wallet receives the remainder as a new output.',
                  '原来的两笔输出都已花掉，余额作为一笔新输出回到钱包。'
                ),
        })
      )
    default:
      throw new Error(`Unknown dictionary demo: ${name}`)
  }
}
