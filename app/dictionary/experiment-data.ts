import type { Locale } from '@/lib/locale'
import type { Reading } from './experiment'

export function getExperiment(name: string, locale: Locale) {
  const t = (en: string, zh: string) => (locale === 'zh-CN' ? zh : en)
  const example = (
    title: string,
    prompt: string,
    label: string,
    min: number,
    max: number,
    step: number,
    start: number,
    read: (n: number) => Reading
  ) => ({
    title,
    prompt,
    label,
    initial: (start - min) / step,
    readings: Array.from({ length: (max - min) / step + 1 }, (_, i) => read(min + i * step)),
  })
  switch (name) {
    case 'PoolDepth':
      return example(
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
      return example(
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
      return example(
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
      return example(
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
      return example(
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
      return example(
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
      return example(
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
      return example(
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
      return example(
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
      return example(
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
      return example(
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
      return example(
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
      return example(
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
      return example(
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
      return example(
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
      return example(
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
    case 'ReserveSwap':
      return example(
        t('What changes at the selling bank?', '卖出债券的银行有什么变化？'),
        t(
          'A bank holds 100 in bonds. Sell 40 to the central bank at book value for newly credited reserves.',
          '银行持有 100 单位债券。按账面价值卖给央行 40 单位，换取新增准备金。'
        ),
        t('Bonds sold', '卖出债券'),
        0,
        100,
        10,
        0,
        (n) => ({
          input: String(n),
          bars: [
            [t('Bonds remaining', '剩余债券'), 100 - n],
            [t('New reserves', '新增准备金'), n],
          ],
          note: t(
            'These two assets still total 100 at the selling bank. The central bank adds equal amounts to its bond assets and reserve liabilities.',
            '卖方银行这两项资产合计仍是 100。央行的债券资产和准备金负债则等额增加。'
          ),
        })
      )
    case 'RowsAvailable':
      return example(
        t('Can you check the published total?', '能核对公布的总数吗？'),
        t(
          'The publisher claims 30. Reveal the three original rows one by one. Assume no backup or recovery data.',
          '发布者声称总数为 30。逐行查看三条原始数据。假设没有备份或纠删码。'
        ),
        t('Rows retrieved', '已获取行数'),
        0,
        3,
        1,
        1,
        (n) => ({
          input: String(n),
          bars: [
            [t('Published total', '公布总数'), 30],
            [t('Visible subtotal', '可见行小计'), [0, 10, 18, 29][n]],
          ],
          note:
            n === 3
              ? t(
                  '10 + 8 + 11 = 29. Access to all rows lets you catch the error. A fingerprint alone cannot supply the missing values.',
                  '10 + 8 + 11 = 29。拿到全部数据才能发现这处错误，仅凭指纹无法补齐缺失的数值。'
                )
              : t(
                  'The missing rows could still explain the gap. You cannot check the sum yet.',
                  '差额可能来自尚未看到的行，目前还不能核实总和。'
                ),
        })
      )
    case 'PermitClock':
      return example(
        t('Does the allowance expire at the signing deadline?', '签名提交期限到了，额度也会失效吗？'),
        t(
          'An unused permit for 70 tokens must be submitted by noon. Try submitting at 11:59 and 12:01. Check the allowance at 13:00 assuming no spending or revocation.',
          '一份未使用的许可授权 70 枚代币，最迟中午提交。分别试试 11:59 和 12:01 提交，查看 13:00 的额度。假设期间没有扣款或撤销。'
        ),
        t('Submission time', '提交时间'),
        -2,
        2,
        1,
        -1,
        (n) => ({
          input: n < 0 ? '11:' + (60 + n) : '12:0' + n,
          bars: [
            [t('Signed amount', '签名授权数量'), 70],
            [t('Allowance at 13:00', '13:00 的额度'), n <= 0 ? 70 : 0],
          ],
          note:
            n <= 0
              ? t(
                  'Under this permit rule the deadline limits submission. An accepted allowance can remain after noon.',
                  '这个例子中的截止时间限制的是提交时间。已生效的额度在中午过后仍然可用。'
                )
              : t(
                  'The late permit cannot create an allowance. This example starts with zero approval.',
                  '许可提交过晚，无法新增额度。这里假设初始额度为零。'
                ),
        })
      )
    case 'TicketHistory':
      return example(
        t('Who owns ticket 42 now?', '42 号票现在归谁？'),
        t(
          'Start with Lin. Replay the transfer to Bo and then to Mei. Compare the current owner with the transfer history.',
          '小林最初持票。依次回放转给小博和小梅的两次转让，对照当前持有人和转让记录。'
        ),
        t('Transfers replayed', '已回放转让次数'),
        0,
        2,
        1,
        0,
        (n) => ({
          input: String(n),
          bars: [
            [t('Current owners', '当前持有人数'), 1],
            [t('Transfer logs since purchase', '购买后的转让日志数'), n],
          ],
          note: [
            t(
              'Lin holds the ticket. No transfer has occurred since purchase.',
              '小林持票，购买后还没有转让。'
            ),
            t('Lin → Bo. The owner field now shows Bo.', '小林 → 小博。持有人字段现在显示小博。'),
            t(
              'Lin → Bo → Mei. The owner field shows only Mei. The logs preserve Bo’s part in the chain.',
              '小林 → 小博 → 小梅。持有人字段只显示小梅，日志里还能查到小博。'
            ),
          ][n],
        })
      )
    case 'EscrowDeadline':
      return example(
        t('When can the buyer recover the deposit?', '买家什么时候可以取回款项？'),
        t(
          'A buyer deposits 100 units. Without delivery confirmation, a refund can be claimed after 72 hours. Try hours 71 and 72.',
          '买家存入 100。假设一直没有确认收货，满 72 小时即可申请退款。比较第 71 和第 72 小时。'
        ),
        t('Hours since deposit', '存入后的小时数'),
        70,
        74,
        1,
        71,
        (n) => ({
          input: String(n),
          bars: [
            [t('Still held before a claim', '申请前仍在托管的金额'), 100],
            [t('Refund available', '可申请退款金额'), n >= 72 ? 100 : 0],
          ],
          note:
            n >= 72
              ? t(
                  'The buyer can now claim the held funds. Crossing the deadline alone has not moved them.',
                  '买家现在可以取回托管款项。到达期限本身不会触发转账。'
                )
              : t(
                  'The funds remain locked. This contract has received no confirmation and the refund window has yet to open.',
                  '资金仍在托管中。合约没有收到确认，退款时间也还没到。'
                ),
        })
      )
    case 'PeerRelay':
      return example(
        t('How far can one message spread?', '一条消息能传多远？'),
        t(
          'Each new peer forwards once to three unseen neighbors. Advance three rounds and compare with direct sending to three people per round.',
          '每个新节点只转发一次，发给三个没收到过消息的邻居。推进三轮，对比发送者每轮直接发给三个人。'
        ),
        t('Rounds', '轮次'),
        1,
        4,
        1,
        1,
        (n) => ({
          input: String(n),
          bars: [
            [t('New recipients via relay', '接力转发新增接收者'), 3 ** n],
            [t('New direct recipients', '直接发送新增接收者'), 3],
          ],
          note: t(
            'This ideal tree triples the new audience each round. Real peers may share neighbors or miss messages.',
            '理想树形网络中，每轮新增接收者是上一轮的三倍。现实中邻居可能重叠，消息也可能丢失。'
          ),
        })
      )
    case 'VoteOverlap':
      return example(
        t('Can one dishonest voter sign both sets?', '一人两边签名会怎样？'),
        t(
          'Raise the threshold from two to three among four voters. Assume at most one signs conflicting decisions.',
          '四人中最多一人会给冲突的决定都签名。把门槛从两票调到三票。'
        ),
        t('Votes needed', '所需票数'),
        1,
        4,
        1,
        2,
        (n) => ({
          input: String(n),
          bars: [
            [t('Minimum shared voters', '至少重叠人数'), Math.max(0, 2 * n - 4)],
            [t('Possible dishonest voters', '最多作恶人数'), 1],
          ],
          note:
            n >= 3
              ? t(
                  'At least one honest voter must overlap, so both decisions cannot pass.',
                  '重叠者中至少有一位诚实投票人，两个冲突决定无法同时通过。'
                )
              : t(
                  'Two disjoint groups can pass conflicting decisions even without double voting.',
                  '即使无人重复投票，两组互不重叠的人也能分别通过冲突决定。'
                ),
        })
      )
    case 'SlotClock':
      return example(
        t('Can a missing block delay the next epoch?', '漏块会推迟下一个周期吗？'),
        t(
          'Skip several proposals in a simplified eight-slot epoch with at most one block per slot.',
          '假设每个周期有八个时隙，每个时隙最多出一个块。试着跳过几次出块机会。'
        ),
        t('Missed slots', '错过的时隙'),
        0,
        8,
        1,
        1,
        (n) => ({
          input: String(n),
          bars: [
            [t('Elapsed slots', '经过的时隙'), 8],
            [t('Slots with blocks', '有区块的时隙'), 8 - n],
          ],
          note: t(
            'The clock advances through empty slots. The next epoch still starts after eight slots.',
            '空时隙也占用时间，经过八个时隙后仍然进入下一周期。'
          ),
        })
      )
    case 'MiningShare':
      return example(
        t('Does twice the computing power double your share?', '算力翻倍，份额也翻倍吗？'),
        t(
          'Your miner goes from 10 to 20 units. Increase everyone else’s combined rate from 90 to 180.',
          '你的算力从 10 升到 20。把其他矿工的总算力从 90 调到 180。'
        ),
        t('Other miners’ rate', '其他矿工的算力'),
        90,
        270,
        10,
        90,
        (n) => ({
          input: String(n),
          bars: [
            [t('Original share (%)', '原份额（%）'), 10],
            [t('New share (%)', '新份额（%）'), 2000 / (20 + n)],
          ],
          note: t(
            'Divide 20 by the new network total. This estimates a share of wins over many races, with no guarantee for the next block.',
            '用 20 除以新的全网算力，得到长期预期出块占比。下一块归谁仍不确定。'
          ),
        })
      )
    case 'StakeWeight':
      return example(
        t('Can splitting stake buy more votes?', '拆分质押能增加票权吗？'),
        t(
          'Split 100 units across more accounts. In this model each unit has one vote and the network has 1,000 units.',
          '把 100 份质押分给更多账户。假设全网有 1,000 份，每份一票。'
        ),
        t('Accounts', '账户数'),
        1,
        10,
        1,
        1,
        (n) => ({
          input: String(n),
          bars: [
            [t('Average weight per account', '平均每户票权'), 100 / n],
            [t('Combined weight', '合计票权'), 100],
          ],
          note: t(
            'Each account gets less weight as the count grows. Together they still control 10% under this rule.',
            '账户越多，每户平均票权越少。按这条规则，合计票权始终占 10%。'
          ),
        })
      )
    case 'FeeDensity':
      return example(
        t('Which payment pays more per byte?', '哪笔交易每字节出价更高？'),
        t(
          'Both offer 600 sats. Move B past A’s 200 virtual bytes. Compare fee rates alone.',
          '两笔手续费都是 600 聪。把 B 的大小调到超过 A 的 200 虚拟字节，只比较费率。'
        ),
        t('B size (vB)', 'B 大小（vB）'),
        100,
        400,
        25,
        150,
        (n) => ({
          input: String(n),
          bars: [
            [t('A (sat/vB)', 'A（聪/vB）'), 3],
            [t('B (sat/vB)', 'B（聪/vB）'), 600 / n],
          ],
          note: t(
            'Divide the fee by virtual size. Doubling the space for the same fee halves the rate.',
            '用手续费除以虚拟大小。手续费相同时，占用空间翻倍，费率就减半。'
          ),
        })
      )
    case 'AtomicLoan':
      return example(
        t('Can the transaction finish?', '交易能完成吗？'),
        t(
          'Borrow 1,000 with a fee of one. Raise the funds available for repayment from 1,000 to 1,001.',
          '借入 1,000，费用为 1。把可用于还款的金额从 1,000 调到 1,001。'
        ),
        t('Available units', '可用金额'),
        995,
        1005,
        1,
        1000,
        (n) => ({
          input: String(n),
          bars: [
            [t('Available', '可用金额'), n],
            [t('Required', '应还金额'), 1001],
          ],
          note:
            n >= 1001
              ? t(
                  'Repayment fits. Only the excess over 1,001 remains before network fees.',
                  '可以还清。扣除 1,001 后的余额还没计入网络费用。'
                )
              : t(
                  'The loan and trades roll back together. An included Ethereum transaction can still cost gas.',
                  '借款和交易一起回滚。以太坊上已打包的交易仍可能消耗燃料费。'
                ),
        })
      )
    case 'VaultValue':
      return example(
        t('Can withdrawals leave TVL unchanged?', '提走资产后，锁仓总价值能不变吗？'),
        t(
          'A vault starts with 20 coins at $5. After ten leave, raise the price to $10.',
          '金库原有 20 枚币，每枚 5 美元。取走 10 枚后，把价格调到 10 美元。'
        ),
        t('New price ($)', '新单价（美元）'),
        1,
        15,
        1,
        5,
        (n) => ({
          input: String(n),
          bars: [
            [t('Before ($)', '取款前（美元）'), 100],
            [t('After ($)', '取款后（美元）'), 10 * n],
          ],
          note: t(
            'Ten coins at twice the price restore the original dollar value. Token balances reveal the withdrawal.',
            '单价翻倍后，剩下的十枚币就值原来的总额。查看币的数量才能看出提款。'
          ),
        })
      )
    case 'RewardShare':
      return example(
        t('Why did daily rewards shrink?', '每天分到的奖励为什么变少了？'),
        t(
          'Keep 10 shares and double total shares from 100 to 200. The farm pays 100 tokens daily.',
          '你持有 10 份，把总份额从 100 调到 200。每天固定发放 100 枚代币。'
        ),
        t('Total shares', '总份额'),
        100,
        500,
        25,
        100,
        (n) => ({
          input: String(n),
          bars: [
            [t('Original daily tokens', '原每日奖励'), 10],
            [t('New daily tokens', '新每日奖励'), 1000 / n],
          ],
          note: t(
            'Your fraction of the pool falls as others deposit. The daily reward budget stays fixed.',
            '别人存入的越多，你的份额占比越低，每日奖励总量保持不变。'
          ),
        })
      )
    case 'BondRunoff':
      return example(
        t('How much leaves the balance sheet?', '持债规模缩小多少？'),
        t(
          'Of 100 in bonds, ten mature. Try replacing four, then all ten. Assume no other changes.',
          '持有的 100 单位债券中有 10 单位到期。先补买 4，再补买 10，假设没有其他变动。'
        ),
        t('Reinvested', '再投资额'),
        0,
        10,
        1,
        4,
        (n) => ({
          input: String(n),
          bars: [
            [t('Starting holdings', '期初持债'), 100],
            [t('Ending holdings', '期末持债'), 90 + n],
          ],
          note: t(
            'Only the unreplaced part runs off. Replacing all ten keeps holdings level.',
            '只有到期后未补买的部分会减少持仓。全部补买就能维持原规模。'
          ),
        })
      )
    case 'VotingPower':
      return example(
        t('Where do delegated votes go?', '委托的票权去了哪里？'),
        t(
          'Move up to 40 votes to a researcher who starts with 60. Assume simple delegation before the snapshot.',
          '研究员原有 60 票。假设在快照前直接委托，试着把自己的 40 票转给对方。'
        ),
        t('Votes delegated', '委托票数'),
        0,
        40,
        5,
        0,
        (n) => ({
          input: String(n),
          bars: [
            [t('Your direct votes', '自己可投的票'), 40 - n],
            [t('Researcher’s votes', '研究员可投的票'), 60 + n],
          ],
          note: t(
            'The combined count stays at 100. Delegating voting power leaves token ownership unchanged.',
            '总票数始终为 100。委托票权不会改变代币归属。'
          ),
        })
      )
    case 'RuleChange':
      return example(
        t('Which nodes accept the block?', '哪些节点会接受区块？'),
        t(
          'Move past one unit. Compare a cap raised from one to two with the same change in reverse.',
          '把区块大小调到超过 1。比较上限从 1 放宽到 2 和从 2 收紧到 1 的结果。'
        ),
        t('Block size', '区块大小'),
        0.5,
        2,
        0.25,
        1,
        (n) => ({
          input: String(n),
          bars: [
            [t('Strict cap', '严格上限'), 1],
            [t('Relaxed cap', '宽松上限'), 2],
          ],
          note:
            n > 1
              ? t(
                  'Only the relaxed rule accepts it. Raising the cap admits blocks older nodes reject. Lowering it excludes some previously valid blocks.',
                  '只有宽松规则接受。放宽上限后，旧节点可能拒绝新区块。收紧后，部分原本有效的区块会失效。'
                )
              : t(
                  'Both rules accept this size. A block inside both limits cannot reveal the difference.',
                  '两套规则都接受这个大小。只看符合两个上限的区块，无法发现规则差异。'
                ),
        })
      )
    case 'QueueClock':
      return example(
        t('When can the upgrade run?', '何时可以执行升级？'),
        t(
          'Queue the approved change Tuesday at noon. Move from hour 47 to 48 with no cancellation.',
          '周二中午将已通过的升级加入队列。假设未取消，从第 47 小时调到第 48 小时。'
        ),
        t('Hours queued', '已排队小时数'),
        44,
        52,
        1,
        47,
        (n) => ({
          input: String(n),
          bars: [
            [t('Elapsed hours', '已过小时数'), n],
            [t('Required hours', '要求小时数'), 48],
          ],
          note:
            n >= 48
              ? t(
                  'The delay has expired. An eligible caller must still execute the change.',
                  '等待期已满，仍需有权限的调用者执行变更。'
                )
              : t(
                  'The vote has passed, but execution must wait until Thursday noon.',
                  '表决已经通过，仍要等到周四中午才能执行。'
                ),
        })
      )
    case 'RouteCapacity':
      return example(
        t('Can the payment reach Chen?', '付款能到达小陈吗？'),
        t(
          'Alice can send Ben 80 units. Increase Ben’s outbound balance toward Chen past 60. Ignore fees and other routes.',
          '小艾能向小本发送 80。把小本向小陈可转出的余额调到超过 60。忽略费用和其他路径。'
        ),
        t('Second hop balance', '第二段可用余额'),
        20,
        120,
        10,
        40,
        (n) => ({
          input: String(n),
          bars: [
            [t('Route capacity', '整条路径可转金额'), Math.min(80, n)],
            [t('Payment requested', '付款金额'), 60],
          ],
          note:
            n >= 60
              ? t(
                  'Both hops can carry 60. Beyond 80 the first hop limits this route.',
                  '两段都能转出 60。超过 80 后，第一段成为瓶颈。'
                )
              : t(
                  'The first hop has enough, but the second cannot forward 60 in this direction.',
                  '第一段余额足够，第二段在这个方向上却转不出 60。'
                ),
        })
      )
    case 'ChannelBalance':
      return example(
        t('Which balance settles?', '按哪次余额结算？'),
        t(
          'Alice locks ten units. Advance one signed payment of one unit per round, then compare round 3 with round 8.',
          '小艾锁入 10 个单位。每轮双方签署一笔金额为 1 的付款，比较第 3 轮和第 8 轮。'
        ),
        t('Latest agreed round', '最新确认轮次'),
        0,
        10,
        1,
        3,
        (n) => ({
          input: String(n),
          bars: [
            [t('Alice’s balance', '小艾余额'), 10 - n],
            [t('Ben’s balance', '小本余额'), n],
          ],
          note: t(
            'Each signed update redistributes the same ten units. A cooperative close uses the latest split once.',
            '每次签名都重新分配这 10 个单位。双方合作关闭时，只按最后一次分配结算一次。'
          ),
        })
      )
    case 'Throughput':
      return example(
        t('Can a short burst distort TPS?', '短时峰值怎样影响 TPS？'),
        t(
          'All 6,000 transactions land in the first ten seconds. Extend the measurement window to a minute.',
          '6,000 笔交易集中在前 10 秒。把统计窗口延长到一分钟。'
        ),
        t('Seconds observed', '统计秒数'),
        10,
        60,
        5,
        10,
        (n) => ({
          input: String(n),
          bars: [
            [t('Window average (TPS)', '窗口平均 TPS'), 6000 / n],
            [t('Full minute (TPS)', '整分钟平均 TPS'), 100],
          ],
          note: t(
            'The count stays fixed while the denominator grows. Compare rates over matching windows.',
            '笔数不变，计算时的分母越来越大。比较吞吐量时要统一统计窗口。'
          ),
        })
      )
    case 'DisputeSteps':
      return example(
        t('How quickly can a dispute narrow?', '争议范围能缩小多快？'),
        t(
          'Start with 64 execution steps. Keep the disputed half each round until one step remains.',
          '从 64 个执行步骤开始，每轮保留有争议的一半，直到只剩一步。'
        ),
        t('Rounds completed', '已完成轮数'),
        0,
        6,
        1,
        2,
        (n) => ({
          input: String(n),
          bars: [
            [t('Before next split', '当前范围（步）'), 64 / 2 ** n],
            [t('After one more split', '再划分一次后（步）'), Math.max(1, 32 / 2 ** n)],
          ],
          note:
            n === 6
              ? t(
                  'One step remains. The verifier must now check that transition.',
                  '只剩一步，验证者现在需要检查这一步状态转换。'
                )
              : t(
                  'In this binary dispute model, comparing the midpoint removes half the range each round.',
                  '在这个二分模型中，每轮比较中间状态，排除一半范围。'
                ),
        })
      )
    case 'Conservation':
      return example(
        t('Can a transfer create five extra units?', '转账能凭空多出五个单位吗？'),
        t(
          'Start with 30 units. Alice ends with 10. Change Ben’s final balance from 20 to 25. No minting, burns or fees.',
          '起初共 30，转账后小艾剩 10。把小本的最终余额从 20 调到 25。没有增发、销毁或手续费。'
        ),
        t('Ben’s final balance', '小本最终余额'),
        15,
        25,
        1,
        20,
        (n) => ({
          input: String(n),
          bars: [
            [t('Before', '转账前总额'), 30],
            [t('After', '转账后总额'), 10 + n],
          ],
          note:
            n === 20
              ? t(
                  'The sum balances. A proof must also enforce the other rules, including authorization.',
                  '总额守恒。证明还需要满足授权等其他规则。'
                )
              : t(
                  'The sum changed. A proof enforcing conservation cannot certify this update.',
                  '总额发生变化。要求资产守恒的证明无法通过这次更新。'
                ),
        })
      )
    case 'FeedScale':
      return example(
        t('Where does the decimal point go?', '小数点应该放在哪？'),
        t(
          'Decode 123450000 using six decimals, then the example feed’s correct eight.',
          '先按 6 位小数解读 123450000，再改成示例数据源实际使用的 8 位。'
        ),
        t('Assumed decimals', '假设的小数位数'),
        6,
        9,
        1,
        6,
        (n) => ({
          input: String(n),
          bars: [
            [t('Decoded price', '解读出的价格'), 123450000 / 10 ** n],
            [t('Feed price', '数据源实际价格'), 1.2345],
          ],
          note: t(
            'Divide the raw integer by ten for each decimal place. Missing two places inflates the price a hundredfold.',
            '每增加一位小数就多除一次 10。少算两位会把价格放大 100 倍。'
          ),
        })
      )
    case 'Insurance':
      return example(
        t('Will the policy pay?', '保单会赔付吗？'),
        t(
          'Assume the flight is 130 minutes late. Move the oracle report from 119 to 120 minutes. All other conditions hold.',
          '假设航班实际延误 130 分钟，其他条件都满足。把预言机报告值从 119 调到 120 分钟。'
        ),
        t('Reported minutes', '报告延误分钟数'),
        115,
        135,
        1,
        119,
        (n) => ({
          input: String(n),
          bars: [
            [t('Reported delay (min)', '报告延误（分钟）'), n],
            [t('Trigger (min)', '赔付门槛（分钟）'), 120],
          ],
          note:
            n >= 120
              ? t(
                  'The reported delay meets the policy rule. The contract can authorize payment.',
                  '报告值达到保单门槛，合约可以批准赔付。'
                )
              : t(
                  'The flight qualifies in reality, but the contract only sees the lower reported value.',
                  '实际延误符合条件，但合约只能看到偏低的报告值。'
                ),
        })
      )
    case 'IntegerSplit':
      return example(
        t('Where does the remainder go?', '余数去了哪里？'),
        t(
          'Divide ten whole units among three recipients, then try five. Leave any remainder in the contract.',
          '把 10 个最小单位先分给 3 人，再分给 5 人。余数留在合约里。'
        ),
        t('Recipients', '收款人数'),
        2,
        10,
        1,
        3,
        (n) => ({
          input: String(n),
          bars: [
            [t('Units per recipient', '每人分得'), Math.floor(10 / n)],
            [t('Units left over', '剩余数量'), 10 % n],
          ],
          note: t(
            'Integer division drops the fractional part. Multiply each share by the recipient count and add the remainder to recover ten.',
            '整数除法舍去小数部分。把每人份额乘以人数，再加上余数，就得到 10。'
          ),
        })
      )
    case 'SupplyChange':
      return example(
        t('Can supply grow despite a burn?', '销毁后总量还会增加吗？'),
        t(
          'Start with 1,000 units and burn 100. Raise new issuance from 50 to 150.',
          '初始总量为 1,000，销毁 100。把新发行量从 50 调到 150。'
        ),
        t('New units issued', '新增发行量'),
        0,
        200,
        10,
        50,
        (n) => ({
          input: String(n),
          bars: [
            [t('Starting supply', '初始总量'), 1000],
            [t('Ending supply', '最终总量'), 900 + n],
          ],
          note: t(
            'Subtract the burn and add issuance. Only issuance above 100 increases the total here.',
            '先扣除销毁量，再加上发行量。这里增发超过 100，总量才会上升。'
          ),
        })
      )
    case 'Unlock':
      return example(
        t('Does an unlock raise the cap?', '解锁会提高上限吗？'),
        t(
          'Start with 200 circulating out of 1,000 issued. Release 100 locked tokens into circulation.',
          '已发行 1,000 枚，流通 200 枚。试着让 100 枚锁定代币进入流通。'
        ),
        t('Tokens released', '解锁进入流通的数量'),
        0,
        800,
        50,
        0,
        (n) => ({
          input: String(n),
          bars: [
            [t('Circulating', '流通量'), 200 + n],
            [t('Still locked', '仍锁定'), 800 - n],
          ],
          note: t(
            'Each release moves tokens between groups. Releasing 100 increases circulation by 50% while the 1,000 cap stays fixed.',
            '每次解锁都把代币从一组移到另一组。解锁 100 枚使流通量增加 50%，上限仍为 1,000 枚。'
          ),
        })
      )
    case 'PegGap':
      return example(
        t('Which route pays more?', '哪条路径到账更多？'),
        t(
          'Compare selling 100 tokens at $0.97 and $1 with redeeming at $1 each for a flat $1 fee. Assume eligibility, immediate settlement and no other costs.',
          '按 0.97 和 1 美元的单价卖出 100 枚，与按每枚 1 美元赎回、整笔收费 1 美元比较。假设有赎回资格、即时到账且没有其他费用。'
        ),
        t('Market cents per token', '市场单价（美分）'),
        95,
        105,
        1,
        97,
        (n) => ({
          input: String(n),
          bars: [
            [t('Sale proceeds ($)', '卖出到账（美元）'), n],
            [t('Net redemption ($)', '赎回净额（美元）'), 99],
          ],
          note: t(
            'At 99 cents the two routes tie. A quote below the dollar target alone cannot tell you which pays more.',
            '单价 99 美分时两条路径到账相同。仅凭市价低于一美元，还无法判断哪条路径更划算。'
          ),
        })
      )
    case 'FuelBudget':
      return example(
        t('Does a higher limit cost more?', '调高上限会多花钱吗？'),
        t(
          'A simple call needs 52,000 gas. Lower its limit from 80,000 to 51,000. Assume no refunds and a fixed gas price.',
          '假设调用需要 52,000 单位 gas，单价固定且无退款。把上限从 80,000 调低到 51,000。'
        ),
        t('Gas limit', 'Gas 上限'),
        40000,
        80000,
        1000,
        80000,
        (n) => ({
          input: String(n),
          bars: [
            [t('Gas consumed', '实际消耗'), Math.min(n, 52000)],
            [t('Unused gas', '未用额度'), Math.max(0, n - 52000)],
          ],
          note:
            n >= 52000
              ? t(
                  'The call succeeds. Raising the limit further leaves gas used unchanged.',
                  '调用成功。继续提高上限不会增加实际用量。'
                )
              : t(
                  'The top-level call runs out of gas. State changes roll back and the full limit is charged. An explicit revert can leave gas unused.',
                  '顶层调用耗尽 gas，状态回滚，按上限计费。主动执行 revert 则可能还有剩余 gas。'
                ),
        })
      )
    case 'NextNonce':
      return example(
        t('Can transaction 8 execute now?', '编号 8 的交易现在能执行吗？'),
        t(
          'A sender has used nonces 0 through 6. Advance the account’s next nonce to 8 and then 9. Assume ordinary Ethereum transfers.',
          '发送方已用过编号 0 到 6。把账户下一个可用编号调到 8，再调到 9。这里假设是普通以太坊转账。'
        ),
        t('Next account nonce', '账户下一个编号'),
        7,
        10,
        1,
        7,
        (n) => ({
          input: String(n),
          bars: [
            [t('Account expects', '账户要求的编号'), n],
            [t('Signed transaction', '已签交易编号'), 8],
          ],
          note:
            n === 8
              ? t(
                  'The number matches. Other checks such as funds still apply.',
                  '编号匹配，仍需通过余额等检查。'
                )
              : t(
                  'Compare the numbers. Below 8 the sender must fill the gap. Above 8 that position has already been used.',
                  '比较两个编号。账户编号小于 8 时还要补齐前面的交易，大于 8 时表示该位置已经用过。'
                ),
        })
      )
    case 'WalletPolicy':
      return example(
        t('When does one signature stop working?', '何时一个签名就不够了？'),
        t(
          'Try a family wallet that requires a second signature above 50 units. Increase the payment from 50 to 51.',
          '假设家庭钱包规定超过 50 就要两人签名。把付款额从 50 调到 51。'
        ),
        t('Payment amount', '付款金额'),
        45,
        55,
        1,
        50,
        (n) => ({
          input: String(n),
          bars: [
            [t('Signatures supplied', '已有签名'), 1],
            [t('Signatures required', '所需签名'), n > 50 ? 2 : 1],
          ],
          note:
            n > 50
              ? t(
                  'The wallet’s own policy requires another signer. This threshold is specific to the example.',
                  '钱包规则要求另一人签名。这个门槛只适用于本例。'
                )
              : t(
                  'One signature meets this wallet’s rule, including at exactly 50.',
                  '按照这个钱包的规则，金额恰好为 50 时一个签名也够。'
                ),
        })
      )
    case 'Relay':
      return example(
        t('Where are the ten tokens?', '这 10 枚代币在哪里？'),
        t(
          'Follow a lock-and-mint bridge. Step 1 locks ten tokens, step 2 relays the proof, step 3 verifies it and mints on B.',
          '跟踪锁定再铸造的桥。第 1 步锁定 10 枚，第 2 步传递证明，第 3 步在 B 链验证并铸造。'
        ),
        t('Step (0 = start)', '步骤（0 为起点）'),
        0,
        3,
        1,
        0,
        (n) => ({
          input: String(n),
          bars: [
            [t('Locked on A', 'A 链已锁定'), n ? 10 : 0],
            [t('Wrapped on B', 'B 链已铸造'), n === 3 ? 10 : 0],
          ],
          note:
            n === 3
              ? t(
                  'The ten locked tokens back the ten new representations. Only the latter are spendable by the recipient.',
                  '锁定的 10 枚为新铸造的 10 枚提供支持，收款人只能动用后者。'
                )
              : t(
                  'Check both records. Locking or relaying alone cannot credit the recipient on B.',
                  '要查看两条链的记录。仅锁定资产或传递证明都不会让 B 链收款人到账。'
                ),
        })
      )
    case 'AccountConflict':
      return example(
        t('Can two updates run together?', '两次更新能并行吗？'),
        t(
          'One program writes score account 2. Switch the other write from account 1 to 2. All other accounts are read-only.',
          '一个程序写入 2 号积分账户。把另一次写入从 1 号改为 2 号。其他账户均只读。'
        ),
        t('Second write target', '第二次写入的账户编号'),
        1,
        3,
        1,
        1,
        (n) => ({
          input: String(n),
          bars: [
            [t('Minimum sequential rounds', '最少执行轮数'), n === 2 ? 2 : 1],
            [t('Rounds if run separately', '逐笔执行轮数'), 2],
          ],
          note:
            n === 2
              ? t(
                  'Both writes need the same account. The runtime must order them.',
                  '两次写入都需要同一个账户，运行时必须安排先后顺序。'
                )
              : t(
                  'Independent writes can share one round in this model. Actual scheduling also depends on resources.',
                  '这里独立写入可以在同一轮完成，实际调度还取决于可用资源。'
                ),
        })
      )
    case 'SpendConflict':
      return example(
        t('Can both shops be paid?', '两家店都能收到钱吗？'),
        t(
          'Both payments spend the same ten-unit output in full. Switch which payment the accepted chain records first. Ignore fees.',
          '两笔付款都要花掉同一笔金额为 10 的输出。切换主链先记录的付款，忽略手续费。'
        ),
        t('First shop (1 café, 2 books)', '先收款（1 咖啡店，2 书店）'),
        1,
        2,
        1,
        1,
        (n) => ({
          input: String(n),
          bars: [
            [t('Café receives', '咖啡店收到'), n === 1 ? 10 : 0],
            [t('Bookshop receives', '书店收到'), n === 2 ? 10 : 0],
          ],
          note: t(
            'Once one payment consumes the output the other has no unspent input. Seeing both requests does not settle either one.',
            '一笔付款消耗输出后，另一笔就没有可用输入。看到两笔请求不代表已经结算。'
          ),
        })
      )
    case 'NodeLag':
      return example(
        t('Why do the balances disagree?', '为什么余额不同？'),
        t(
          'A transfer at block 104 raises the balance from 2 to 5. Move the slower node toward block 106 on the same chain.',
          '第 104 块有一笔入账，余额从 2 变为 5。让较慢的节点逐步同步到同一条链的第 106 块。'
        ),
        t('Slower node height', '较慢节点的高度'),
        101,
        106,
        1,
        102,
        (n) => ({
          input: String(n),
          bars: [
            [t('Slower node balance', '较慢节点显示的余额'), n < 104 ? 2 : 5],
            [t('Balance at 106', '第 106 块的余额'), 5],
          ],
          note:
            n < 104
              ? t(
                  'This node has not processed the deposit. Check which block each query used.',
                  '这个节点还没处理这笔入账。先检查两次查询各自使用的区块。'
                )
              : t(
                  'The readings agree as soon as the deposit appears, even before the node catches up completely.',
                  '节点只要处理了这笔入账，余额就一致了，即使还没完全同步。'
                ),
        })
      )
    case 'Snapshot':
      return example(
        t('Does buying later qualify?', '晚买还能领吗？'),
        t(
          'A pass must be held at the end of block 100. Move the purchase from block 99 to 101 and assume no resale.',
          '要求在第 100 块结束时持有通行证。把购买时间从第 99 块调到第 101 块，假设之后没有转卖。'
        ),
        t('Purchase block', '购买区块'),
        98,
        102,
        1,
        99,
        (n) => ({
          input: String(n),
          bars: [
            [t('Passes at snapshot', '快照时持有'), n <= 100 ? 1 : 0],
            [t('Passes at block 102', '第 102 块持有'), 1],
          ],
          note:
            n <= 100
              ? t(
                  'The snapshot includes this buyer. Claiming may still be a separate step.',
                  '快照包含这名买家，实际领取可能还要单独操作。'
                )
              : t(
                  'Today’s owner missed the cutoff. A later transfer cannot change a historical snapshot.',
                  '当前持有人错过了截止时间。之后的转让不会改变历史快照。'
                ),
        })
      )
    case 'SupplyRace':
      return example(
        t('Does admission guarantee an item?', '有资格就一定能买到吗？'),
        t(
          '500 eligible buyers each request one of 300 items. Compare positions 300 and 301 in execution order.',
          '500 名合资格买家各买一件，库存 300 件。比较执行顺序中的第 300 位和第 301 位。'
        ),
        t('Your position', '你的顺位'),
        296,
        304,
        1,
        300,
        (n) => ({
          input: String(n),
          bars: [
            [t('Stock before your turn', '轮到你前的库存'), Math.max(0, 301 - n)],
            [t('Stock after your turn', '轮到你后的库存'), Math.max(0, 300 - n)],
          ],
          note:
            n <= 300
              ? t(
                  'One item is available for you. The last successful buyer leaves zero stock.',
                  '你能买到一件。最后一位成功的买家会用完库存。'
                )
              : t(
                  'Eligibility still holds, but earlier purchases exhausted the inventory.',
                  '资格仍然有效，但前面的买家已经买完库存。'
                ),
        })
      )
    case 'PriceWindow':
      return example(
        t('Can a rising year end in a decline?', '全年上涨和近期回落能同时发生吗？'),
        t(
          'The index started at 100 and peaked at 160. Lower its closing level to 150 and compare both starting points.',
          '指数年初为 100，最高到过 160。把收盘值降到 150，比较两个起点。'
        ),
        t('Closing level', '收盘点位'),
        100,
        160,
        5,
        160,
        (n) => ({
          input: String(n),
          bars: [
            [t('Gain from 100 (%)', '相对 100 的涨幅（%）'), n - 100],
            [t('Drawdown from 160 (%)', '从 160 回撤的幅度（%）'), (160 - n) / 1.6],
          ],
          note: t(
            'At 150 the annual gain is 50% and the drawdown is 6.25%. The percentages use different denominators.',
            '收在 150 时，全年涨幅为 50%，从高点回撤 6.25%。两个百分比的分母不同。'
          ),
        })
      )
    case 'Backing':
      return example(
        t('How much of the vault do you represent?', '你的份额占金库多少？'),
        t(
          'Keep 20 equal shares. Increase total shares from 100 to 200 while the vault still holds one item.',
          '你持有 20 份等额份额。把总份额从 100 增至 200，金库里仍只有一件藏品。'
        ),
        t('Total shares', '总份额'),
        100,
        300,
        20,
        100,
        (n) => ({
          input: String(n),
          bars: [
            [t('Original share (%)', '原占比（%）'), 20],
            [t('New share (%)', '新占比（%）'), 2000 / n],
          ],
          note: t(
            'Doubling the denominator halves your fraction. Redemption rights depend on the vault rules.',
            '总份额翻倍，你的占比就减半。能否赎回藏品还取决于金库规则。'
          ),
        })
      )
    case 'SaleDepth':
      return example(
        t('Can a quoted price be realized?', '按报价能卖出多少钱？'),
        t(
          'Sell 100 tokens. Each pool starts at $5 per token. Reduce token reserves from 1,000 to 100 in a constant-product pool without fees.',
          '卖出 100 枚。每个池子的初始报价都是 5 美元。把恒定乘积池的代币储备从 1,000 降到 100，不计费用。'
        ),
        t('Initial token reserve', '初始代币储备'),
        100,
        1000,
        100,
        1000,
        (n) => ({
          input: String(n),
          bars: [
            [t('Quoted value ($)', '按报价估值（美元）'), 500],
            [t('Actual proceeds ($)', '实际卖出所得（美元）'), (500 * n) / (n + 100)],
          ],
          note: t(
            'With fewer reserves the same sale moves the price further. Thin liquidity alone cannot establish fraud.',
            '储备越少，同样的卖单对价格影响越大。仅凭流动性低无法认定欺诈。'
          ),
        })
      )
    case 'PoolDilution':
      return example(
        t('Does one address mean one owner?', '一个地址就代表一个人吗？'),
        t(
          'An address holds 10% of all tokens. Divide that balance equally among ten customers, then 100.',
          '某地址持有全部代币的 10%。假设由 10 名客户均分，再改成 100 名。'
        ),
        t('Customers', '客户数'),
        10,
        100,
        10,
        10,
        (n) => ({
          input: String(n),
          bars: [
            [t('Address share (%)', '地址占比（%）'), 10],
            [t('Per customer (%)', '每人占比（%）'), 10 / n],
          ],
          note: t(
            'The address balance stays visible. The ownership split in this example requires separate custody records.',
            '地址余额始终可见。本例中每人的实际归属份额还需要托管记录才能确认。'
          ),
        })
      )
    default:
      throw new Error(`Unknown dictionary demo: ${name}`)
  }
}
