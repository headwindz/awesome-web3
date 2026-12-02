import {
  question as q,
  section as s,
  stage as f,
  type CourseLesson,
} from '../lesson-types'
export const foundations: CourseLesson[] = [
  {
    id: 'why-web3',
    chapter: 0,
    title: 'Why does Web3 exist?',
    lead: 'Start with a coordination problem: who gets to maintain the record, and who can check it?',
    objectives: [
      'Separate a service from its underlying record',
      'Explain the tradeoff of a shared ledger',
      'Recognize when a normal database is enough',
    ],
    sections: [
      s(
        'A familiar starting point',
        'Imagine a game where a company records who owns each collectible. It can process changes quickly, reverse mistakes, and decide which apps may use that record. Players trust the operator to preserve access and apply the rules. This is often a useful design. The problem starts when participants need to coordinate across organizations without giving one of them exclusive control.'
      ),
      s(
        'What changes with a shared record',
        'A public blockchain lets independent participants check the same state transitions under common rules. A user can authorize an action with a key, and multiple interfaces can read the resulting record. In our fictional ticket example, two apps can show the same owner. Changing the app does not itself transfer the ticket. A contract, issuer, or real venue can still impose additional conditions.'
      ),
      s(
        'Separate three layers',
        'The interface helps someone make a request. The protocol defines which requests and histories are acceptable. The wider organization supplies hosting, support, legal rights, physical delivery, and maintenance. Calling the interface decentralized tells you little about who can upgrade the contract or whether a ticket will be accepted at a door. Follow the actual powers at each layer.'
      ),
      s(
        'The cost of independent checking',
        'Replicating and validating work across a network adds cost and delay. Public records create privacy challenges. Self-custody shifts recovery responsibilities to users. Rules can be difficult to change, including when a mistake affects many people. A blockchain is therefore a choice about coordination and control, not an automatic improvement to every application.'
      ),
      s(
        'Choose the simplest sufficient design',
        'A family shopping list with one trusted editor probably needs an ordinary shared document. A market where unrelated participants want independently verifiable settlement may benefit from shared infrastructure. Ask what would break if a single operator changed the record, denied access, or disappeared. Then ask whether a blockchain actually removes that dependency or merely relocates it.'
      ),
    ],
    demo: {
      kind: 'ledger',
      title: 'One ticket, two interfaces',
      labels: ['Ticket #42', 'App A', 'App B', 'Record operator'],
      note: 'Fictional ticket. An onchain token is not a guarantee of admission or legal ownership.',
      stages: [
        f(
          'Start',
          'A company owns the database',
          'Both apps initially rely on the company’s database. The user sees a ticket, but cannot independently change the operator’s rules.',
          ['Alice', 'Reads Alice', 'Reads Alice', 'Company database'],
          'Single operator'
        ),
        f(
          'Authorize',
          'Alice requests a transfer',
          'Alice authorizes a transfer to Bob. A request is not yet a changed record.',
          ['Alice', 'Transfer requested', 'Reads Alice', 'Shared contract'],
          'Pending request'
        ),
        f(
          'Record',
          'The shared rule records Bob',
          'The network accepts the authorized transition. The ticket record now names Bob.',
          ['Bob', 'Can refresh', 'Can refresh', 'Shared contract'],
          'Recorded'
        ),
        f(
          'Switch app',
          'A second interface reads the same state',
          'App B reads Bob from the same contract. App portability does not remove the venue’s power over admission.',
          ['Bob', 'Reads Bob', 'Reads Bob', 'Venue still matters'],
          'Same underlying record'
        ),
      ],
    },
    questions: [
      q(
        'App A disappears. What determines whether App B can still show the ticket?',
        'Whether the shared record and a usable reading path remain available.',
        'Whether App A’s logo remains online.',
        'Whether Alice installs any app with the word Web3.',
        'Interface availability and record availability are separate dependencies.'
      ),
      q(
        'Which case most clearly justifies examining a shared ledger?',
        'Independent organizations need to verify a common settlement record.',
        'A single trusted editor needs a private shopping list.',
        'A page needs a faster button animation.',
        'Start with the trust and coordination problem, then compare simpler designs.'
      ),
      q(
        'A token represents a concert ticket. What still needs checking?',
        'The venue’s admission terms and who can change the ticket rules.',
        'Nothing, because all real-world rights are automatic.',
        'Only the token’s image color.',
        'The token record and the real-world promise are different layers.'
      ),
    ],
    takeaway:
      'Web3 changes who can verify and control parts of a system. It does not remove every intermediary or every form of trust.',
    transfer:
      'Pick a familiar app. Identify its interface, authoritative database, and operator powers. Which of those would actually change if it used a blockchain?',
    resources: ['web3', 'mit'],
  },
  {
    id: 'shared-ledger',
    chapter: 0,
    title: 'How does a blockchain keep a shared record?',
    lead: 'Follow a change from a proposed transaction to independently checked history.',
    objectives: [
      'Distinguish transactions, blocks, and state',
      'Explain replication versus agreement',
      'Describe why old edits become detectable',
    ],
    sections: [
      s(
        'A ledger is a history; state is its current result',
        'A transaction describes a requested change. A block groups ordered transactions with other protocol information. State is the result of applying accepted changes: balances, contract storage, or unspent outputs, depending on the chain. A wallet usually displays a small view of that state. It does not need to show the entire history to display a balance. That convenience can depend on a remote node, so the displayed view and independent verification are also different choices.'
      ),
      s(
        'Every copy must apply the same rules',
        'Suppose Alice begins with 10 fictional units and sends 3 to Bob. Nodes check authorization, available funds, and the relevant execution rules. If the transaction is accepted, their copies move to Alice 7 and Bob 3. Copying an invalid balance claim to many computers does not make it valid. Validation happens at each participating verifier.'
      ),
      s(
        'Blocks commit to previous history',
        'A block refers to its predecessor through a cryptographic commitment. Editing old content changes the corresponding commitment, breaking the connection to later blocks unless those connections are also rebuilt. The protocol’s consensus rules make competing histories costly or constrained to replace. Hash links reveal inconsistency; the agreement mechanism determines which valid history participants follow.'
      ),
      s(
        'Agreement is a separate problem',
        'Two valid-looking transactions may compete for the same funds. Nodes may hear about blocks in different orders. A consensus mechanism supplies a way to choose history under these conditions. Replication alone cannot answer which competing change happened first. Public networks also need resistance to someone cheaply pretending to be thousands of independent voters.'
      ),
      s(
        'Public evidence has boundaries',
        'A ledger can prove that a particular accepted operation changed a particular record. It cannot by itself prove that an external product was delivered or that an issuer’s reserve report is honest. Different chains expose different data and have different finality assumptions. Always name the network and the type of record you are interpreting.'
      ),
    ],
    demo: {
      kind: 'chain',
      title: 'Apply a transfer, then attempt an edit',
      labels: ['Block 100', 'Block 101', 'Block 102', 'Current state'],
      note: 'Hashes are shortened illustrative labels, not cryptographic outputs.',
      stages: [
        f(
          'Before',
          'Start from an agreed state',
          'Alice has 10 units. The next block must build on the accepted predecessor.',
          ['h100', 'Waiting', 'Waiting', 'Alice 10 · Bob 0'],
          'Agreed'
        ),
        f(
          'Apply',
          'Apply a valid transfer',
          'Block 101 includes Alice sending 3. Its commitment incorporates its history.',
          ['h100', 'Parent h100', 'Waiting', 'Alice 7 · Bob 3'],
          'Included'
        ),
        f(
          'Extend',
          'A later block commits to it',
          'Block 102 links to 101. Later history depends on the earlier content.',
          ['h100', 'Parent h100', 'Parent h101', 'Alice 7 · Bob 3'],
          'Extended'
        ),
        f(
          'Tamper',
          'An old edit breaks the link',
          'Changing 101 changes its hash. Block 102’s old parent reference no longer matches. Rewriting history also faces consensus rules.',
          ['h100', 'Edited → h101*', 'Parent mismatch', 'Edit rejected here'],
          'Mismatch'
        ),
      ],
    },
    questions: [
      q(
        'What is the balance after a valid 3-unit transfer from an initial 10?',
        'Alice 7; Bob gains 3.',
        'Alice 10; the transfer merely copies coins.',
        'Alice 3; Bob gains 10.',
        'The same transfer updates related records under the chain’s rules.'
      ),
      q(
        'What do hash links supply?',
        'Evidence that committed history was changed.',
        'Proof that every external claim was true.',
        'A way to decrypt private keys.',
        'Hash links expose edits, while consensus governs competing histories.'
      ),
      q(
        'Why is replication alone insufficient?',
        'Copies can disagree about the order of competing valid requests.',
        'More copies always produce more spendable funds.',
        'Every node must be owned by one company.',
        'Validation and agreement solve different problems.'
      ),
    ],
    takeaway:
      'Transactions request changes, blocks order them, nodes validate them, and consensus selects a history.',
    transfer:
      'Explain why making 1,000 copies of a spreadsheet does not automatically resolve two conflicting edits.',
    resources: ['bitcoin', 'nodes', 'mit'],
  },
  {
    id: 'hashes-signatures',
    chapter: 0,
    title: 'How do hashes and signatures help?',
    lead: 'Two cryptographic tools answer different questions: did the content change, and was this exact request authorized?',
    objectives: [
      'Distinguish hashing from encryption',
      'Explain what a signature binds to',
      'Identify replay protection and its limits',
    ],
    sections: [
      s(
        'A fingerprint for exact bytes',
        'A cryptographic hash maps input bytes to a fixed-size digest. The same bytes produce the same digest under the same hash function. A tiny change usually produces a very different result. A hash is useful for checking content and linking records. It is not encryption: there is no decryption key that turns a digest back into the original message.'
      ),
      s(
        'The input boundary matters',
        '“Send Bob 1” and “send Bob 1” have different bytes. So can messages that look identical but use different character encodings. Systems define precise serialization rules before hashing. In the demonstration, SHA-256 fingerprints the exact text you type. Ethereum uses other hashing conventions in many protocol contexts; this input lab illustrates the principle, not an Ethereum transaction encoder.'
      ),
      s(
        'A signature binds authority to a message',
        'A signer uses private signing material to create a signature over a particular message or digest. A verifier checks it with the corresponding public information. Changing the recipient, amount, or other signed field invalidates that signature for the modified request. The private key is not sent along with the signature. A signature is therefore authorization evidence, not a movement of funds by itself.'
      ),
      s(
        'Valid does not mean wise',
        'A correctly verified signature can authorize something harmful. It does not prove that the signer understood the request, that the website was honest, or that a promised offchain service will happen. Some signatures authenticate a login; others can authorize later spending. Read the domain, action, recipient, network, limit, and expiry rather than relying on a familiar wallet logo.'
      ),
      s(
        'Prevent the same authorization being reused',
        'Protocols add context and freshness rules. An account nonce can distinguish successive transactions. A signed permit can include a nonce and deadline. Chain and application domains can limit where a message applies. These defenses depend on correct verification. An ordinary signed sentence without contextual rules is not automatically safe against replay in another setting.'
      ),
    ],
    demo: {
      kind: 'document',
      title: 'Fingerprint a message, then bind a signature',
      control: 'hash',
      labels: ['Exact message', 'Digest', 'Signature check', 'Replay context'],
      note: 'The text lab computes real SHA-256 locally. Signing in the staged example is conceptual; no keys or real signatures are created.',
      stages: [
        f(
          'Fingerprint',
          'Hash the exact text',
          'Edit the text field. The digest changes with its exact bytes.',
          ['Send Bob 1', 'SHA-256', 'Not signed', 'Not yet defined'],
          'Fingerprint'
        ),
        f(
          'Authorize',
          'Authorize one specific request',
          'A conceptual signature binds the request and its defined context. The secret stays with the signer.',
          [
            'Send Bob 1',
            'Message digest',
            'Valid for original',
            'Nonce 7 · chain A',
          ],
          'Authorized'
        ),
        f(
          'Modify',
          'Change a signed field',
          'Replacing Bob with Eve creates a different message. The original signature does not authorize that new request.',
          [
            'Send Eve 1',
            'Different digest',
            'Original does not match',
            'Nonce 7 · chain A',
          ],
          'Mismatch'
        ),
        f(
          'Replay',
          'Check freshness as well as validity',
          'A previously used nonce cannot authorize a second accepted transaction under this model. Signature mathematics alone is not enough.',
          [
            'Original request',
            'Original digest',
            'Signature can verify',
            'Nonce already used',
          ],
          'Replay rejected'
        ),
      ],
    },
    questions: [
      q(
        'Can a hash normally be decrypted to recover its input?',
        'No. Hashing is not reversible encryption.',
        'Yes, using the public key.',
        'Yes, by removing the first character.',
        'A digest is a content fingerprint, not an encrypted message.'
      ),
      q(
        'A signature verifies. What follows?',
        'It matches the defined signed message and signing authority.',
        'The website must be honest.',
        'The transaction is already finalized.',
        'Validity is not a judgment of intent or a settlement milestone.'
      ),
      q(
        'Why include a nonce in authorization rules?',
        'To distinguish uses and reject reuse where the protocol requires it.',
        'To make the private key public.',
        'To guarantee a profitable outcome.',
        'Replay protection is part of message context and verification.'
      ),
    ],
    takeaway:
      'Hashes identify content. Signatures bind authority to exact content. Context determines what that authorization can do.',
    transfer:
      'Compare a login signature and a spending permit. Which fields would you need to understand before approving each?',
    resources: ['accounts', 'permit', 'bitcoin'],
  },
  {
    id: 'decentralization',
    chapter: 0,
    title: 'What can decentralization actually change?',
    lead: 'Map powers and dependencies instead of treating decentralization as a yes-or-no label.',
    objectives: [
      'Identify independent control points',
      'Distinguish access, validation, and governance',
      'Evaluate recovery and censorship tradeoffs',
    ],
    sections: [
      s(
        'Ask which power is distributed',
        'An application may have many validators while relying on a single website. A contract may be publicly readable while one administrator can upgrade it. Tokens may be widely held while governance votes concentrate among a few delegates. These are different dimensions. The useful question is which actors can change rules, block access, move assets, or keep the service available.'
      ),
      s(
        'Independence matters more than a raw count',
        'Ten servers controlled by one organization are ten machines but one administrative decision. Ten validators using the same provider, client, or jurisdiction can share failure modes. Distribution needs to be examined across ownership, infrastructure, software, and economic influence. No single count captures all of these. A large network can still contain important points of concentration.'
      ),
      s(
        'Exit and verification give users options',
        'Open interfaces and independent validation can make it possible to change providers and check what a provider tells you. That option is strongest when other access paths actually work and users can obtain the necessary data. Publishing source code helps inspection, but does not itself remove an administrator key, ensure a hosted interface remains online, or make every user an independent verifier.'
      ),
      s(
        'Coordination has a cost',
        'Distributed systems must coordinate upgrades, handle faults, and balance participation costs. Cheap verification can broaden participation; expensive hardware can narrow it. Flexible administrator powers can help respond to emergencies but also create trust in those administrators. Delayed upgrades may reduce unilateral control while slowing urgent fixes. Describe both benefits and costs of the chosen design.'
      ),
      s(
        'Build a dependency map',
        'For a fictional savings app, list the website host, RPC provider, contract, upgrade authority, price feed, and base network. Ask what a failure at each point does. Can the user read the balance, withdraw, use another interface, or only wait? This turns a promotional claim into a set of concrete, testable questions. It also separates loss of availability from loss of assets.'
      ),
    ],
    demo: {
      kind: 'dependencies',
      title: 'Remove a dependency and trace the consequence',
      labels: ['Website', 'RPC access', 'Contract rules', 'User option'],
      note: 'A hypothetical architecture, not an assessment of any named application.',
      stages: [
        f(
          'Map',
          'Start with the whole access path',
          'The website submits requests through an RPC service to a contract. An administrator controls upgrades.',
          ['Online', 'Provider A', 'Admin can upgrade', 'Normal access'],
          'Dependencies visible'
        ),
        f(
          'Host fails',
          'The interface disappears',
          'The underlying record remains. An alternative interface may restore access if it supports the same contract.',
          ['Offline', 'Provider A', 'Record intact', 'Try another interface'],
          'Availability failure'
        ),
        f(
          'RPC fails',
          'The reading path also fails',
          'A user can switch to an independent provider or own node if supported. Many interfaces sharing one backend are not independent.',
          [
            'Alternative app',
            'Provider A offline',
            'Record intact',
            'Independent RPC needed',
          ],
          'Shared dependency'
        ),
        f(
          'Admin acts',
          'An upgrade changes the rules',
          'Changing the interface cannot bypass new contract rules. Evaluate the administrator’s powers and any delays.',
          [
            'Online elsewhere',
            'Independent RPC',
            'Upgrade authority',
            'Inspect permissions',
          ],
          'Control dependency'
        ),
      ],
    },
    questions: [
      q(
        'Ten servers share one administrator. What is a reasonable conclusion?',
        'Machine count alone does not establish independent control.',
        'There are automatically ten independent decision makers.',
        'The system cannot fail.',
        'Ownership and correlated failures matter.'
      ),
      q(
        'A website is down. Are assets necessarily gone?',
        'No. Check the record and alternative access paths.',
        'Yes. The browser stored all coins.',
        'Only if the logo was purple.',
        'Availability and asset state are separate questions.'
      ),
      q(
        'What does open source guarantee by itself?',
        'The published code can be inspected under its license.',
        'No administrator can change anything.',
        'Every deployment is safe.',
        'Inspect the actual deployment and authority as well as published code.'
      ),
    ],
    takeaway:
      'Describe specific powers, independent alternatives, and shared failure modes. A label cannot replace that map.',
    transfer:
      'Draw the shortest path from your browser to an app’s authoritative state. Mark each point one organization can disable or change.',
    resources: ['nodes', 'governance', 'web3'],
  },
]
