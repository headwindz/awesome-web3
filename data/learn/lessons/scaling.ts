import {
  question as q,
  section as s,
  stage as f,
  type CourseLesson,
} from '../lesson-types'
export const scaling: CourseLesson[] = [
  {
    id: 'blockspace',
    chapter: 6,
    title: 'Why blockspace is limited',
    lead: 'Capacity limits protect the ability to verify the system. Raising a limit changes more than the queue.',
    objectives: [
      'Explain resource limits and congestion',
      'Distinguish throughput, latency, and finality',
      'Describe verification and data costs',
    ],
    sections: [
      s(
        'Every verifier has a resource budget',
        'A network asks participants to process transactions, validate execution, communicate data, and maintain relevant state. Unlimited block sizes or computation would demand unlimited resources. Practical limits bound what can be included. They also affect the hardware and bandwidth needed to participate independently. Capacity is therefore linked to the cost of checking the system, not just its ability to display fast transfers.'
      ),
      s(
        'Demand can exceed available capacity',
        'Imagine six equal-sized operations competing for four available execution slots in a fictional block. Some wait or need better fee terms. Real chains meter multiple resources and transactions need different amounts of work, so raw transaction count is an incomplete metric. A complex contract call and a plain payment need not consume comparable capacity.'
      ),
      s(
        'Three speed claims describe different things',
        'Throughput measures work completed over an interval. Latency is the delay before a particular response or inclusion. Finality describes a later confidence or settlement condition. A system can acknowledge requests quickly while final settlement takes longer. Comparing networks by one transactions-per-second number can hide workload, hardware, data availability, and security assumptions.'
      ),
      s(
        'More capacity creates tradeoffs',
        'Increasing a limit can lower congestion under one workload while raising bandwidth, processing, and storage demands. If fewer independent participants can afford verification, control can concentrate. Engineering improvements can reduce costs, but the tradeoff must still be analyzed. A benchmark from specialized hardware is not a universal experience for home operators or applications under adversarial load.'
      ),
      s(
        'Scaling can move or amortize work',
        'Batching can share fixed costs. Rollups can execute outside the base layer while using it for defined data and settlement functions. Compression can reduce bytes. These approaches change where work happens and which evidence must be published. Ask which bottleneck is relieved, which new role appears, and whether independent users can still obtain the data and verify the result.'
      ),
    ],
    demo: {
      kind: 'allocation',
      title: 'Six requests compete for four slots',
      labels: [
        'Waiting demand',
        'Block capacity',
        'Included now',
        'Still waiting',
      ],
      note: 'Equal-sized fictional operations. Real networks use resource meters rather than this simple slot count.',
      stages: [
        f(
          'Arrive',
          'Demand reaches the queue',
          'Six requests arrive before the next fictional block.',
          ['6 requests', '4 slots', '0', '6'],
          'Demand'
        ),
        f(
          'Select',
          'Choose a capacity-bounded set',
          'A producer selects four acceptable requests. Capacity is not permission to include invalid ones.',
          ['6 requests', '4 slots', '4', '2'],
          'Capacity bound'
        ),
        f(
          'Next block',
          'Remaining requests wait',
          'Two requests need a later opportunity. New arrivals can add further competition.',
          ['2 remaining', '4 new slots', 'Up to 2', 'Depends on arrivals'],
          'Latency'
        ),
        f(
          'Tradeoff',
          'Doubling capacity increases work',
          'Eight slots could fit the example demand, but participants must process and communicate more work.',
          ['6 requests', '8 slots', '6 possible', 'Higher resource load'],
          'Capacity has a cost'
        ),
      ],
    },
    questions: [
      q(
        'Does a high throughput number prove fast finality?',
        'No. Throughput and finality measure different things.',
        'Yes, they are identical metrics.',
        'Only if a token is stable.',
        'Ask which response and security milestone the benchmark measures.'
      ),
      q(
        'Why limit execution work per block?',
        'To bound processing and verification requirements.',
        'To prevent all transactions permanently.',
        'To make invalid transactions valid.',
        'Resource budgets affect participation and operation.'
      ),
      q(
        'What does batching principally share?',
        'Some fixed overhead across multiple operations.',
        'Every private signing key.',
        'A guarantee of zero fees.',
        'Amortization helps specific costs, not every dependency.'
      ),
    ],
    takeaway:
      'A capacity claim is meaningful only with its workload, verification costs, and settlement assumptions.',
    transfer:
      'Compare “10,000 TPS” claims by listing the missing workload, hardware, data, and finality details.',
    resources: ['scaling', 'nodes', 'availability'],
  },
  {
    id: 'rollups',
    chapter: 6,
    title: 'Rollups and layer 2',
    lead: 'Move execution while keeping a defined relationship to base-layer data and settlement.',
    objectives: [
      'Trace sequencer, batch publication, and settlement',
      'Compare optimistic challenges with validity proofs',
      'Separate proof validity, availability, and privacy',
    ],
    sections: [
      s(
        'Execution happens outside the base layer',
        'A rollup processes a sequence of transactions and computes a new state. It sends data and state commitments to a base-layer system according to its design. Batching can share overhead across many users. The important relationship is not simply that the system is faster, but how the base layer constrains accepted state and makes necessary reconstruction data available.'
      ),
      s(
        'An early acknowledgment is a limited promise',
        'A sequencer can order requests and give users a quick response. That response can precede data publication and later settlement. Sequencer outages, censorship, and reordering are distinct concerns from invalid state acceptance. Some systems define forced inclusion or escape paths, but their details, timing, and practical usability must be inspected rather than assumed.'
      ),
      s(
        'Optimistic designs allow challenges',
        'In an optimistic rollup, proposed results are accepted subject to a dispute mechanism and its conditions. Participants need access to data and a usable process for challenging invalid results. Withdrawal timing can reflect this dispute period. Fast liquidity bridges may offer an earlier payout through a separate service; that service’s promise does not remove the underlying settlement steps.'
      ),
      s(
        'Validity designs supply a proof',
        'A validity rollup submits a proof that the proposed state transition followed defined rules. A verifier checks the proof instead of rerunning every step directly on the base layer. This can change settlement and withdrawal mechanics. A validity proof does not automatically make transaction contents private, ensure every user can access reconstruction data, or remove administrator and prover dependencies.'
      ),
      s(
        'Evaluate the deployed system',
        'Ask where data is published, who can submit or challenge states, who upgrades contracts, and how users exit during an outage. A sidechain with its own validator set is not automatically a rollup. Two systems using the same proof category can have different operational maturity and trust assumptions. Examine the actual configuration and emergency powers, not only a category label.'
      ),
    ],
    demo: {
      kind: 'bridge',
      title: 'A batch crosses several evidence boundaries',
      labels: [
        'L2 execution',
        'Batch data',
        'L1 verification',
        'User interpretation',
      ],
      note: 'Conceptual rollup sequence. Timings, proof systems, and exit rules vary by deployment.',
      stages: [
        f(
          'Sequence',
          'A sequencer orders requests',
          'The user receives an early response before later base-layer milestones.',
          [
            'Executed locally',
            'Not posted',
            'No acceptance yet',
            'Early acknowledgment',
          ],
          'L2 response'
        ),
        f(
          'Publish',
          'Make reconstruction data available',
          'A batch and commitment are published through the configured data path.',
          ['Batch state', 'Published', 'Awaiting conditions', 'More evidence'],
          'Data published'
        ),
        f(
          'Verify',
          'Apply the settlement mechanism',
          'A validity proof or optimistic dispute process constrains accepted state according to the design.',
          [
            'Committed state',
            'Available data',
            'Proof / challenge rules',
            'Mechanism matters',
          ],
          'Verification boundary'
        ),
        f(
          'Settle',
          'Reach later settlement conditions',
          'The base layer’s own settlement and any withdrawal conditions still matter.',
          [
            'Accepted state',
            'Reconstructable',
            'Conditions completed',
            'Inspect exit rules',
          ],
          'Later settlement'
        ),
      ],
    },
    questions: [
      q(
        'Does a validity proof automatically make user data private?',
        'No. Validity and privacy are separate properties.',
        'Yes, all rollup data is encrypted.',
        'Only if the sequencer is fast.',
        'The proof can attest correct execution while data remains public.'
      ),
      q(
        'Does a sequencer acknowledgment necessarily equal final L1 settlement?',
        'No. Data and settlement milestones can follow later.',
        'Yes, every response is final.',
        'Only for NFT transactions.',
        'Name the layer and evidence for each status.'
      ),
      q(
        'What should be checked during a sequencer outage?',
        'The deployed forced-inclusion or exit paths and their constraints.',
        'Only the network’s token price.',
        'Whether the website still shows a green icon.',
        'Liveness and escape mechanisms are specific to the system.'
      ),
    ],
    takeaway:
      'Rollup security is a set of mechanisms connecting execution, data, verification, governance, and exit.',
    transfer:
      'Explain why a rollup with a proof system can still have an important administrator or data-availability dependency.',
    resources: ['optimistic', 'validity', 'availability'],
  },
  {
    id: 'bridges',
    chapter: 6,
    title: 'Bridges and wrapped assets',
    lead: 'Assets do not physically travel between ledgers. Follow the coordinated records and the authority connecting them.',
    objectives: [
      'Explain lock-and-mint and burn-and-release',
      'Distinguish native and represented assets',
      'Identify bridge verification and custody risks',
    ],
    sections: [
      s(
        'Two chains maintain separate state',
        'An address on chain A and an address on chain B do not share one balance table. Switching the wallet’s selected network only changes the view and request destination. A bridge coordinates changes across independent records. In a lock-and-mint design, assets are held on one side while a representation is issued on the other. Other designs use liquidity, message passing, or different custody arrangements.'
      ),
      s(
        'Trace conservation across the boundary',
        'Suppose Alice locks 10 units on A and receives 10 represented units on B, ignoring fees. The original units remain in the lock contract. The B units are claims or representations tied to the bridge’s rules. On return, the representation can be burned and the original released after required verification. The two balances are linked by a mechanism, not merged into a single native asset.'
      ),
      s(
        'Verification is the central question',
        'The destination must decide whether a source-side event truly happened and meets its conditions. It might rely on a validator set, committee signatures, light-client verification, proofs, or the settlement relationship of a rollup. Each design introduces assumptions about keys, software, data, finality, and censorship. A robust source chain does not automatically make the connecting bridge equally robust.'
      ),
      s(
        'A representation can fail independently',
        'If locked assets are stolen, frozen, or inaccessible, represented units may continue to exist but lose redemption value. A copied ticker can hide that distinction. Contracts and token addresses differ by network and issuer. A fast bridge can use liquidity providers and introduce availability or pricing constraints rather than the same lock-and-mint mechanics shown here.'
      ),
      s(
        'Delay is part of the path',
        'Source settlement, message relay, destination execution, challenge conditions, and liquidity can each add time. A partially completed transfer needs diagnosis by stage. Repeating an action without understanding which leg completed can create confusion or extra costs. Interpret the transaction on both networks and the bridge’s own evidence. This lesson uses fictional assets and makes no bridge recommendation.'
      ),
    ],
    demo: {
      kind: 'bridge',
      title: 'Lock, attest, mint; then burn and release',
      labels: [
        'Alice on A',
        'Locked on A',
        'Representation on B',
        'Bridge evidence',
      ],
      note: 'Fictional lock-and-mint bridge, zero fees. Minting and release depend on the bridge’s actual verification rules.',
      stages: [
        f(
          'Before',
          'Separate ledgers begin with one asset',
          'Alice has 10 original units on A and none on B.',
          ['10 original', '0', '0 represented', 'No event'],
          'Separate states'
        ),
        f(
          'Lock',
          'Commit originals to the bridge',
          'Alice’s spendable original balance falls. The destination has not yet minted.',
          [
            '0 original',
            '10 locked',
            '0 represented',
            'Lock awaits verification',
          ],
          'Source action'
        ),
        f(
          'Mint',
          'Verify and issue representation',
          'The bridge accepts the source event and mints 10 on B. The original is still locked.',
          ['0 original', '10 locked', '10 represented', 'Source accepted'],
          'Linked claims'
        ),
        f(
          'Return',
          'Burn before releasing originals',
          'A verified return burns represented units and releases the original. No duplicate spendable copy remains in this model.',
          ['10 original', '0 locked', '0 represented', 'Burn verified'],
          'Return complete'
        ),
      ],
    },
    questions: [
      q(
        'What happens when a wallet merely switches networks?',
        'Its view changes; assets are not automatically bridged.',
        'Every asset moves to the selected chain.',
        'The original network burns its funds.',
        'Changing context is not a cross-chain state transition.'
      ),
      q(
        'What supports the representation in this example?',
        'Locked assets plus a functioning verification and release mechanism.',
        'The copied ticker alone.',
        'A similar wallet address.',
        'Backing and the ability to redeem both matter.'
      ),
      q(
        'Does a secure source chain eliminate bridge risk?',
        'No. The connecting verification and custody path adds assumptions.',
        'Yes, every bridge inherits identical security.',
        'Only if it has many token holders.',
        'Inspect the actual cross-chain trust boundary.'
      ),
    ],
    takeaway:
      'A bridge coordinates separate records through a verification and custody design. The representation inherits that dependency.',
    transfer:
      'A user has tokens on B but cannot redeem on A. Identify which records and bridge stages need inspection.',
    resources: ['bridges', 'optimistic', 'availability'],
  },
  {
    id: 'interoperability',
    chapter: 6,
    title: 'Interoperability and security assumptions',
    lead: 'Cross-chain communication needs more than compatible address formats or a shared message standard.',
    objectives: [
      'Trace a cross-chain message’s trust boundary',
      'Distinguish validity, finality, availability, and liveness',
      'Analyze administrator and relayer roles',
    ],
    sections: [
      s(
        'A message needs a meaning and a proof path',
        'A source contract may emit an instruction that a destination contract later acts upon. The destination needs to know which source network, contract, event, and finalized state it is accepting. A message format makes communication consistent, but does not by itself prove that the source event occurred. Interoperability requires both agreed semantics and an adequate authentication path.'
      ),
      s(
        'Relaying differs from verifying',
        'A relayer transports information. A verifier decides whether it satisfies the destination’s trust rules. One service can perform both, but the powers should still be separated analytically. An untrusted relayer may be unable to forge accepted messages while still delaying delivery. A committee-based verifier may have stronger authority if its signatures are treated as sufficient evidence.'
      ),
      s(
        'Several security properties can fail independently',
        'Validity asks whether the accepted action follows the rules. Finality asks whether the source event is stable under the source’s assumptions. Availability asks whether required data can be obtained. Liveness asks whether the process can continue. A proof of a valid transition is not a universal answer to all four. Users may lose practical access without an invalid state ever being accepted.'
      ),
      s(
        'Composition inherits the weak path',
        'An application can combine a strong base layer with a weak bridge, an upgradeable verifier, or a centralized emergency key. Its effective behavior depends on the composed path. Upgrade delays, independent verifiers, replay protection, and domain separation can reduce particular risks. They must be evaluated as deployed, including the possibility that emergency powers bypass ordinary constraints.'
      ),
      s(
        'Ask how a failure is contained',
        'Can a bad message drain all escrow or only a bounded amount? Can one route be paused? Can users exit without cooperation? Who detects a fault and who can respond? Rate limits and circuit breakers may reduce damage but also add operators and availability tradeoffs. A useful evaluation describes attacker powers and loss boundaries rather than assigning one vague security score.'
      ),
    ],
    demo: {
      kind: 'dependencies',
      title: 'Delivery failure is not proof failure',
      labels: [
        'Source event',
        'Relayer',
        'Destination verifier',
        'Destination action',
      ],
      note: 'A fictional messaging architecture. A relayer is assumed unable to forge the verifier’s required evidence.',
      stages: [
        f(
          'Source',
          'An event exists on the source',
          'The destination has not yet received or accepted its evidence.',
          ['Event recorded', 'Not delivered', 'Waiting', 'No change'],
          'Source only'
        ),
        f(
          'Transport',
          'Relay the evidence',
          'Transport can be delayed without making the source event false.',
          ['Event recorded', 'Delayed', 'No evidence yet', 'No change'],
          'Liveness failure'
        ),
        f(
          'Verify',
          'Check source and context',
          'The destination verifies the designated source, event, and freshness or replay conditions.',
          [
            'Stable event',
            'Evidence delivered',
            'Checks pass',
            'Ready to execute',
          ],
          'Authentication'
        ),
        f(
          'Reject replay',
          'The same message arrives twice',
          'A consumed message identifier prevents executing the same accepted instruction again in this model.',
          [
            'Same event',
            'Delivered again',
            'Already consumed',
            'No duplicate action',
          ],
          'Replay boundary'
        ),
      ],
    },
    questions: [
      q(
        'Does a standard message format prove the source event occurred?',
        'No. Authentication and verification are separate requirements.',
        'Yes, formatting is sufficient consensus.',
        'Only if both addresses start with 0x.',
        'Meaning and evidence must both be defined.'
      ),
      q(
        'An untrusted relayer cannot forge proofs but stops delivering. What fails?',
        'Liveness or availability of delivery.',
        'Necessarily the validity of all past state.',
        'Every private key.',
        'A transport outage is a distinct failure mode.'
      ),
      q(
        'Why inspect emergency administrator powers?',
        'They may bypass ordinary verification or change the trust path.',
        'They never affect security.',
        'They are defined only by the website’s color.',
        'The deployed permission structure constrains the real system.'
      ),
    ],
    takeaway:
      'Trace the complete message path and ask which actor can forge, delay, upgrade, replay, or stop each stage.',
    transfer:
      'Compare two cross-chain apps with the same message format but different verifiers. Why can their risk differ substantially?',
    resources: ['bridges', 'availability', 'security'],
  },
]
