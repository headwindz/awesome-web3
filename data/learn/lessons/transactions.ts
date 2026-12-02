import {
  question as q,
  section as s,
  stage as f,
  type CourseLesson,
} from '../lesson-types'
export const transactions: CourseLesson[] = [
  {
    id: 'sign-broadcast',
    chapter: 2,
    title: 'Signing and broadcasting',
    lead: 'A transaction has a life before the ledger changes. Trace the authorization, delivery, and execution boundaries.',
    objectives: [
      'Interpret recipient, value, data, and nonce',
      'Distinguish signing from broadcasting',
      'Explain replacement with the same nonce',
    ],
    sections: [
      s(
        'Build an exact request',
        'For a simple Ethereum account, a transaction describes a destination, value, nonce, fee settings, and possibly input data. The destination may be a person’s account or a contract. Input data can instruct a contract to perform an action. A transaction that sends zero ETH can still make an important contract call. The visible ETH value alone does not describe all possible effects.'
      ),
      s(
        'Sign before delivery',
        'The wallet prepares a defined representation and asks the signer to authorize it. A hardware signer can keep private key operations separate from the browsing device. Signing produces evidence that a verifier can check; it does not require sending the secret to the network. If the user never broadcasts the transaction, this authorization alone does not change the chain’s account balances.'
      ),
      s(
        'Broadcast to a node, then propagate',
        'A wallet commonly sends the signed request through an RPC provider. Nodes can validate and relay it to peers. Their pending pools are local views, not one universal queue. A provider can reject, delay, or fail to relay a request. Seeing a transaction hash can identify a request without proving that it was included or that its intended operation succeeded.'
      ),
      s(
        'Nonce creates an account sequence',
        'In this simplified account model, the next accepted transaction consumes the next nonce. Two competing transactions with the same account nonce cannot both execute in the same canonical history. A replacement may change fees or destination while retaining that nonce, subject to node policies. A “cancel” is usually another competing request, not a command that deletes the original from every participant.'
      ),
      s(
        'Delivery is not a service guarantee',
        'A valid transaction can wait if its fees are unsuitable, an earlier nonce is missing, or producers do not include it. Private delivery paths can change who observes the request before inclusion. Neither a public nor private route guarantees immediate settlement. Read the final receipt and resulting state rather than treating a wallet’s sending animation as completion.'
      ),
    ],
    demo: {
      kind: 'execution',
      title: 'From unsigned intent to an included request',
      labels: ['Request', 'Signer', 'Network queue', 'Account nonce'],
      note: 'Ethereum-style account sequence. Delivery and replacement policies vary between providers.',
      stages: [
        f(
          'Prepare',
          'Assemble an unsigned draft',
          'The request is editable; no signer has authorized it yet.',
          ['Bob · 0.25 ETH', 'Not authorized', 'Not seen', 'Next: 7'],
          'Draft'
        ),
        f(
          'Sign',
          'Authorize the exact fields',
          'The signer creates authorization for nonce 7. Account state remains unchanged.',
          ['Bob · 0.25 ETH', 'Signature ready', 'Not seen', 'Next: 7'],
          'Signed'
        ),
        f(
          'Relay',
          'A node receives and relays it',
          'The request becomes visible to some pending pools. Receipt is not execution.',
          ['Signed request', 'Key stays local', 'Pending locally', 'Next: 7'],
          'Broadcast'
        ),
        f(
          'Include',
          'Execute in an accepted block',
          'Successful inclusion consumes nonce 7. The account’s next nonce becomes 8.',
          ['Executed once', 'Signature checked', 'Included', 'Next: 8'],
          'Included'
        ),
      ],
    },
    questions: [
      q(
        'What does signing alone change?',
        'It creates authorization for defined fields.',
        'It finalizes the transfer.',
        'It sends the private key to validators.',
        'Delivery and execution are later boundaries.'
      ),
      q(
        'Two requests use the same account nonce. Can both execute in one accepted history?',
        'No, under this account sequence model.',
        'Yes, if both have high fees.',
        'Yes, if both are shown in a wallet.',
        'One accepted use consumes that nonce.'
      ),
      q(
        'Does zero ETH value imply no asset effect?',
        'No. Contract data can request token transfers or other actions.',
        'Yes, every zero-value transaction is harmless.',
        'Only if the sender is new.',
        'Read the call, not just the native value.'
      ),
    ],
    takeaway:
      'Intent, signature, relay, inclusion, and result are distinct evidence milestones.',
    transfer:
      'A wallet displays a hash but an explorer cannot find it. Give two plausible explanations without assuming the funds moved.',
    resources: ['tx', 'accounts'],
  },
  {
    id: 'fees-gas',
    chapter: 2,
    title: 'Fees and gas',
    lead: 'Separate the amount of work from its unit price, and a spending cap from the actual bill.',
    objectives: [
      'Calculate a simple gas fee',
      'Distinguish gas limit, gas used, and price',
      'Explain why an included revert can still cost gas',
    ],
    sections: [
      s(
        'Gas measures work, not money by itself',
        'Gas is a metering unit for execution. Different operations consume different amounts. A plain Ethereum transfer between simple accounts is commonly modeled as 21,000 gas; contract interactions can require much more. The gas limit bounds how much execution work the transaction may consume. It is not an amount of ETH and is not interchangeable with a fee-per-gas setting.'
      ),
      s(
        'The bill combines quantity and price',
        'In our illustration, 21,000 gas at 10 gwei per gas costs 210,000 gwei, or 0.00021 ETH. A gwei is one billionth of an ETH. For the standard fee-market model, the effective execution price depends on the block’s base fee and the allowed priority payment, constrained by the sender’s cap. The maximum budget is not necessarily the actual amount charged.'
      ),
      s(
        'Why the price changes',
        'Users compete for limited block resources. Base fees adjust according to protocol rules as demand changes. A priority fee can influence producer incentives, but does not make an invalid transaction valid or guarantee inclusion at an exact time. Fee estimation is a prediction under uncertainty. Increasing the amount sent is different from increasing the execution work, especially for a simple transfer.'
      ),
      s(
        'Failure can still consume resources',
        'If an included contract call reverts, its intended state changes are rolled back, but work already performed can still be charged. A transaction rejected before inclusion is a different case. Running out of gas also differs from a normal successful call. Explain failure by identifying when it happened and which resources the network already spent checking or executing it.'
      ),
      s(
        'Keep the fee model in context',
        'An execution fee may not be the whole user cost. Rollups can include data-publication costs, applications may charge their own fees, and sponsored account systems can place payment responsibilities elsewhere. In the lab, Alice pays a plain base-layer transfer fee. Do not generalize its number to a bridge, swap, deployment, or every network. Check the units and the payer each time.'
      ),
    ],
    demo: {
      kind: 'allocation',
      title: 'Build the bill from units and price',
      control: 'gas',
      labels: [
        'Gas used',
        'Price per gas',
        'Execution fee',
        'Total with 0.25 ETH',
      ],
      note: 'Illustrative execution fee only. Base fee, tips, and other network-specific costs are simplified.',
      stages: [
        f(
          'Units',
          'Count execution units',
          'The same plain transfer uses 21,000 units in this model. A gas unit is not an ETH.',
          ['21,000 gas', '10 gwei', 'Not calculated', 'Not calculated'],
          'Quantity'
        ),
        f(
          'Price',
          'Choose an effective unit price',
          'Change the control to see the price component. We hold work constant.',
          ['21,000 gas', '10 gwei', 'Not calculated', 'Not calculated'],
          'Unit price'
        ),
        f(
          'Multiply',
          'Multiply, then convert units',
          'Gas times gwei per gas yields gwei. Divide by one billion to get ETH.',
          ['21,000 gas', '10 gwei', '0.00021 ETH', '0.25021 ETH'],
          'Actual illustration'
        ),
        f(
          'Compare',
          'A cap is a ceiling',
          'A higher maximum cap permits a higher price; it does not necessarily cause the full cap to be charged.',
          ['21,000 gas', '10 gwei', '0.00021 ETH', '0.25021 ETH'],
          'Budget ≠ bill'
        ),
      ],
    },
    questions: [
      q(
        '21,000 gas at 10 gwei costs how much?',
        '0.00021 ETH.',
        '21,000 ETH.',
        '10 ETH.',
        '21,000 × 10 ÷ 1,000,000,000 = 0.00021.'
      ),
      q(
        'An included contract call reverts. Can a fee remain?',
        'Yes. Execution work can still be charged.',
        'No, every failed call is free.',
        'Only if it transfers an NFT.',
        'Reverting the intended changes does not erase resources consumed.'
      ),
      q(
        'What does a higher fee cap guarantee?',
        'Only more permitted budget, not exact inclusion timing.',
        'Immediate finality.',
        'That the full cap is always spent.',
        'Budget limits and actual market conditions are separate.'
      ),
    ],
    takeaway:
      'Fee = metered work × effective price, with context-specific extra costs and payment rules.',
    transfer:
      'A swap estimate shows more gas than a plain transfer. Explain why the amount of money swapped is not the only relevant variable.',
    resources: ['gas', 'tx'],
  },
  {
    id: 'settlement',
    chapter: 2,
    title: 'Pending, included, and finalized',
    lead: 'Decide what has actually happened before treating a payment as settled.',
    objectives: [
      'Distinguish pending, inclusion, and finality',
      'Explain reorganization risk',
      'Compare confirmation depth with checkpoint finality',
    ],
    sections: [
      s(
        'Pending describes an observation',
        'A pending transaction has been seen but is not yet included in the relevant accepted history. Different nodes may know different requests. A pending label in a wallet is not a reservation of coins recognized by all participants. A request can be dropped, replaced, delayed, or rejected. It may never become an accepted state change.'
      ),
      s(
        'Included adds a block-level result',
        'Once included, a receipt and block identify the execution result. A successful result means the operation followed the contract or account rules at that position in the block. Inclusion can still be temporary if the block is displaced during a chain reorganization. A business accepting payment needs to decide how much uncertainty it is willing to tolerate for that particular transaction.'
      ),
      s(
        'Finality depends on the network',
        'Bitcoin is commonly interpreted through accumulating proof of work and confirmation depth, which changes the difficulty of replacing history rather than creating an absolute mathematical impossibility. Ethereum’s proof-of-stake system also has checkpoint finality under its voting and security assumptions. The words “six confirmations” and “finalized” do not express one universal rule across chains.'
      ),
      s(
        'A reorganization changes accepted history',
        'Nodes can replace a short recent branch with a competing branch selected by the protocol. A previously observed transaction may reappear in another block or return to a pending state. Applications must handle this possibility. A transaction receipt should be interpreted with its block context and network status, especially when value is large or an external action is difficult to reverse.'
      ),
      s(
        'Layered settlement adds more milestones',
        'A rollup may offer an early sequencer acknowledgment before its batch is published or accepted on the base layer. A withdrawal may involve an additional challenge or proof process. A fast interface response can be useful, but it is not identical to every later security milestone. Ask which layer accepted the action and what evidence is still outstanding.'
      ),
    ],
    demo: {
      kind: 'chain',
      title: 'Watch the confidence boundary move',
      labels: ['Request', 'Observed block', 'Later history', 'Evidence'],
      note: 'Conceptual stages, not real timing or a promise about confirmations required.',
      stages: [
        f(
          'Pending',
          'A node sees the request',
          'There is no inclusion evidence yet.',
          ['Pending', 'None', 'None', 'Local observation'],
          'Not settled'
        ),
        f(
          'Include',
          'A block records success',
          'The result exists in an observed block, but this recent history may still be replaced.',
          ['Success', 'Block A', 'No later block', 'Receipt in A'],
          'Included'
        ),
        f(
          'Reorg',
          'A competing branch replaces A',
          'The request must be tracked again. A receipt from A alone is no longer sufficient for canonical inclusion.',
          [
            'Recheck',
            'Block B replaces A',
            'New branch',
            'Old receipt displaced',
          ],
          'Reorganized'
        ),
        f(
          'Finalize',
          'Reach the network’s later milestone',
          'In this Ethereum-style illustration, checkpoint finality is a separate event from execution. It does not execute the payment a second time.',
          [
            'Included again',
            'Accepted block',
            'Checkpoint finalized',
            'Later settlement evidence',
          ],
          'Finalized'
        ),
      ],
    },
    questions: [
      q(
        'Does a pending label guarantee eventual inclusion?',
        'No. The request may be delayed, replaced, or dropped.',
        'Yes, within the next block.',
        'Yes, once any app shows a hash.',
        'Pending is an observation, not a settlement guarantee.'
      ),
      q(
        'Does finality charge the same transfer again?',
        'No. It is a later confidence milestone.',
        'Yes, once per validator.',
        'Only when the recipient changes apps.',
        'Execution and settlement evidence are distinct.'
      ),
      q(
        'Can a rollup’s fast acknowledgment precede base-layer settlement?',
        'Yes. Identify which layer has accepted the action.',
        'No, every layer settles simultaneously.',
        'Only for zero-value transactions.',
        'Layered systems expose multiple milestones.'
      ),
    ],
    takeaway:
      'Name the evidence and the layer. A status label is useful only when its security meaning is understood.',
    transfer:
      'Design the status labels for a payment receipt without implying that a sequencer acknowledgment is final base-layer settlement.',
    resources: ['tx', 'pos', 'bitcoin', 'optimistic'],
  },
  {
    id: 'block-explorer',
    chapter: 2,
    title: 'Reading a block explorer',
    lead: 'Treat the explorer as a structured evidence viewer, and learn which questions its fields can and cannot answer.',
    objectives: [
      'Identify the network and transaction',
      'Read receipt status, logs, and token movements',
      'Separate public data from attribution and safety claims',
    ],
    sections: [
      s(
        'Establish the scope before reading the numbers',
        'Start with the network, transaction hash, and record type. The same address format can appear on different EVM networks with different state. A transaction hash identifies a specific encoded request, while an address identifies an account or contract context. A screenshot that omits the chain can be misleading even when all the visible numbers are accurate.'
      ),
      s(
        'Read the transaction and its receipt together',
        'The sender, destination, native value, input data, nonce, and fee fields describe a request. The receipt reports execution status, block context, gas usage, and emitted logs. A successful receipt means execution did not revert; it does not promise that a token is valuable or that the user received a fair price. A contract destination may call other contracts during execution.'
      ),
      s(
        'Token movement needs contract context',
        'A zero-ETH transaction can move tokens through a contract call. Token transfer views are often reconstructed from contract events and indexed data. Identify the token contract, decimals, amounts, and counterparties. A ticker symbol and logo can be copied. Logs are useful evidence, but a malicious contract can emit misleading events or implement nonstandard behavior. Verify the actual asset and relevant state.'
      ),
      s(
        'Labels are interpretations',
        'Explorer labels, verified-source indicators, and decoded method names improve readability. They are maintained by tools and data providers, not guaranteed by the base protocol. Published source matching deployed bytecode helps inspection; it is not proof of safe logic, harmless administrator powers, or honest offchain promises. A transaction to a labeled address still needs its effect examined.'
      ),
      s(
        'Build a repeatable reading sequence',
        'Ask: which network, which request, which block, success or revert, what assets changed, what did it cost, and what settlement evidence exists? Use a second independent data path when the evidence matters. Do not infer a person’s identity solely from an address. A public record can demonstrate a transfer without proving why it happened or who ultimately controls the parties.'
      ),
    ],
    demo: {
      kind: 'document',
      title: 'Inspect a fictional transaction receipt',
      labels: [
        'Network / hash',
        'Execution status',
        'Asset effect',
        'Cost / evidence',
      ],
      note: 'A fabricated receipt for interpretation practice, not a link to a real transaction.',
      stages: [
        f(
          'Scope',
          'Name the record',
          'The hash belongs to a specific fictional network. Address format alone is not enough.',
          ['Example chain · 0xabc', 'Not inspected', 'Unknown', 'Unknown'],
          'Scope first'
        ),
        f(
          'Receipt',
          'Check execution status',
          'The receipt says success at block 120. This establishes execution outcome in that block.',
          [
            'Example chain · 0xabc',
            'Success · block 120',
            'Not inspected',
            '21,000 gas',
          ],
          'Receipt'
        ),
        f(
          'Effect',
          'Follow the asset',
          'The native value is zero, but a fictional token contract records a 10-unit transfer. Read the contract identity as well as the ticker.',
          [
            'Example chain · 0xabc',
            'Success',
            'Token T: Alice → Bob 10',
            'Token contract 0xT',
          ],
          'Asset context'
        ),
        f(
          'Limits',
          'Separate evidence from claims',
          'Success is not proof of fairness, value, identity, or base-layer finality in every context.',
          [
            'Known network',
            'Known result',
            'Known token change',
            'More questions remain',
          ],
          'Interpret carefully'
        ),
      ],
    },
    questions: [
      q(
        'A transaction sends zero ETH. Could tokens move?',
        'Yes, through a contract interaction.',
        'No, there can be no state change.',
        'Only if the explorer is wrong.',
        'Native value does not describe every contract effect.'
      ),
      q(
        'What does verified source code establish?',
        'A useful match for inspecting the deployed code, not a safety guarantee.',
        'That the application has no administrator.',
        'That returns are guaranteed.',
        'Code visibility and code safety are separate.'
      ),
      q(
        'Why check the network first?',
        'Matching address formats can refer to different network states.',
        'All EVM networks share one balance table.',
        'A logo determines settlement.',
        'State belongs to a network, and tokens also need contract context.'
      ),
    ],
    takeaway:
      'Read scope, request, receipt, effects, fees, and settlement separately. Explorer decoration is not protocol truth.',
    transfer:
      'Someone shares a success screenshot as proof of a profitable trade. List three additional facts you would need.',
    resources: ['tx', 'erc20', 'nodes'],
  },
]
