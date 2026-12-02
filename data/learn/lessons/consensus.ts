import {
  question as q,
  section as s,
  stage as f,
  type CourseLesson,
} from '../lesson-types'
export const agreement: CourseLesson[] = [
  {
    id: 'double-spend',
    chapter: 3,
    title: 'Double spending and consensus',
    lead: 'Two individually plausible requests can conflict. A network needs rules for validity and for choosing history.',
    objectives: [
      'Explain a conflicting spend',
      'Separate validation from fork choice',
      'Recognize the Sybil problem',
    ],
    sections: [
      s(
        'Digital copying is easy; exclusive spending is harder',
        'Alice has one spendable unit and signs two requests: pay Bob and pay Carol. Either request may be valid against the initial state. They cannot both spend the same unit in one accepted history. A signature demonstrates authorization, not a unique global ordering. The network needs a way to decide which accepted action consumes the available funds first.'
      ),
      s(
        'Nodes validate; consensus orders',
        'A verifier checks whether a proposed block follows execution rules. A fork-choice rule helps select between competing valid histories. Agreement does not permit creating an invalid balance merely because many actors want it. In our account example, once Bob’s payment consumes the next nonce and balance, Carol’s conflicting request cannot execute as if Alice still had the original funds.'
      ),
      s(
        'Messages do not arrive everywhere at once',
        'Bob’s local node may hear one proposal first while Carol’s hears another. Temporary disagreement can happen without fraud. Consensus must operate despite latency and some faulty or hostile participants. The mechanism defines assumptions about participation, communication, and adversarial resources. Different mechanisms make different tradeoffs about progress, finality, and behavior during disruption.'
      ),
      s(
        'One identity is not automatically one vote',
        'In a permissionless network, creating many names is cheap. Counting names would let one actor fabricate a majority, a Sybil attack. Proof of work weights an expensive computational resource. Proof of stake weights protocol-committed stake under defined rules. Both are ways to constrain influence, not proof that every participant is independent or that concentration cannot emerge.'
      ),
      s(
        'Agreement has an economic and social context',
        'A protocol can specify what its nodes accept, but people decide which software and assets to use. Attacks, major bugs, and disputed upgrades can require coordination beyond routine fork choice. This does not make ordinary validation meaningless. It explains why security includes technical rules, resource assumptions, incentives, and the community’s response to exceptional failures.'
      ),
    ],
    demo: {
      kind: 'network',
      title: 'One unit, two conflicting spends',
      labels: [
        'Initial state',
        'Bob proposal',
        'Carol proposal',
        'Accepted outcome',
      ],
      note: 'A simple account example; Bitcoin uses unspent outputs rather than this account table.',
      stages: [
        f(
          'Conflict',
          'Alice authorizes two alternatives',
          'Each request refers to the same initial spending opportunity.',
          ['Alice 1', 'Pay Bob 1', 'Pay Carol 1', 'Undecided'],
          'Conflict'
        ),
        f(
          'Different views',
          'Nodes hear different proposals',
          'Network latency can create different local views without making either spend settled.',
          ['Alice 1', 'Seen by node A', 'Seen by node B', 'Not agreed'],
          'Local views'
        ),
        f(
          'Choose',
          'Apply the agreement rules',
          'The chosen valid history includes Bob’s payment first. That changes the state against which later requests are checked.',
          ['Alice 0', 'Included', 'Conflicts now', 'Bob 1'],
          'One history'
        ),
        f(
          'Reject',
          'Do not spend the unit twice',
          'Carol’s conflicting request cannot reuse the consumed funds and sequence position in this history.',
          ['Alice 0', 'Bob has 1', 'Rejected conflict', 'Total remains 1'],
          'No duplicate spend'
        ),
      ],
    },
    questions: [
      q(
        'Why is a signature insufficient to prevent double spending?',
        'The signer can authorize conflicting alternatives.',
        'Signatures are always publicly forgeable.',
        'A signature decides global time.',
        'Authorization does not establish a unique order.'
      ),
      q(
        'What is the Sybil problem?',
        'One actor can cheaply create many apparent identities.',
        'A fee is paid in the wrong unit.',
        'A token has too many decimals.',
        'Influence needs a resource or membership constraint beyond names.'
      ),
      q(
        'Can a vote make an invalid block valid under unchanged rules?',
        'No. Verifiers still apply validity rules.',
        'Yes, if enough websites display it.',
        'Yes, if the sender uses a hardware wallet.',
        'Fork choice selects among acceptable histories; it does not replace execution validity.'
      ),
    ],
    takeaway:
      'Preventing conflicting spends requires validity rules plus an agreement mechanism with explicit assumptions.',
    transfer:
      'Two shops see conflicting pending payments from one account. Explain why neither observation alone establishes exclusive settlement.',
    resources: ['consensus', 'bitcoin', 'mit'],
  },
  {
    id: 'proof-of-work',
    chapter: 3,
    title: 'Bitcoin and proof of work',
    lead: 'Expensive proposal creation and cheap checking play different roles in Bitcoin’s history selection.',
    objectives: [
      'Explain mining without treating it as transaction decryption',
      'Distinguish most work from most blocks',
      'Describe confirmation and attack boundaries',
    ],
    sections: [
      s(
        'Miners search; everyone can check',
        'A miner builds a candidate block and repeatedly changes inputs while hashing its header, looking for a result that meets the target. There is no shortcut that reliably predicts a winning hash in this model. Finding one is costly in aggregate, while checking a proposed solution is comparatively cheap. Mining does not recover private keys or solve each transaction’s signature as a puzzle.'
      ),
      s(
        'Difficulty constrains proposal production',
        'The target controls how unlikely an acceptable result is. Bitcoin adjusts difficulty according to protocol rules to respond to changes in aggregate mining activity over time. A miner’s share of computational power affects its chance of finding blocks. It does not permit violating the rules that independently validating nodes enforce, such as spending funds without valid authorization.'
      ),
      s(
        'Accumulated work selects a branch',
        'When several valid branches compete, Bitcoin nodes follow the chain with the greatest accumulated proof of work under their rules. Counting blocks alone is an incomplete explanation when difficulty can differ. New work extending a branch makes replacing older history more demanding. Confirmation depth is therefore interpreted through the resources and assumptions behind the network.'
      ),
      s(
        'Attacks have specific powers',
        'An actor controlling enough mining influence may censor or reorder transactions and attempt to replace its own recent payments. That does not automatically reveal other people’s keys or make honest nodes accept arbitrary inflation. Security analysis must specify the attacker’s resources, timing, target, and what recipients consider settled. “A majority attack can do anything” is an unhelpful exaggeration.'
      ),
      s(
        'Costs, incentives, and concentration',
        'Mining consumes resources and creates incentives through block rewards and transaction fees. Hardware specialization, energy access, pool coordination, and operating costs shape participation. A mining pool is not necessarily identical to one owner of all its contributed machines, but pool influence can still matter. Evaluate both the protocol’s mechanics and the organizations through which resources are coordinated.'
      ),
    ],
    demo: {
      kind: 'chain',
      title: 'Compare branches by work, not appearance',
      labels: ['Common parent', 'Branch A', 'Branch B', 'Fork choice'],
      note: 'Abstract work units only. This is not a mining benchmark, real difficulty, or a profitability simulation.',
      stages: [
        f(
          'Parent',
          'Begin from a common block',
          'Both branches must follow the same validity rules.',
          ['Valid parent', '0 new work', '0 new work', 'Same starting point'],
          'Common history'
        ),
        f(
          'Search',
          'Miners search independently',
          'Work is spent searching for acceptable hashes. Invalid transactions still fail validation.',
          [
            'Valid parent',
            'Candidate search',
            'Candidate search',
            'Validate proposals',
          ],
          'Search'
        ),
        f(
          'Compare',
          'Compare accumulated work',
          'A has more drawn blocks, but B carries more illustrative accumulated work. The drawing’s length is not the rule.',
          [
            'Valid parent',
            '3 blocks · 6 work',
            '2 blocks · 8 work',
            'B has more work',
          ],
          'Most work'
        ),
        f(
          'Extend',
          'Build on the selected valid branch',
          'Later work increases the resource hurdle for replacing this history. It does not create absolute impossibility.',
          ['Valid parent', 'Not selected', 'Extended · 10 work', 'Follow B'],
          'Extended evidence'
        ),
      ],
    },
    questions: [
      q(
        'What does mining search for?',
        'A block-header hash meeting the target.',
        'A user’s private key.',
        'The plaintext inside every signature.',
        'Mining and signature verification are different mechanisms.'
      ),
      q(
        'Which branch does Bitcoin’s rule favor among valid alternatives?',
        'The one with greatest accumulated proof of work.',
        'Always the one with most drawn blocks.',
        'The one with the most social-media votes.',
        'Work, including difficulty, is the relevant quantity.'
      ),
      q(
        'Does more mining influence allow spending another user’s coins without authorization?',
        'Not under the unchanged validity rules.',
        'Yes, every key becomes visible.',
        'Yes, once there are six confirmations.',
        'History manipulation and forging authorization are different attack powers.'
      ),
    ],
    takeaway:
      'Proof of work makes proposal influence resource-dependent; independent validity checking still constrains acceptable blocks.',
    transfer:
      'Explain to a friend why “longest chain” is shorthand that needs qualification.',
    resources: ['bitcoin', 'consensus', 'mit'],
  },
  {
    id: 'proof-of-stake',
    chapter: 3,
    title: 'Ethereum and proof of stake',
    lead: 'Separate proposing a block, attesting to history, and finalizing checkpoints.',
    objectives: [
      'Explain validators and committed stake',
      'Distinguish offline penalties from slashable misconduct',
      'Interpret stake weight and finality',
    ],
    sections: [
      s(
        'Stake puts value under protocol rules',
        'Ethereum validators commit ETH and participate through prescribed duties. The protocol selects block proposers and assigns attestation responsibilities. Stake constrains influence and can be affected by rewards and penalties. It is not a guarantee that every validator is personally identifiable, independently operated, or always honest. A provider may operate many validator instances for many depositors.'
      ),
      s(
        'Proposing differs from checking',
        'A proposer assembles or obtains a block proposal. Other validators check relevant evidence and attest according to consensus rules. Execution clients also validate execution. Being selected to propose does not let a validator spend arbitrary balances or ignore contract rules. A valid block must satisfy both the execution and consensus requirements expected by independent nodes.'
      ),
      s(
        'Fork choice and finality work together',
        'Ethereum uses attestations in fork choice and checkpoint voting for finality. Reaching finality requires the protocol’s supermajority voting conditions across checkpoints, not a casual poll of node count. Stake weight matters. Our classroom diagram isolates one vote threshold; actual finalization includes the sequence of justified and finalized checkpoints and other protocol conditions. Finality also differs from application correctness: a finalized transaction can faithfully execute a poorly designed contract.'
      ),
      s(
        'Different failures have different consequences',
        'Missing duties can cause lost rewards or penalties. Certain conflicting or otherwise provably prohibited signatures are slashable. Do not label every outage as slashing. Severe inactivity can delay finality and trigger protocol mechanisms aimed at restoring it. The consequences depend on the behavior and how much of the network is affected.'
      ),
      s(
        'Staking services add another layer',
        'Solo operation, hosted validators, staking pools, and liquid staking tokens distribute operational work, custody, and governance differently. A token representing a staking position can add contract and liquidity risks beyond the base protocol. Separate protocol rewards from provider terms, token prices, withdrawal mechanics, and the user’s ability to exit. A displayed yield is not a promise of risk-free income.'
      ),
    ],
    demo: {
      kind: 'network',
      title: 'Watch stake-weighted checkpoint support',
      labels: [
        'Proposal',
        'Supporting stake',
        'Other stake',
        'Checkpoint status',
      ],
      note: 'Simplified threshold illustration, not the complete Ethereum finality algorithm or real validator counts.',
      stages: [
        f(
          'Propose',
          'A selected validator proposes',
          'Proposal creation is not the same as acceptance or finality.',
          ['Block candidate', '0 of 100', '100 of 100', 'Not justified'],
          'Proposal'
        ),
        f(
          'Check',
          'Validators inspect and attest',
          'In this example 60% supports the checkpoint. That is less than the required supermajority condition.',
          ['Valid candidate', '60 of 100', '40 of 100', 'Insufficient support'],
          'Below threshold'
        ),
        f(
          'Threshold',
          'Reach the voting condition',
          '70% support illustrates crossing a two-thirds threshold. This alone is not the whole finality process.',
          ['Valid candidate', '70 of 100', '30 of 100', 'Threshold reached'],
          'Stake weighted'
        ),
        f(
          'Finalize',
          'Complete the checkpoint sequence',
          'Later protocol conditions justify and finalize checkpoints. The transaction is not executed again.',
          [
            'Accepted history',
            'Required votes',
            'Other conditions met',
            'Checkpoint finalized',
          ],
          'Later milestone'
        ),
      ],
    },
    questions: [
      q(
        'Are all missed validator duties slashable?',
        'No. Offline penalties and slashable misconduct differ.',
        'Yes, every missed message is double signing.',
        'No penalties ever apply.',
        'Identify the actual prohibited behavior or missed duty.'
      ),
      q(
        'Does 70% of node names necessarily mean 70% of stake?',
        'No. Node count and stake weight are different.',
        'Yes, every name has equal weight.',
        'Only if a wallet is connected.',
        'The mechanism weights committed stake, not arbitrary identities.'
      ),
      q(
        'A liquid staking token adds what kind of considerations?',
        'Contract, provider, liquidity, and exit dependencies.',
        'A guarantee of a fixed exchange price.',
        'Removal of all protocol risk.',
        'The product layer adds assumptions to the base staking mechanism.'
      ),
    ],
    takeaway:
      'Proof of stake coordinates stake-weighted duties and penalties. Proposal, attestation, and finality remain distinct.',
    transfer:
      'A staking provider reports an outage. What would you ask before concluding that users were slashed?',
    resources: ['pos', 'consensus', 'hub'],
  },
  {
    id: 'forks-governance',
    chapter: 3,
    title: 'Forks, validators, and network governance',
    lead: 'Temporary competing blocks and a disagreement about rules are different kinds of fork.',
    objectives: [
      'Separate chain reorganization from rule change',
      'Describe soft and hard fork compatibility',
      'Identify protocol governance beyond token voting',
    ],
    sections: [
      s(
        'A routine fork can share one rule set',
        'Network latency can produce competing valid blocks built on the same parent. Nodes use fork-choice rules to converge, and a short branch may be displaced. This kind of fork does not necessarily mean developers changed the software or a community split. It is a normal possibility that applications account for when interpreting recent inclusion.'
      ),
      s(
        'Rule changes alter what counts as valid',
        'A software upgrade can change validation or execution rules. A hard fork introduces changes that old software may reject. A soft fork is commonly described as tightening accepted rules so upgraded blocks can remain acceptable to old nodes, though practical activation and enforcement still need careful analysis. Compatibility describes rule relationships, not whether an upgrade is popular or safe.'
      ),
      s(
        'Developers propose; users choose software',
        'Researchers, client developers, operators, validators or miners, applications, infrastructure providers, and users can influence an ecosystem’s direction. No single role is automatically the entire governance system. Writing code is not identical to forcing everyone to adopt it. Network effects and coordination costs also affect whether a technically possible alternative is a practical exit.'
      ),
      s(
        'Protocol governance differs from a DAO vote',
        'Ethereum protocol changes are coordinated through an offchain process of proposals, discussion, implementation, testing, and adoption. Holding ETH does not give a simple direct onchain vote that automatically upgrades Ethereum. A particular application DAO may use token voting to control a treasury or administrator. Always identify which system and which executable powers a governance process covers.'
      ),
      s(
        'Persistent splits create separate histories',
        'If groups continue following incompatible rules, two networks can persist from shared prior history. Users must distinguish network identity, replay protection, supporting infrastructure, and asset recognition. A shared address or pre-split record does not make later states identical. The economic and social meaning of a fork depends on adoption as well as the technical ability to run another client.'
      ),
    ],
    demo: {
      kind: 'chain',
      title: 'Same rules, then different rules',
      labels: ['Shared history', 'Group A', 'Group B', 'Reason for difference'],
      note: 'A fictional rule change illustrates compatibility and adoption, not an actual upgrade proposal.',
      stages: [
        f(
          'Latency',
          'Competing blocks share rules',
          'Two valid blocks arrive in different orders. Fork choice can resolve this without a rule change.',
          ['Same parent', 'Valid block X', 'Valid block Y', 'Message timing'],
          'Routine branch'
        ),
        f(
          'Converge',
          'Nodes choose a history',
          'Participants using the same rules converge on the selected branch.',
          ['Same rules', 'Follow X', 'Follow X', 'Fork choice'],
          'Converged'
        ),
        f(
          'Change rule',
          'A proposal changes validity',
          'An incompatible rule lets a new operation execute. Old software rejects it.',
          [
            'Shared past',
            'New rules accept',
            'Old rules reject',
            'Rule disagreement',
          ],
          'Upgrade boundary'
        ),
        f(
          'Split',
          'Both groups keep operating',
          'If neither adopts the other’s rules, separate network states can persist.',
          ['Shared past', 'State A', 'State B', 'Independent futures'],
          'Persistent split'
        ),
      ],
    },
    questions: [
      q(
        'Does every fork imply a software upgrade?',
        'No. Competing blocks can occur under the same rules.',
        'Yes, latency cannot cause branches.',
        'Only if token prices change.',
        'Separate temporary branch choice from rule disagreement.'
      ),
      q(
        'Who automatically upgrades Ethereum by a simple ETH-holder vote?',
        'No such simple direct onchain mechanism governs all protocol upgrades.',
        'Every exchange account holder.',
        'The owner of the largest wallet app.',
        'Protocol coordination and application DAO voting differ.'
      ),
      q(
        'After a persistent split, are later balances necessarily identical?',
        'No. Each network evolves independently.',
        'Yes, addresses force shared state.',
        'Yes, until a user disconnects.',
        'Shared ancestry is not permanent shared state.'
      ),
    ],
    takeaway:
      'Ask whether participants disagree about recent history, validity rules, or governance authority. Those are different problems.',
    transfer:
      'A headline says “the network forked.” Write three questions that would clarify what actually happened.',
    resources: ['governance', 'consensus', 'nodes'],
  },
]
