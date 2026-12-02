import {
  question as q,
  section as s,
  stage as f,
  type CourseLesson,
} from '../lesson-types'
export const judgment: CourseLesson[] = [
  {
    id: 'daos',
    chapter: 7,
    title: 'DAOs and voting power',
    lead: 'A vote is one step in governance. Follow who can propose, pass, queue, execute, and override a decision.',
    objectives: [
      'Interpret quorum, approval, delegation, and execution',
      'Distinguish headcount from voting weight',
      'Identify powers outside the vote',
    ],
    sections: [
      s(
        'Governance controls a defined set of powers',
        'A decentralized autonomous organization can coordinate members, resources, or protocol decisions through contracts and social processes. The word DAO does not specify one voting system or guarantee broad distribution. Start by identifying what the governance mechanism actually controls: a treasury, contract parameters, upgrades, membership, or only a nonbinding signal. Some important decisions may remain with a separate team or legal entity.'
      ),
      s(
        'Follow the whole decision path',
        'A proposal needs an author and possibly an eligibility threshold. Voting may use a snapshot, token balances, delegated weight, or another membership rule. Quorum sets a participation condition, while an approval rule decides whether the votes support the proposal. Successful voting may queue execution behind a delay. A separate executor or multisignature group may still perform the final action.'
      ),
      s(
        'Participation and distribution are different',
        'A hundred addresses do not necessarily represent a hundred independent people, and one voter may control most of the weight. Delegation lets holders assign voting influence without necessarily transferring token ownership. It can improve informed participation while concentrating operational influence. A governance analysis should inspect turnout, voting power distribution, delegation, and the rules for changing those rules.'
      ),
      s(
        'A successful vote may not be executable',
        'A proposal can pass a poll but fail because the execution call is invalid, a balance is insufficient, or a required signer refuses. A timelock can give users notice but only helps if they have a working exit path. A veto, guardian, or emergency key may prevent harm and also create centralized authority. Examine the contract and operational process, not just a vote screenshot.'
      ),
      s(
        'Governance can itself be attacked',
        'Acquired voting power, compromised delegates, low participation, misleading proposals, and rushed execution can redirect resources. Snapshot and proposal rules help define which power counts at which time, but are not universal protections. Economic alignment cannot be assumed just because a voter holds a token. Ask who benefits from a decision, who can block it, and which losses are bounded if it goes wrong.'
      ),
    ],
    demo: {
      kind: 'network',
      title: 'Passing a vote is not the whole decision',
      control: 'vote',
      labels: ['Yes weight', 'No weight', 'Quorum requirement', 'Execution'],
      note: 'Fictional DAO: 1,000 eligible weight, 200 turnout quorum, and strict yes majority. This is not a universal DAO rule.',
      stages: [
        f(
          'Propose',
          'A treasury payment is proposed',
          'No vote or transfer has occurred. The executor is a separate stage.',
          ['0', '0', '200 turnout', 'Not queued'],
          'Proposal'
        ),
        f(
          'Vote',
          'Count weight, not addresses',
          'The control sets yes weight. No weight is fixed at 100. Both turnout and strict majority conditions are checked.',
          ['150', '100', '200 turnout', 'Not queued'],
          'Voting'
        ),
        f(
          'Decide',
          'Apply quorum and majority',
          'A majority alone is insufficient if turnout misses quorum. A tie does not pass our strict-majority rule.',
          ['150', '100', '200 turnout', 'Pass or fail by rules'],
          'Rule evaluation'
        ),
        f(
          'Execute',
          'Execution still needs its conditions',
          'A passing result is queued in this illustration. Actual transfer awaits a valid call and required delay.',
          ['150', '100', '200 turnout', 'Queued if passed'],
          'Vote ≠ transfer'
        ),
      ],
    },
    questions: [
      q(
        'A proposal wins 60 of 100 cast votes but quorum requires 200. Does it pass this rule?',
        'No. It fails the participation condition.',
        'Yes, majority always overrides quorum.',
        'Yes, if the title says urgent.',
        'Quorum and approval are separate requirements.'
      ),
      q(
        'Does delegation necessarily transfer token ownership?',
        'No. Voting influence can be delegated separately.',
        'Yes, in every governance system.',
        'Only when the delegate votes no.',
        'Inspect the actual delegation model.'
      ),
      q(
        'What can remain after a successful vote?',
        'Delay, validity checks, execution, or a separate signer’s action.',
        'Nothing; every poll transfers funds instantly.',
        'Only changing the website text.',
        'A vote’s executable authority depends on the governance architecture.'
      ),
    ],
    takeaway:
      'Read governance as a chain of powers and conditions, not simply the existence of a vote.',
    transfer:
      'A DAO claims community control but a three-person key can upgrade immediately. Describe the two decision paths separately.',
    resources: ['governance', 'contract', 'security'],
  },
  {
    id: 'identity-storage',
    chapter: 7,
    title: 'Identity and decentralized storage',
    lead: 'A credential’s truth, a file’s integrity, and its availability require different evidence.',
    objectives: [
      'Explain issuer, holder, and verifier roles',
      'Distinguish content addressing from storage guarantees',
      'Apply data minimization to credentials',
    ],
    sections: [
      s(
        'Identity is a collection of claims',
        'An address demonstrates a cryptographic control relationship, not automatically a person’s name, age, or qualification. An issuer can make a signed claim, a holder can present it, and a verifier can evaluate it. The verifier must decide whether that issuer is trustworthy for that particular claim. A technically valid signature does not make an unknown issuer’s diploma meaningful.'
      ),
      s(
        'A credential has lifecycle questions',
        'A verifier may need to check authenticity, validity dates, status or revocation, subject binding, and the presentation context. Copying a document is not always equivalent to proving that the intended holder presented it. Privacy-preserving designs can reveal selected facts, but the actual mechanism matters. Blockchain use is not required for every verifiable credential system.'
      ),
      s(
        'A content address identifies bytes',
        'IPFS uses content addressing and peer-to-peer retrieval mechanisms. A content identifier helps identify and verify the data being requested rather than merely locating a file at one company’s URL. If the content changes, its content-derived reference changes. This can improve integrity checking, but a reference is not the file itself and cannot supply missing bytes when no provider retains them.'
      ),
      s(
        'Retention and access still need a plan',
        'Pinning tells an IPFS node to retain content according to its configuration. A remote pinning service adds a provider relationship. Gateways affect how users retrieve data, and access can fail even when another copy exists somewhere. Encryption, distribution, and payment for retention are separate design decisions. “Stored on IPFS” is not enough to establish confidentiality or perpetual availability.'
      ),
      s(
        'Minimize what becomes permanent',
        'Publishing personal data in a public, widely replicated system can create lasting privacy costs. A credential need not place all its contents onchain to support verification. Ask which claims must be shared, with whom, for how long, and how status is checked. Hashing low-entropy personal data is not automatically anonymization, because guesses can be hashed and compared.'
      ),
    ],
    demo: {
      kind: 'identity',
      title: 'Verify a claim without confusing it with its file',
      labels: [
        'Issuer claim',
        'Holder presentation',
        'Verifier checks',
        'Storage state',
      ],
      note: 'Fictional course credential. No personal data or credential is created or transmitted.',
      stages: [
        f(
          'Issue',
          'An issuer signs a claim',
          'The issuer says the holder completed a course. Signature validity and issuer trust are distinct.',
          [
            'Course completed',
            'Not presented',
            'Unknown issuer trust',
            'File retained',
          ],
          'Claim issued'
        ),
        f(
          'Present',
          'The holder presents relevant evidence',
          'The verifier should ask for the necessary claim, not every unrelated personal detail.',
          [
            'Signed claim',
            'Completion only',
            'Context + authenticity',
            'Content identifier',
          ],
          'Minimize disclosure'
        ),
        f(
          'Check',
          'Evaluate the issuer and lifecycle',
          'An authentic, unexpired claim from a trusted issuer may satisfy the verifier’s policy.',
          [
            'Trusted issuer',
            'Bound presentation',
            'Status checked',
            'Bytes verified',
          ],
          'Policy decision'
        ),
        f(
          'Unavailable',
          'A reference cannot replace missing bytes',
          'If nobody retains the file, the identifier remains but retrieval can fail. Integrity and availability differ.',
          [
            'Claim reference',
            'Cannot retrieve file',
            'Cannot inspect bytes',
            'No provider retains it',
          ],
          'Availability failure'
        ),
      ],
    },
    questions: [
      q(
        'Does a valid diploma signature prove the issuer is a recognized school?',
        'No. Issuer trust must be evaluated separately.',
        'Yes, mathematics accredits every issuer.',
        'Only if the diploma uses an NFT.',
        'Authenticity and the credibility of a claim differ.'
      ),
      q(
        'What does an IPFS content identifier guarantee by itself?',
        'A content reference, not permanent retention.',
        'That every node stores the full file forever.',
        'That the file is private.',
        'Storage, retrieval, integrity, and confidentiality are separate.'
      ),
      q(
        'Must all verifiable credential contents be on a blockchain?',
        'No. Verification can use other architectures and minimize disclosure.',
        'Yes, including every personal detail.',
        'Only for educational claims.',
        'The credential model does not require universal public publication.'
      ),
    ],
    takeaway:
      'Ask who asserts a claim, why that issuer is trusted, what is disclosed, and who keeps the supporting bytes available.',
    transfer:
      'Design a fictional age-eligibility check that reveals less than an entire identity document. State what the verifier still needs to trust.',
    resources: ['credentials', 'ipfs', 'pinning', 'privacy'],
  },
  {
    id: 'privacy-mev',
    chapter: 7,
    title: 'Public data, privacy, and MEV',
    lead: 'Public execution creates both verifiability and an information market around transaction order.',
    objectives: [
      'Distinguish pseudonymity from anonymity',
      'Explain how ordering changes outcomes',
      'Separate arbitrage, liquidation, and sandwiching',
    ],
    sections: [
      s(
        'An address is a persistent public handle',
        'Many public-chain actions can be connected through addresses, funding patterns, contract interactions, and timing. A name may be absent while the behavior remains linkable. Linking one address to a person can expose more history than expected. Network providers and websites can also observe metadata outside the chain. Public verification does not imply that ordinary users enjoy anonymity.'
      ),
      s(
        'Pending intent can have economic value',
        'Some transaction paths expose a request before inclusion. Observers can infer an upcoming trade or liquidation and compete over transaction placement. Producers or specialized builders can include, exclude, and reorder operations within protocol constraints. Maximal extractable value describes value obtainable from these ordering choices beyond ordinary rewards and fees, not one single kind of attack.'
      ),
      s(
        'A sandwich changes the user’s execution context',
        'In a simplified example, an attacker buys before a visible user buy, moving the pool price. The user executes at the changed price within their permitted tolerance. The attacker then sells after the user. This is different from ordinary arbitrage that brings separate prices closer together, or a liquidation that enforces a lending rule, although all can involve ordering competition.'
      ),
      s(
        'Execution controls reduce particular exposures',
        'Minimum-output conditions constrain a trade’s worst accepted result but can cause reverts rather than good execution. Private submission can reduce public visibility while adding trust and delivery dependencies. Batch auctions and other market designs can change ordering incentives. No single toggle makes all metadata private, all ordering fair, or every price impact disappear. Evaluate what each mechanism specifically protects.'
      ),
      s(
        'Privacy requires a threat model',
        'Ask who observes what: the website, RPC service, counterparty, public chain, sequencer, or proof system. A validity proof does not automatically hide transaction data. Address separation can help some organization tasks without guaranteeing unlinkability. Treat claims of perfect privacy or zero MEV with care, and ask what information remains visible and which parties still control ordering.'
      ),
    ],
    demo: {
      kind: 'order',
      title: 'The same user order in a different sequence',
      labels: [
        'First operation',
        'Second operation',
        'Third operation',
        'User consequence',
      ],
      note: 'Conceptual sandwich sequence without prices or profitability claims. This is not a trading strategy.',
      stages: [
        f(
          'Intent',
          'A user submits a buy',
          'The request’s minimum output constrains acceptable execution, but the quote can still change before inclusion.',
          [
            'User buy pending',
            'No execution yet',
            'No execution yet',
            'Quote is provisional',
          ],
          'Visible intent'
        ),
        f(
          'Insert',
          'An attacker buys first',
          'The inserted buy changes pool reserves before the user’s turn.',
          [
            'Attacker buys',
            'User buy waiting',
            'Attacker sell planned',
            'Changed starting price',
          ],
          'Ordering power'
        ),
        f(
          'Execute',
          'The user buys next',
          'The user receives the result at this position, or reverts if the minimum condition fails.',
          [
            'Attacker buy',
            'User buy',
            'Attacker sell pending',
            'Worse fill or revert',
          ],
          'Context changed'
        ),
        f(
          'Unwind',
          'The attacker sells afterward',
          'The sequence illustrates extraction around a user trade. Actual outcome depends on prices, fees, competition, and execution.',
          [
            'Attacker buy',
            'User buy',
            'Attacker sell',
            'Ordering affects outcome',
          ],
          'Sequence complete'
        ),
      ],
    },
    questions: [
      q(
        'Does an unnamed public address guarantee anonymity?',
        'No. Behavior and metadata can link it to other activity.',
        'Yes, all transaction history is hidden.',
        'Only if it holds no NFTs.',
        'Pseudonymous identifiers can remain highly linkable.'
      ),
      q(
        'What is distinctive about a sandwich?',
        'Trades are placed before and after a target to change and exploit its execution context.',
        'Any transfer between two friends.',
        'Every valid liquidation.',
        'Ordering-related activities have different mechanisms and effects.'
      ),
      q(
        'Does a minimum-output rule guarantee a fair price?',
        'No. It bounds accepted output or causes a revert under its conditions.',
        'Yes, it removes all price impact.',
        'Yes, it prevents every observer from seeing the trade.',
        'Execution bounds and market fairness are separate.'
      ),
    ],
    takeaway:
      'Visibility and ordering are economic powers. Define the observer, the data, and the execution guarantee precisely.',
    transfer:
      'A service says “private transactions.” Ask what is hidden from public observers, what the service itself sees, and what it can delay or reorder.',
    resources: ['mev', 'privacy', 'uniswap'],
  },
  {
    id: 'evaluate-claims',
    chapter: 7,
    title: 'Evaluating a Web3 claim',
    lead: 'Use the whole course to turn a promotional statement into a set of verifiable mechanisms and missing evidence.',
    objectives: [
      'Map assets, authority, dependencies, and exit',
      'Distinguish evidence from marketing',
      'Apply a structured case analysis',
    ],
    sections: [
      s(
        'Translate the promise into an observable operation',
        'Consider a fictional app advertising “decentralized, stable, instant, 20% yield.” Each word hides a different question. Which operations are decentralized? What supports the stable asset? Which milestone is instant? Who funds the return? Replace adjectives with concrete records, powers, and timelines. One impressive chart cannot answer all of them.'
      ),
      s(
        'Follow the asset and the claim',
        'Identify the network, native or token asset, contract, and representation. Does a deposit leave the user controlling assets, create a custodial claim, mint a vault receipt, or pledge collateral? A balance on a dashboard may represent several layers. Trace how the user gets the underlying asset back, which parties can delay that process, and what evidence records each stage.'
      ),
      s(
        'Map powers and dependencies',
        'List signers, administrator keys, upgrade paths, oracles, bridges, sequencers, reserve custodians, and hosting services where relevant. Identify which can change rules, move assets, censor, or stop service. Inspect code and deployment evidence when available, while recognizing that source verification and audits are bounded forms of evidence. Look for the actual permissions that govern the live system.'
      ),
      s(
        'Stress the explanation',
        'Ask what happens if rewards stop, collateral prices fall, a signer is lost, an oracle stalls, a bridge pauses, or many users withdraw at once. A mechanism that works only in normal conditions needs those limits made explicit. Separate a possible failure from evidence that it has already occurred. Good analysis states both what is known and what is still uncertain.'
      ),
      s(
        'Form a conclusion proportional to evidence',
        'A useful conclusion can be “the reserve is visible, but liabilities and redemption rights remain unverified,” rather than either blind confidence or blanket dismissal. Compare the design with a simpler alternative and the user’s actual goal. Understanding mechanisms supports judgment; it does not predict prices or remove uncertainty. Keep the ability to explain the failure and exit path alongside the attractive use case.'
      ),
    ],
    demo: {
      kind: 'dependencies',
      title: 'Audit a fictional 20% promise',
      labels: [
        'Advertised claim',
        'Observed mechanism',
        'Missing evidence',
        'Provisional conclusion',
      ],
      note: 'Fictional app. The exercise teaches evidence assessment and makes no recommendation about a real product.',
      stages: [
        f(
          'Claim',
          'Start with the marketing sentence',
          '“Decentralized stable savings, instant access, 20% yield.” Each phrase needs separate support.',
          [
            '20% stable savings',
            'Not inspected',
            'Payer + authority + exit',
            'No conclusion yet',
          ],
          'Claim only'
        ),
        f(
          'Trace',
          'Follow the actual assets',
          'The deposit receives a vault token backed by bridged assets. Returns include reward subsidies.',
          [
            '20% headline',
            'Vault + bridge + rewards',
            'Backing and unwind',
            'Layered dependencies',
          ],
          'Mechanism found'
        ),
        f(
          'Inspect',
          'Find who can change the rules',
          'An administrator can upgrade immediately. The yield is variable and withdrawals depend on available liquidity.',
          [
            'Decentralized claim',
            'Immediate admin upgrade',
            'Limits + obligations',
            'Control is qualified',
          ],
          'Evidence changes wording'
        ),
        f(
          'Conclude',
          'State what is known and unknown',
          'The app may provide useful automation, but the headline does not establish stable value, independent control, or guaranteed access.',
          [
            'Qualified promise',
            'Known dependencies',
            'Unverified claims remain',
            'Further evidence needed',
          ],
          'Proportional judgment'
        ),
      ],
    },
    questions: [
      q(
        'A reserve is visible but liabilities are unknown. What is a justified statement?',
        'Visible assets alone do not establish full solvency.',
        'The product is definitely solvent.',
        'The product definitely has no assets.',
        'The conclusion should match the scope of evidence.'
      ),
      q(
        'An audit badge proves which claim?',
        'Only that a particular review may exist; its scope, version, and findings need inspection.',
        'That no future exploit is possible.',
        'That withdrawal liquidity is unlimited.',
        'Security evidence has versions, scope, and limits.'
      ),
      q(
        'What is the best first response to “instant 20% stable yield”?',
        'Identify the settlement milestone, payer, backing, and exit conditions.',
        'Assume all four words describe one guarantee.',
        'Judge only by the app’s design.',
        'Break the headline into independent mechanisms.'
      ),
    ],
    takeaway:
      'Follow assets, authority, evidence, incentives, and exit. State uncertainty as precisely as the mechanism.',
    transfer:
      'Write a one-page assessment of the fictional app: useful function, asset path, control map, return source, failure cases, and evidence still needed.',
    resources: ['security', 'bridges', 'oracle', 'mit'],
  },
]
