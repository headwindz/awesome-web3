import {
  question as q,
  section as s,
  stage as f,
  type CourseLesson,
} from '../lesson-types'
export const defi: CourseLesson[] = [
  {
    id: 'stablecoins',
    chapter: 5,
    title: 'Stablecoins and backing',
    lead: 'A price target needs a mechanism. Follow issuance, backing, redemption, and the ways they can come apart.',
    objectives: [
      'Compare reserve-backed and crypto-collateralized models',
      'Separate market price from redemption value',
      'Identify issuer, collateral, and liquidity dependencies',
    ],
    sections: [
      s(
        'Stable is a target, not a property of a ticker',
        'A stablecoin aims to track a reference such as a currency. Its token balance is still a record governed by a particular contract and issuer or protocol. Maintaining the target requires assets, incentives, redemption arrangements, or other mechanisms. A dollar-like name does not prove that each token can always be exchanged for one dollar by every holder.'
      ),
      s(
        'Reserve-backed issuance creates a claim structure',
        'A simplified issuer receives 100 dollars, holds permitted reserve assets, and issues 100 tokens. Eligible customers may redeem tokens under the issuer’s terms, with tokens removed from circulation. Actual reserves can involve banks, custodians, liquid instruments, and legal entities. The holder needs to understand who can redeem, what obligations exist, and what happens if access to the reserve is disrupted.'
      ),
      s(
        'Crypto collateral replaces some dependencies with others',
        'A protocol can issue a stable asset against onchain collateral worth more than the debt. Falling collateral prices can trigger liquidation, while oracle quality and market liquidity affect execution. The overcollateralization buffer absorbs some movement, but cannot guarantee every stressed outcome. Systems that depend heavily on confidence in a related token can create feedback loops when confidence falls.'
      ),
      s(
        'Trading price and redemption are connected but distinct',
        'If a token trades below its target, eligible arbitrageurs may buy it cheaply and redeem it, supporting price convergence. That mechanism depends on redemption access, cost, speed, and confidence that reserves can be obtained. A temporary market discount can reflect liquidity stress; a lasting discount may reflect deeper doubts. A price chart alone does not reveal which dependency failed.'
      ),
      s(
        'Map the full promise',
        'Inspect reserve composition and reporting, legal redemption terms, freeze or blacklist powers, supported networks, and bridge exposure. A wrapped version can add a separate custodian or bridge on top of the issuer. Holding a stablecoin does not automatically provide deposit insurance or eliminate currency and operational risk. Name the exact token and redemption route rather than evaluating the category as one product.'
      ),
    ],
    demo: {
      kind: 'bridge',
      title: 'Issuance and redemption should reconcile',
      labels: [
        'Reserve assets',
        'Circulating tokens',
        'Redemption request',
        'Market / claim',
      ],
      note: 'Fictional fully reserve-backed issuer with zero fees. Actual rights and reserve rules vary.',
      stages: [
        f(
          'Issue',
          'Receive backing before issuance',
          'The example issuer receives 100 reserve units and issues 100 tokens.',
          ['100 dollars', '100 tokens', 'None', 'Target $1'],
          'Backed issuance'
        ),
        f(
          'Trade',
          'The secondary price moves',
          'A market discount does not itself change the issuer’s reserve or circulating supply.',
          ['100 dollars', '100 tokens', 'None', 'Trades at $0.98'],
          'Price ≠ reserve'
        ),
        f(
          'Redeem',
          'An eligible holder redeems 20',
          'Twenty tokens are removed while 20 reserve units are paid out. This depends on access to the redemption process.',
          ['80 dollars', '80 tokens', '20 paid', '80 claims remain'],
          'Reconciled'
        ),
        f(
          'Disrupt',
          'Access can fail while tokens remain',
          'An inaccessible banking path can prevent timely payment even if reports show assets. The nature of the problem needs evidence.',
          ['80 reported', '80 tokens', 'Delayed', 'Liquidity / access risk'],
          'Inspect the dependency'
        ),
      ],
    },
    questions: [
      q(
        'Does a $1 ticker guarantee redemption for every holder?',
        'No. Check the mechanism and eligibility terms.',
        'Yes, ticker symbols are binding protocol guarantees.',
        'Only when a wallet shows a dollar icon.',
        'A target, market price, and redemption right differ.'
      ),
      q(
        'What may a bridged stablecoin add?',
        'Bridge and representation risks beyond the original issuer.',
        'Automatic deposit insurance.',
        'A guarantee of identical redemption access.',
        'The representation has its own dependency path.'
      ),
      q(
        'Why might arbitrage fail to restore a peg promptly?',
        'Redemption can be restricted, costly, delayed, or uncertain.',
        'Arbitrage never needs capital.',
        'Market price is fixed by the token name.',
        'The link between trading and reserves depends on an accessible conversion mechanism.'
      ),
    ],
    takeaway:
      'Ask what supports the target and who can perform the conversion. Stability depends on an operational chain of promises.',
    transfer:
      'Two tokens both trade at $1. Compare their backing, redemption access, administrator powers, and network representations.',
    resources: ['stable', 'bridges', 'mit'],
  },
  {
    id: 'swaps-pools',
    chapter: 5,
    title: 'Swaps and liquidity pools',
    lead: 'Trade against reserves and watch the price move. A larger order changes the pool more.',
    objectives: [
      'Calculate a simple constant-product swap',
      'Separate price impact, slippage, and fees',
      'Explain an LP’s changing asset mix',
    ],
    sections: [
      s(
        'The counterparty is a pool of assets',
        'In a simple automated market maker, a contract holds two assets supplied by liquidity providers. A trader deposits one and receives the other according to a pricing rule. Our fictional pool starts with 100 X and 1,000 Y. The ratio gives an initial marginal price of 10 Y per X. This is a model of a basic constant-product pool, not every exchange design.'
      ),
      s(
        'Follow the invariant',
        'Ignoring fees, x × y remains 100,000. If a trader adds 10 X, the new X reserve is 110 and the new Y reserve is 100,000 ÷ 110, about 909.09. The trader receives about 90.91 Y, less than the 100 Y suggested by multiplying the initial marginal price by ten. The trade itself changes the reserves and therefore the execution price.'
      ),
      s(
        'Price impact differs from slippage',
        'Price impact is the change caused by the order relative to available liquidity. Slippage commonly describes the difference between a quoted and actual execution result, including changes before execution. A minimum-output condition can cause the operation to revert if the result is worse than the user permits. It does not make the pool deep enough to fulfill an unrealistic price.'
      ),
      s(
        'LPs hold an evolving inventory',
        'A liquidity provider owns a claim on a changing mix of reserves and earns applicable fees. As external prices change, arbitrage trades alter the pool’s composition. The resulting value can differ from simply holding the original assets, often discussed as impermanent loss or divergence loss. Fees may compensate, but do not guarantee that supplying liquidity outperforms holding.'
      ),
      s(
        'Actual pools add more parameters',
        'Concentrated liquidity restricts positions to chosen price ranges. Some pools use different invariants, dynamic fees, or hooks. Tokens can have transfer restrictions or unusual behavior. The displayed yield can exclude inventory changes, gas, and reward-token price changes. Understand the pool design, range, fee rules, and exit liquidity before treating its statistics as a simple savings return.'
      ),
    ],
    demo: {
      kind: 'pool',
      title: 'Change the order size; watch the reserves',
      control: 'swap',
      labels: [
        'X reserve',
        'Y reserve',
        'Trader receives',
        'Average execution',
      ],
      note: 'Fictional constant-product pool. No trading fees, gas, taxes, or external price changes. Values are rounded.',
      stages: [
        f(
          'Before',
          'Start from 100 X and 1,000 Y',
          'The initial marginal price is 10 Y per X. The product is 100,000.',
          ['100 X', '1,000 Y', 'Nothing yet', '10 Y per X'],
          'Initial reserves'
        ),
        f(
          'Quote',
          'Choose how much X to sell',
          'The control changes the input. A larger order consumes proportionally more Y liquidity.',
          ['100 X', '1,000 Y', 'Quote pending', 'Initial price 10'],
          'Order selected'
        ),
        f(
          'Swap',
          'Keep the product constant',
          'X enters; Y leaves. Read the actual reserve change and output rather than multiplying by the old price.',
          ['110 X', '909.09 Y', '90.91 Y', '9.09 Y per X'],
          'Reserves updated'
        ),
        f(
          'Compare',
          'The next marginal price is different',
          'The new reserve ratio is lower. Price impact follows the order size relative to pool depth.',
          ['110 X', '909.09 Y', '90.91 Y', 'Next price 8.26'],
          'Price moved'
        ),
      ],
    },
    questions: [
      q(
        'Ignoring fees, what Y remains after adding 10 X to 100 X / 1,000 Y?',
        'About 909.09 Y.',
        'Exactly 900 Y.',
        'Exactly 1,100 Y.',
        'Keep x × y = 100,000, so y = 100,000 / 110.'
      ),
      q(
        'What does a minimum-output condition do?',
        'Rejects execution below the permitted output under the rule.',
        'Creates extra pool reserves.',
        'Guarantees no gas cost on a revert.',
        'It constrains execution, not market liquidity or all costs.'
      ),
      q(
        'Does earning LP fees guarantee outperforming holding the assets?',
        'No. Inventory changes and other costs also matter.',
        'Yes, fees eliminate every loss.',
        'Only when there are two tokens.',
        'Evaluate total position value, not fee income alone.'
      ),
    ],
    takeaway:
      'A swap changes the market it uses. Quotes, execution conditions, liquidity depth, and inventory risk belong together.',
    transfer:
      'Compare selling 1 X and 50 X into the same pool. Explain why the average price differs without blaming a random fee.',
    resources: ['uniswap', 'mev', 'hub'],
  },
  {
    id: 'lending-collateral',
    chapter: 5,
    title: 'Lending and collateral',
    lead: 'A loan can become liquidatable even when the borrower never misses a scheduled payment.',
    objectives: [
      'Calculate a simplified health factor',
      'Separate borrow limits from liquidation thresholds',
      'Trace price, oracle, liquidity, and liquidation dependencies',
    ],
    sections: [
      s(
        'Collateral enables rules without ordinary credit assessment',
        'A lending protocol can let a user supply collateral and borrow another asset under predefined constraints. The lender depends on collateral value and enforcement rather than only a borrower’s promise. Supplied assets may earn interest funded by borrowers, subject to the pool’s rules. The supplied balance is a claim on a lending mechanism with contract, asset, and liquidity risks.'
      ),
      s(
        'A buffer protects the position',
        'Our example starts with collateral worth 1,000 dollars, debt of 500, and a fictional liquidation threshold of 80%. A simplified health factor is collateral value × threshold ÷ debt: 1,000 × 0.8 ÷ 500 = 1.6. Below 1, the position is eligible for liquidation in this model. The initial borrowing limit can be more conservative than that threshold; the two parameters serve different jobs.'
      ),
      s(
        'Both sides of the ratio can move',
        'A collateral price drop reduces the numerator. Interest or a rise in the debt asset’s value can increase the denominator. Correlations can change during stress. A borrower who remembers only the original dollar figures may miss a growing risk. The protocol usually relies on oracle values and its own accounting, not whatever price a user happens to see on another website.'
      ),
      s(
        'Liquidators enforce the rule through markets',
        'A liquidator can repay permitted debt and receive collateral under the protocol’s incentive rules. Actual close factors, bonuses, caps, and available liquidity vary by system and market. Liquidation is not a free reset for the borrower: it can remove collateral on unfavorable terms. Severe market moves or unavailable liquidity can also create bad debt and losses for others.'
      ),
      s(
        'Withdrawal depends on remaining constraints',
        'Supplying an asset does not always mean it can be withdrawn instantly in every condition. Outstanding debt can constrain collateral removal, and pool utilization can constrain available liquidity. Read the position as a coupled system: collateral, debt, interest, oracle, threshold, and liquidation markets. A high quoted supply yield does not cancel those dependencies.'
      ),
    ],
    demo: {
      kind: 'collateral',
      title: 'Move collateral value toward the liquidation boundary',
      control: 'collateral',
      labels: ['Collateral value', 'Debt', 'Threshold', 'Health factor'],
      note: 'Fictional single-asset model at an 80% threshold and fixed $500 debt. Actual protocol rules vary.',
      stages: [
        f(
          'Supply',
          'Begin with a collateral buffer',
          'At $1,000 collateral, the simplified ratio is 1.6.',
          ['$1,000', '$500', '80%', '1.60'],
          'Above threshold'
        ),
        f(
          'Borrow',
          'Track the debt separately',
          'Debt is a liability. It does not disappear when the collateral’s market price falls.',
          ['$1,000', '$500', '80%', '1.60'],
          'Debt outstanding'
        ),
        f(
          'Reprice',
          'Apply a changed collateral price',
          'Move the control to test the ratio. Crossing below 1 makes liquidation possible under this model.',
          ['$600', '$500', '80%', '0.96'],
          'Check eligibility'
        ),
        f(
          'Interpret',
          'Eligibility is not the exact liquidation outcome',
          'A protocol’s detailed rules and market conditions determine what can be repaid and seized. The lab shows eligibility only.',
          ['$600', '$500', '80%', '0.96'],
          'Eligible, not executed'
        ),
      ],
    },
    questions: [
      q(
        'What is 1,000 × 0.8 ÷ 500?',
        '1.6.',
        '0.4.',
        '2.8.',
        'The liquidation-weighted collateral is $800 against $500 of debt.'
      ),
      q(
        'Can liquidation risk rise without a missed scheduled payment?',
        'Yes. Collateral, debt prices, and accrued interest can change.',
        'No. Only a late bank payment matters.',
        'Only after disconnecting a wallet.',
        'The position is monitored through value and protocol rules.'
      ),
      q(
        'Does eligibility tell you the exact collateral seized?',
        'No. Detailed liquidation rules and execution matter.',
        'Yes, every protocol always seizes everything.',
        'Yes, every protocol seizes exactly half.',
        'Threshold crossing and actual liquidation are distinct stages.'
      ),
    ],
    takeaway:
      'A loan is a changing ratio connected to oracles and markets, not a static pair of deposit and borrow numbers.',
    transfer:
      'A borrower says “I still own the same number of ETH, so my risk is unchanged.” Explain the missing variables.',
    resources: ['aave', 'oracle', 'security'],
  },
  {
    id: 'yield-sources',
    chapter: 5,
    title: 'Where do returns come from?',
    lead: 'Trace who pays a return before comparing percentages.',
    objectives: [
      'Distinguish fees, interest, issuance, and subsidies',
      'Separate nominal units from economic value',
      'Identify layered risk in a yield strategy',
    ],
    sections: [
      s(
        'Start with the payer',
        'Borrowing interest is paid by borrowers. Swap fees come from traders. Staking rewards follow a network’s issuance and fee rules. Incentive tokens may be distributed by a project treasury. These sources have different sustainability and risk characteristics. A percentage on an interface combines assumptions about time, prices, compounding, utilization, and future rewards. It is not a complete explanation of the economic activity.'
      ),
      s(
        'A subsidy can raise the number without creating outside revenue',
        'Suppose a strategy earns 5 fictional dollars of borrower interest and distributes reward tokens currently valued at 15 dollars on a 1,000-dollar position. The headline return is 2% for that period before costs. Only one quarter came from the observed borrower payment. If reward-token prices halve, the same number of distributed tokens contributes half as much dollar value.'
      ),
      s(
        'APR and APY depend on assumptions',
        'APR is commonly a simple annualized rate. APY includes an assumed compounding schedule. A variable rate observed over a short interval may not persist for a year. Reinvestment may incur gas, slippage, and transaction risk. The unit of account also matters: earning more tokens can coincide with a lower total dollar value if their price falls.'
      ),
      s(
        'Strategies stack dependencies',
        'A vault can lend one asset, receive a receipt token, pledge it elsewhere, and add incentives. Every extra layer introduces contracts, administrators, oracle paths, collateral dynamics, and liquidity constraints. A receipt token is not identical to cash in hand. The unwind may fail or become expensive precisely when many participants want to leave at once.'
      ),
      s(
        'Compare after costs and stress',
        'Read the source of gross revenue, distribution rules, fees, asset exposure, and withdrawal conditions. Consider what happens when borrowing demand falls, rewards stop, prices move, or a contract is paused. For educational analysis, compare mechanisms rather than recommending a product based on a headline rate. A plausible payer explains a return source; it does not guarantee preservation of principal.'
      ),
    ],
    demo: {
      kind: 'allocation',
      title: 'Decompose a headline return',
      labels: [
        'Borrower interest',
        'Reward subsidy',
        'Gross period return',
        'Risk still present',
      ],
      note: 'Invented one-period returns on $1,000. No annualization, compounding, fees, or investment recommendation.',
      stages: [
        f(
          'Headline',
          'Start from the advertised number',
          'The interface shows $20 of gross return, but the source is not yet explained.',
          ['Unknown', 'Unknown', '$20 · 2%', 'Not assessed'],
          'Headline only'
        ),
        f(
          'Trace',
          'Identify who paid',
          'Borrowers paid $5. The project distributed tokens marked at $15. These are different funding sources.',
          ['$5', '$15 at current price', '$20 · 2%', 'Multiple dependencies'],
          'Sources separated'
        ),
        f(
          'Reprice',
          'Reward-token value falls',
          'The token count is unchanged, but its dollar contribution falls to $7.50.',
          [
            '$5',
            '$7.50 after repricing',
            '$12.50 · 1.25%',
            'Asset price exposure',
          ],
          'Units ≠ value'
        ),
        f(
          'Stop rewards',
          'The subsidy ends',
          'If interest is otherwise unchanged, the remaining gross return is $5. Future rates still depend on demand.',
          ['$5', '$0', '$5 · 0.5%', 'Principal not guaranteed'],
          'Ask what persists'
        ),
      ],
    },
    questions: [
      q(
        'Which source is directly paid by borrowers?',
        'Lending interest.',
        'Every reward-token distribution.',
        'Every increase in a token’s quoted price.',
        'Identify the actual payer instead of inferring from a headline rate.'
      ),
      q(
        'Reward-token count stays fixed while its price halves. What happens?',
        'Its marked dollar contribution halves.',
        'The dollar return is unchanged by definition.',
        'Principal automatically doubles.',
        'Token units and economic value differ.'
      ),
      q(
        'Does APY guarantee its compounding assumptions will hold?',
        'No. Rates, costs, and reinvestment can change.',
        'Yes, it is a contractual fixed payment in every app.',
        'Only if the app has a vault icon.',
        'An annualized illustration is not a prediction or safety guarantee.'
      ),
    ],
    takeaway:
      'Identify the payer, the unit, the duration, the costs, and the failure path behind every return.',
    transfer:
      'Break a hypothetical 12% yield into fees, interest, and incentives. Which parts disappear if new token rewards stop?',
    resources: ['aave', 'uniswap', 'pos', 'mit'],
  },
]
