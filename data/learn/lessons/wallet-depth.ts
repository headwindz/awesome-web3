import {
  question as q,
  section as s,
  stage as f,
  type CourseLesson,
} from '../lesson-types'
export const walletDepth: CourseLesson[] = [
  {
    id: 'accounts-recovery',
    chapter: 1,
    title: 'Accounts, keys, and recovery',
    lead: 'Follow one backup into multiple accounts, and separate recovery material from an app password.',
    objectives: [
      'Distinguish account, address, key, and recovery material',
      'Explain why recovery settings matter',
      'Compare phrase, custodial, and smart-account recovery',
    ],
    sections: [
      s(
        'An account is a record, not an installation',
        'In Ethereum’s simple externally owned account model, the network stores state such as balance and nonce at an address. A signing key authorizes transactions. The wallet application helps manage that key and read state. Reinstalling an interface does not create the old key again unless a recovery path supplies the necessary signing material. Other account models can use different authorization rules.'
      ),
      s(
        'One backup can lead to many keys',
        'Many wallets derive several keys and addresses from a common seed using standardized derivation paths. A recovery phrase is one way to encode material used to reconstruct that seed. It is not generally identical to one account’s private key. Recovering the right phrase with a different path, account index, or required passphrase can reveal a different set of addresses.'
      ),
      s(
        'A local password has a narrower job',
        'An app password often protects encrypted key material on one device. Changing it can protect that installation, but does not replace the keys an attacker already copied. A backup can recover authority on another compatible device without that local password. This is why a password reset, a key rotation, and a recovery procedure must not be treated as the same action.'
      ),
      s(
        'Recovery depends on the arrangement',
        'A custodial service may verify identity and restore access to its own records. A smart account may use guardians, several signers, or another configured rule. A hardware wallet may support restoring compatible backup material on another device. None of these should be inferred from the word wallet. Identify who can authorize recovery and which independent secrets or services must survive.'
      ),
      s(
        'Practice without exposing a secret',
        'Use the fictional diagram to explain the relationship between backup, derivation, address, and state. Never paste real recovery material into a lesson or an unfamiliar website. For an actual setup, use the provider’s verified instructions and understand what a recovery test reveals. A public address can locate a record, but cannot recreate a missing private signing key.'
      ),
    ],
    demo: {
      kind: 'identity',
      title: 'Recover authority, then find the same record',
      labels: [
        'Backup material',
        'Derivation settings',
        'Signing account',
        'Network record',
      ],
      note: 'Symbolic recovery material only. This page never asks for or generates a real recovery phrase.',
      stages: [
        f(
          'Separate',
          'Name the four objects',
          'A backup is separate from the path used to derive a particular account.',
          ['Fictional seed A', 'Path /0', 'Address A0', 'A0: 2 ETH'],
          'Distinct objects'
        ),
        f(
          'Derive',
          'Derive a second account',
          'Changing the account index yields another key and address, not a transfer from A0.',
          ['Fictional seed A', 'Path /1', 'Address A1', 'A0: 2 · A1: 0'],
          'Different account'
        ),
        f(
          'Restore',
          'Use the original settings',
          'The same material and settings reproduce the original authority. The network record did not move.',
          ['Fictional seed A', 'Path /0', 'Address A0', 'A0: 2 ETH'],
          'Recovered access'
        ),
        f(
          'Lose',
          'An address is insufficient',
          'Knowing the public address can reveal a balance but cannot reconstruct missing signing material.',
          ['Unavailable', 'Known path', 'Address A0', 'Still 2 ETH'],
          'Record ≠ authority'
        ),
      ],
    },
    questions: [
      q(
        'Does changing an app password rotate a copied signing key?',
        'No. The copied key may still authorize requests.',
        'Yes, on every network automatically.',
        'Only after hiding the asset.',
        'Installation protection and network authority are different.'
      ),
      q(
        'Why might correct backup words show an unexpected account?',
        'The derivation settings or required passphrase may differ.',
        'The blockchain deleted the old address.',
        'Every compatible wallet must show identical account lists.',
        'Recovery requires matching material and relevant settings.'
      ),
      q(
        'What can a public address recover by itself?',
        'A view of public state, not the private signing authority.',
        'Every private key for that account.',
        'The wallet’s local password.',
        'Addresses locate records; they are not recovery secrets.'
      ),
    ],
    takeaway:
      'Recovering access means reconstructing or reconfiguring authority under the account’s actual control model.',
    transfer:
      'Write a recovery dependency list for a fictional account. Which device, secret, setting, or person must remain available?',
    resources: ['accounts', 'hub'],
  },
  {
    id: 'custody-exchanges',
    chapter: 1,
    title: 'Custody and exchanges',
    lead: 'An exchange balance is a claim on an operator; an onchain balance is a different kind of record.',
    objectives: [
      'Trace a custodial deposit and withdrawal',
      'Distinguish solvency from a reserve snapshot',
      'Locate who can block or authorize movement',
    ],
    sections: [
      s(
        'Who signs on the network?',
        'A custodial exchange typically controls addresses and signing systems on behalf of many users. After a deposit, the app credits an internal account. The exchange may consolidate deposits or keep assets in pooled addresses. The number beside a user’s name is not necessarily a dedicated onchain balance at an address they control. The user usually asks the operator to process a withdrawal.'
      ),
      s(
        'Two ledgers, two kinds of promise',
        'Imagine Alice deposits 100 fictional units. The network records a transfer to an exchange-controlled address. Separately, the exchange records a 100-unit liability to Alice. Internal trading can update customer claims without a network transaction for every trade. Settlement between the operator and the user happens when a withdrawal is actually executed, subject to the service’s rules and ability to pay.'
      ),
      s(
        'Availability and solvency differ',
        'A service can temporarily suspend withdrawals while remaining solvent, or display a functioning interface while unable to meet all claims. A visible reserve address shows assets at a point in time. It does not by itself reveal all liabilities, encumbrances, ownership arrangements, or whether the operator borrowed those assets. Assessing solvency requires more than a balance screenshot.'
      ),
      s(
        'Self-custody changes responsibilities',
        'With a simple self-custody account, the user controls the signer and must maintain its recovery path. This reduces some operator dependencies but introduces key loss, authorization mistakes, and software risks. Hardware custody changes where a key operates. A multisignature arrangement changes the approval threshold. Each approach distributes powers and responsibilities differently; none eliminates all risk.'
      ),
      s(
        'Inspect the exit path',
        'Ask who can initiate, approve, delay, or refuse a withdrawal. Check whether the asset is supported on the intended network and whether the recipient can use it there. A withdrawal request marked complete in an app should be connected to an actual network result when one is claimed. Understand the distinction before interpreting an account balance as direct onchain control.'
      ),
    ],
    demo: {
      kind: 'ledger',
      title: 'The exchange has a ledger inside the ledger',
      labels: [
        'Alice onchain',
        'Exchange onchain',
        'Alice’s claim',
        'Withdrawal',
      ],
      note: 'A simplified custodial example. No particular exchange or reserve claim is evaluated.',
      stages: [
        f(
          'Start',
          'Before the deposit',
          'Alice controls 100 units onchain. The exchange owes her nothing yet.',
          ['100 units', '0 units', '0 units', 'None'],
          'Self-custody'
        ),
        f(
          'Deposit',
          'Assets move to the operator',
          'The network transfer and internal customer credit are separate records.',
          ['0 units', '100 units', '100 units', 'Not requested'],
          'Custodial claim'
        ),
        f(
          'Request',
          'A request is not settlement',
          'Alice asks for 40 back. Until execution, the exchange still controls the onchain funds.',
          ['0 units', '100 units', '100 units', '40 requested'],
          'Operator dependency'
        ),
        f(
          'Settle',
          'The withdrawal executes',
          'The exchange sends 40 and reduces its liability to Alice by 40.',
          ['40 units', '60 units', '60 units', '40 recorded'],
          'Settled'
        ),
      ],
    },
    questions: [
      q(
        'Who generally signs a custodial withdrawal transaction?',
        'The operator’s signing system.',
        'The user’s app password directly onchain.',
        'Every user in the exchange.',
        'The customer requests; the custodian controls the network signer.'
      ),
      q(
        'Does a reserve-address screenshot prove solvency?',
        'No. Liabilities and other obligations also matter.',
        'Yes, even if customer liabilities are unknown.',
        'Yes, if the screenshot is recent.',
        'Assets alone do not establish the complete balance sheet.'
      ),
      q(
        'What new responsibility accompanies simple self-custody?',
        'Maintaining signing security and a usable recovery path.',
        'Guaranteeing token market prices.',
        'Allowing the exchange to reset the key.',
        'Control and recovery obligations move together.'
      ),
    ],
    takeaway:
      'Follow both the operator’s assets and its promises to customers. A displayed claim is not the same as controlling the signer.',
    transfer:
      'A platform shows 100 units and withdrawals are paused. List what you know and what evidence is still missing.',
    resources: ['accounts', 'web3', 'mit'],
  },
  {
    id: 'approvals-phishing',
    chapter: 1,
    title: 'Signatures, approvals, and phishing',
    lead: 'Read the power being requested, even when the screen says “verify” or “free.”',
    objectives: [
      'Separate connecting, login, approval, and permit',
      'Explain why disconnecting does not revoke an allowance',
      'Recognize impersonation and misleading authorization',
    ],
    sections: [
      s(
        'Connection reveals a view; authorization grants a power',
        'Connecting commonly shares a selected public account with a site. A login signature can prove control of that account under a particular domain and message. A token approval changes a spender’s allowance in a contract. A permit can authorize an allowance through a signed message submitted later. These requests should not be grouped together just because a wallet displays all of them.'
      ),
      s(
        'An allowance survives the interface',
        'In a simple token example, Alice authorizes spender S to use up to 100 units. The token contract stores that limit. Closing the tab or disconnecting the site does not erase it. When S later transfers 10 using that allowance, balances change under the token’s rules. Revoking or reducing the allowance is a distinct accepted action and does not undo an already completed transfer.'
      ),
      s(
        'Gas-free can still carry consequences',
        'A permit signature may be collected without Alice paying a fee at that moment. Someone else can submit it before its deadline, subject to the contract’s domain and nonce checks. The authorization may therefore become usable later. A signed message should be judged by what a verifier can do with it, not by whether the signature itself has a visible gas charge.'
      ),
      s(
        'Phishing borrows familiar language',
        'A fake support agent may ask for recovery material to “restore” an account. A copied site may disguise an approval as a reward claim. A malicious request can have a valid signature once the user approves it. Verify the destination and requested fields through an independent path. A legitimate need to display a public balance does not require a recovery phrase.'
      ),
      s(
        'Use a permission-sized mental model',
        'Before authorizing, identify the network, verifying contract, action, spender or recipient, amount, duration, and nonce context when shown. If the interface cannot explain the effect, a familiar brand is insufficient evidence. Separate account compromise from one spender authorization: changing an allowance does not fix exposed signing material, and changing a local password does not erase copied keys.'
      ),
    ],
    demo: {
      kind: 'document',
      title: 'A permit is a document with future power',
      labels: [
        'Alice balance',
        'Signed permit',
        'Recorded allowance',
        'Spender action',
      ],
      note: 'Simplified ERC-2612-style sequence. Real tokens and signature systems may implement different rules.',
      stages: [
        f(
          'Connect',
          'Show an address',
          'The site can read the public account. No token allowance exists yet.',
          ['100 tokens', 'None', '0 tokens', 'Cannot spend'],
          'Connected only'
        ),
        f(
          'Sign',
          'Sign a specific permit',
          'Alice signs 100 for spender S. The signature exists offchain; the allowance is still zero.',
          ['100 tokens', '100 for S', '0 tokens', 'Needs submission'],
          'Signed ≠ recorded'
        ),
        f(
          'Submit',
          'Record the authorization',
          'A valid permit is submitted. It records an allowance without itself transferring the tokens.',
          ['100 tokens', 'Nonce consumed', '100 tokens', 'May spend up to 100'],
          'Allowance recorded'
        ),
        f(
          'Spend',
          'Use part of the allowance',
          'S transfers 10. In this simple example, Alice’s balance and remaining allowance both fall to 90.',
          ['90 tokens', 'Already used', '90 tokens', '10 transferred'],
          'Transfer recorded'
        ),
      ],
    },
    questions: [
      q(
        'A site is disconnected. What happens to its existing onchain allowance?',
        'It remains until changed or consumed under contract rules.',
        'It is always set to zero.',
        'The tokens return to the issuer.',
        'Connection state and contract state are separate.'
      ),
      q(
        'An offchain permit is signed but not submitted. What changed in this example?',
        'A usable signed authorization exists; allowance remains zero.',
        'Tokens have already moved.',
        'The allowance is definitely recorded.',
        'The signature can be submitted later; signing is a separate stage.'
      ),
      q(
        'What does a request to “verify your wallet” establish?',
        'Nothing about its safety until the requested authority is inspected.',
        'It must be a harmless login.',
        'It requires sharing recovery words.',
        'Marketing text does not define the signed operation.'
      ),
    ],
    takeaway:
      'Read authority, scope, and persistence. A harmless-looking interaction can grant a durable power.',
    transfer:
      'Explain why disconnecting a site, revoking an approval, and replacing a compromised signer solve different problems.',
    resources: ['erc20', 'permit', 'security'],
  },
]
