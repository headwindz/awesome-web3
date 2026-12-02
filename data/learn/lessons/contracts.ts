import {
  question as q,
  section as s,
  stage as f,
  type CourseLesson,
} from '../lesson-types'
export const contracts: CourseLesson[] = [
  {
    id: 'smart-contracts',
    chapter: 4,
    title: 'What does a smart contract do?',
    lead: 'A contract is an address with executable rules and state. Follow one conditional change, including the failure case.',
    objectives: [
      'Explain deterministic execution and state',
      'Distinguish a read from a state-changing transaction',
      'Identify upgrade and administrator dependencies',
    ],
    sections: [
      s(
        'Rules applied by the network',
        'A smart contract contains code and stored state that participants execute under the network’s rules. A call can inspect or change that state and interact with other contracts. For a given ordered input and relevant chain context, verifiers must reach the same result. The contract does not independently know facts such as weather or delivery unless some defined input supplies them.'
      ),
      s(
        'Use a vending rule as a small example',
        'Our fictional contract sells one digital access unit for 2 tokens. It checks that a unit remains, that the payment path is valid, and that the requested operation meets its rules. A successful execution updates inventory and the relevant asset records. A transaction failing a required check reverts its intended changes, although an included call can still consume gas. Real token payment flows may need separate approvals.'
      ),
      s(
        'Reading and changing state differ',
        'A local read can ask a node to simulate or inspect a contract without recording a new transaction. A state-changing operation needs an accepted transaction or execution path. Displaying a quoted price is not the same as locking it in. Other transactions may change inventory or prices before the user’s call executes. Order and conditions must be part of the user’s interpretation.'
      ),
      s(
        'Automatic does not mean correct',
        'A contract enforces the rules it actually has, including mistakes. It can be manipulated through unintended interactions or depend on unsafe outside inputs. Published code and audits can improve evidence but cannot guarantee that every edge case is safe. A contract named insurance or escrow may not provide the protections its everyday name suggests. Inspect the rules and the promises separately.'
      ),
      s(
        'Some rules can change',
        'A deployment may be immutable, upgradeable through a proxy, pausable, or controlled by administrator permissions. These are specific powers, not properties shared by every contract. Upgrades can fix problems and introduce new trust. Identify who can change implementation, move funds, freeze actions, or set prices, and whether users have time and a working path to exit before changes apply.'
      ),
    ],
    demo: {
      kind: 'execution',
      title: 'A purchase succeeds only if its checks pass',
      labels: ['Request', 'Required payment', 'Inventory', 'Recorded result'],
      note: 'Illustrative token payment rule. Gas and the separate token-approval transaction are omitted.',
      stages: [
        f(
          'Quote',
          'Read the current rule',
          'A read reports price and stock. It does not reserve inventory.',
          ['Buy one', '2 tokens', '1 unit', 'No change'],
          'Read only'
        ),
        f(
          'Check',
          'Evaluate conditions',
          'The submitted action satisfies the fictional payment and inventory checks.',
          ['Pay 2', '2 provided', '1 available', 'Checks pass'],
          'Execute'
        ),
        f(
          'Commit',
          'Record related changes together',
          'The contract decreases stock and records the buyer’s access. These are one successful operation.',
          ['Buyer authorized', '2 received', '0 units', 'Buyer has access'],
          'Committed'
        ),
        f(
          'Fail',
          'A second purchase has no stock',
          'A later call fails the inventory check. Its intended purchase changes revert; an included call can still cost gas.',
          ['Second buyer', 'No purchase recorded', '0 units', 'Reverted'],
          'No partial purchase'
        ),
      ],
    },
    questions: [
      q(
        'Does reading a quote reserve its price and stock?',
        'Not by itself. State can change before execution.',
        'Always, without a transaction.',
        'Only if the wallet has a colorful icon.',
        'A read observes or simulates; a recorded reservation needs explicit rules.'
      ),
      q(
        'Does a smart contract’s name prove its protection?',
        'No. Inspect its actual rules and dependencies.',
        'Yes, escrow always guarantees delivery.',
        'Yes, insurance always guarantees compensation.',
        'Names are claims, not executable behavior.'
      ),
      q(
        'What should be checked for an upgradeable contract?',
        'Who can upgrade, under what process, and with what exit path.',
        'Only the contract’s token symbol.',
        'Whether its website has animations.',
        'Upgrade authority changes the trust model.'
      ),
    ],
    takeaway:
      'A contract reliably applies its actual rules under network assumptions. Understanding those rules matters more than the name.',
    transfer:
      'A contract sale fails after the wallet showed stock. Explain a plausible ordering-related cause and why a fee may still exist.',
    resources: ['contract', 'security', 'gas'],
  },
  {
    id: 'coins-tokens',
    chapter: 4,
    title: 'Coins and fungible tokens',
    lead: 'A native coin belongs to the network’s accounting rules. A token has its own contract and supply rules.',
    objectives: [
      'Distinguish native balances and token balances',
      'Interpret contract identity and decimals',
      'Explain supply authority and allowances',
    ],
    sections: [
      s(
        'Two accounting locations',
        'ETH is native to Ethereum and is used in its protocol fee system. A typical ERC-20 token tracks balances in a contract. One address can therefore have a native balance and balances in many token contracts. A wallet combines these into an interface. Hiding a token from that list does not erase the contract’s balance, and importing it does not mint new units.'
      ),
      s(
        'Fungibility describes interchangeable units',
        'Within one fungible asset’s rules, one unit is interchangeable with another unit of the same asset. This does not mean two different contracts with the same ticker are interchangeable. The relevant identity includes the network and contract address. A bridged representation can add another layer of backing and redemption dependencies even if the name resembles the original token.'
      ),
      s(
        'Decimals change display, not economic substance',
        'Contracts commonly store integer units while interfaces divide by a decimal scale for display. For a token using 6 decimals, 1,500,000 base units display as 1.5 tokens. The number of decimals does not establish scarcity, quality, or market value. Inconsistent formatting can create a large misunderstanding, so interpretation needs the token’s actual conventions.'
      ),
      s(
        'Transfers and allowances are different records',
        'A direct transfer updates token balances under the contract’s rules. An allowance grants a spender a defined ability to transfer on the owner’s behalf. In a simple example, an approval of 100 does not itself move those 100 tokens. Implementations can differ, including fees, pauses, restrictions, and unusual allowance behavior. A standard interface improves interoperability without guaranteeing identical economics.'
      ),
      s(
        'Supply rules decide who can create or destroy units',
        'A contract may have fixed supply, authorized minting, burning, or administrator controls. An issuer can sometimes freeze or restrict transfers. Ask who has each power and what constrains it. A token shown in a wallet is only a record until its utility, rights, demand, and redemption promises are independently understood. A familiar logo cannot answer those questions.'
      ),
    ],
    demo: {
      kind: 'ledger',
      title: 'One address, separate asset records',
      labels: [
        'Native ETH',
        'Token T units',
        'Displayed Token T',
        'Allowance to S',
      ],
      note: 'Fictional ERC-20-style token with 6 decimals and simple allowance accounting.',
      stages: [
        f(
          'Locate',
          'Read independent balances',
          'The account has ETH and token base units in different accounting systems.',
          ['0.5 ETH', '1,500,000', '1.5 T', '0 T'],
          'Two ledgers'
        ),
        f(
          'Display',
          'Apply the decimal scale',
          'Dividing the integer by one million changes display, not supply.',
          ['0.5 ETH', '1,500,000', '1.5 T', '0 T'],
          'Same balance'
        ),
        f(
          'Approve',
          'Grant a spending limit',
          'Approving one T does not transfer it or change the native coin balance in this fee-omitted view.',
          ['0.5 ETH', '1,500,000', '1.5 T', '1 T'],
          'Authority only'
        ),
        f(
          'Spend',
          'The spender uses half a T',
          'A simple transfer reduces the owner’s token balance and remaining allowance. Native gas costs are omitted.',
          ['0.5 ETH', '1,000,000', '1 T', '0.5 T'],
          'Token state changed'
        ),
      ],
    },
    questions: [
      q(
        'A 6-decimal token stores 1,500,000 units. What is the display?',
        '1.5 tokens.',
        '1,500,000 tokens in every interface.',
        '0.0000015 tokens.',
        'Divide by 10 to the power of the declared decimal scale.'
      ),
      q(
        'Two tokens share a ticker. Are they necessarily the same asset?',
        'No. Check the network and contract.',
        'Yes, ticker symbols are globally unique.',
        'Yes, if their logos match.',
        'Names and logos can be duplicated.'
      ),
      q(
        'Does an approval itself transfer the approved amount?',
        'Not in the simple standard allowance model.',
        'Always.',
        'Only when the user hides the token.',
        'Authority and asset movement are distinct state changes.'
      ),
    ],
    takeaway:
      'Locate the actual asset record, interpret its units, and inspect the powers behind its supply and transfer rules.',
    transfer:
      'A wallet lists two assets named USD. Explain how you would distinguish them without relying on logos.',
    resources: ['erc20', 'accounts', 'bridges'],
  },
  {
    id: 'nfts',
    chapter: 4,
    title: 'NFTs and ownership claims',
    lead: 'A unique token can point to an image or a right. These are related records, not the same object.',
    objectives: [
      'Identify a token by network, contract, and ID',
      'Separate ownership, metadata, hosting, and license',
      'Explain what a transfer does not guarantee',
    ],
    sections: [
      s(
        'Uniqueness is scoped to a token system',
        'An NFT identifies a particular token within a contract. Its identity includes the network, contract address, and token ID. Another contract can issue a token with the same image and the same numeric ID. The ERC-721 interface tracks ownership and transfer behavior; it does not create a globally unique image or automatically authenticate the issuer’s real-world identity.'
      ),
      s(
        'The token and media can live in different places',
        'A token may refer to metadata that contains a name, image link, or other properties. The metadata and media can be onchain, content-addressed, or hosted at ordinary URLs. A token transfer does not necessarily move or preserve those files. A mutable link or administrator-controlled metadata function can change what an interface displays while the token ownership record remains unchanged.'
      ),
      s(
        'Ownership of the token is one claim',
        'Holding an NFT does not automatically convey copyright, commercial usage rights, physical ownership, or admission to an event. Those rights require their own terms and enforcement. A project may offer a license conditioned on token ownership, but the wording and jurisdiction matter. An artist’s authorship and a buyer’s right to display a copy are also different questions.'
      ),
      s(
        'Availability needs a maintenance plan',
        'A content identifier can help detect whether retrieved bytes match the reference. It does not force someone to retain and serve those bytes forever. Hosting, pinning, gateways, and storage incentives affect availability. Inspect whether metadata is mutable, which parties can update it, and what happens if the project’s website disappears. The token can survive while its usual visual presentation breaks.'
      ),
      s(
        'Transferability is not a guarantee of demand',
        'A token can represent access, a collectible, a position, or a credential-like claim. Some implementations restrict transfers. Even a transferable token may have little liquidity. Marketplace royalties and display conventions can depend on implementation and marketplace behavior. Evaluate the specific use and obligations instead of treating uniqueness as a promise of lasting value.'
      ),
    ],
    demo: {
      kind: 'identity',
      title: 'The token survives; the image may not',
      labels: [
        'Token identity',
        'Owner record',
        'Metadata pointer',
        'Media / rights',
      ],
      note: 'Fictional NFT. No copyright or enforceable offchain right is created by this example.',
      stages: [
        f(
          'Identify',
          'Locate the unique token',
          'Contract C, token 42 is distinct from token 42 in another contract.',
          ['Chain A · C · #42', 'Alice', 'URL M', 'Image + separate terms'],
          'Scoped identity'
        ),
        f(
          'Transfer',
          'Change the owner record',
          'Bob becomes the token owner. The media URL and license terms do not automatically change.',
          ['Chain A · C · #42', 'Bob', 'URL M', 'Terms unchanged'],
          'Token transferred'
        ),
        f(
          'Host fails',
          'The hosted media is unavailable',
          'The owner record can remain while the image fails to load.',
          ['Chain A · C · #42', 'Bob', 'URL M', 'Host offline'],
          'Availability problem'
        ),
        f(
          'Inspect',
          'Check which promises survive',
          'A durable reference, retained bytes, and clear license answer different questions.',
          [
            'Same token',
            'Bob',
            'Inspect mutability',
            'Check retention + terms',
          ],
          'Separate layers'
        ),
      ],
    },
    questions: [
      q(
        'Does buying an NFT automatically transfer copyright?',
        'No. Examine separate rights and license terms.',
        'Yes, under ERC-721.',
        'Only if the file is large.',
        'The token standard does not define copyright ownership.'
      ),
      q(
        'Does a content identifier guarantee permanent hosting?',
        'No. Someone must retain and serve the content.',
        'Yes, the hash stores every byte forever.',
        'Only if the NFT is sold twice.',
        'Integrity and availability are different properties.'
      ),
      q(
        'What identifies a particular NFT?',
        'Network, contract, and token ID.',
        'Only its image.',
        'Only its numeric token ID.',
        'Uniqueness is scoped to the relevant contract and chain.'
      ),
    ],
    takeaway:
      'Separate token identity, ownership, metadata integrity, media availability, and legal rights.',
    transfer:
      'An NFT’s image changes after a sale. List two technical possibilities and one nontechnical question to investigate.',
    resources: ['erc721', 'ipfs', 'pinning'],
  },
  {
    id: 'oracles',
    chapter: 4,
    title: 'Oracles and outside information',
    lead: 'A contract can apply a rule perfectly to a bad input. Follow the data before trusting the result.',
    objectives: [
      'Explain why external data needs a defined path',
      'Identify freshness and source dependencies',
      'Separate agreement on data from real-world truth',
    ],
    sections: [
      s(
        'Deterministic execution needs shared inputs',
        'If each verifier independently fetched a changing website during execution, they might obtain different answers. Contracts therefore use defined mechanisms to bring outside data into an agreed execution context. An oracle can report prices, events, randomness, or other information. The contract then applies its rules to the supplied values rather than directly observing the world.'
      ),
      s(
        'A data pipeline has several decisions',
        'A price report can involve market selection, collection, filtering, aggregation, signing, delivery, and update conditions. Each step creates assumptions. A median of several independent sources can reduce one source’s influence, but several sources may share an upstream provider or market. “Many reporters” is not the same as many independent observations.'
      ),
      s(
        'Correct values can become stale',
        'A price might have been reasonable when measured but dangerous when used later. Consumers need to consider timestamps, update thresholds, delays, and exceptional conditions. A lending contract using an old collateral price can misjudge risk. Freshness is part of input quality, not merely a user-interface detail. A valid signature authenticates a report without guaranteeing that it is current.'
      ),
      s(
        'Adversaries target the cheapest dependency',
        'A thinly traded market can be manipulated. A reporter key can be compromised. Delivery can stop during congestion. A contract can read the wrong feed or use the wrong units. Security analysis should ask how much an attacker can gain from influencing the consumed value and what it costs to influence that particular data path. Consensus onchain does not repair every upstream problem.'
      ),
      s(
        'The consumer also needs failure rules',
        'Applications can define bounds, freshness checks, pauses, or alternative paths when data is unavailable. Those controls have their own governance and availability tradeoffs. Refusing stale data may stop legitimate actions, while accepting it may create losses. Inspect both normal operation and the policy for missing, inconsistent, or extreme inputs. The oracle and the consuming contract form one dependency chain.'
      ),
    ],
    demo: {
      kind: 'dependencies',
      title: 'A correct rule can consume an old price',
      labels: [
        'Market observation',
        'Oracle report',
        'Contract check',
        'Application result',
      ],
      note: 'Invented prices and timestamps. Not an evaluation of any real oracle feed.',
      stages: [
        f(
          'Observe',
          'Measure an outside price',
          'A reporter observes a price at time T. The contract cannot directly inspect every market.',
          ['$100 at T', 'Not delivered', 'Waiting', 'No change'],
          'Outside observation'
        ),
        f(
          'Report',
          'Publish a defined input',
          'The report is accepted with its timestamp and units.',
          ['$100 at T', '$100 · timestamp T', 'Freshness passes', 'Use $100'],
          'Input accepted'
        ),
        f(
          'Delay',
          'The market moves before an update',
          'The signed report can remain authentic while no longer representing the latest market conditions.',
          [
            '$70 at T+delay',
            '$100 · old T',
            'Must recheck age',
            'Risk of stale input',
          ],
          'Stale ≠ forged'
        ),
        f(
          'Guard',
          'Apply the consumer’s freshness rule',
          'This fictional consumer pauses the dependent action rather than silently treating the old report as current.',
          ['$70', '$100 · too old', 'Freshness fails', 'Action paused'],
          'Explicit failure policy'
        ),
      ],
    },
    questions: [
      q(
        'Does an authentic report guarantee current market truth?',
        'No. It can be stale or based on weak sources.',
        'Yes, a signature measures every market.',
        'Only if the contract is public.',
        'Authenticity, freshness, and quality are separate.'
      ),
      q(
        'Why not fetch an arbitrary website inside consensus execution?',
        'Verifiers need agreed inputs rather than potentially different live responses.',
        'Websites cannot contain numbers.',
        'Every URL is already stored onchain.',
        'External observations need a defined delivery and verification mechanism.'
      ),
      q(
        'What should a consumer do with missing data?',
        'Follow an explicit, inspected failure policy.',
        'Assume the last value is safe forever.',
        'Pretend the asset has no price risk.',
        'Bounds, pauses, and fallback paths have tradeoffs that need evaluation.'
      ),
    ],
    takeaway:
      'An oracle extends the trust boundary. Trace source, aggregation, freshness, delivery, and consumer checks.',
    transfer:
      'A lending app reports normal operation during an oracle outage. Which evidence would you inspect before accepting that claim?',
    resources: ['oracle', 'security', 'aave'],
  },
]
