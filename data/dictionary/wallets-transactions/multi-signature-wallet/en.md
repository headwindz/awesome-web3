---
term: "Multi-Signature Wallet"
topic: "wallets-transactions"
definition: "A multisignature wallet requires a threshold of approvals, such as two of three owners, to authorize a payment."
---

A club requires two of three officers to approve spending. If one is away, the other two can still pay a bill. If two are away, the remaining officer must wait.

<SignatureThreshold />

In a two-of-three multisig, two approved signers can authorize a transaction and one signer can be unavailable. On an EVM chain this is often implemented as a [smart contract wallet](../smart-contract-wallet/en.md), whose rules can be inspected independently of the website.

## A two-of-three arrangement

Imagine a treasury with three independent signers and a threshold of two. One signer can propose a transfer, but a second must approve the same action before it can execute. The organization can continue operating if one signer loses access. The threshold also keeps any single signing key from authorizing a treasury transfer on its own.

## The threshold is one part of control

Signers can lose independence if their keys are kept on the same device or by the same person. Some implementations also support modules, delegates, or upgrade paths with their own permissions. Review how signers can be rotated and what other authorization routes exist before treating the advertised threshold as a complete description of custody.

## Approving a treasury payment with two signers

A three-person team configures its wallet to require two signatures. One member proposes a payment, and two approved signers authorize the same details. Whether an additional execution transaction is needed depends on the wallet. The threshold helps define how the team handles both loss of access and unauthorized use.

## How it works

1. **Propose a transaction**: A signer prepares the exact action for review.
2. **Collect approvals**: In a two-of-three setup, two distinct approved signers must authorize it.
3. **Execute the action**: The account verifies the approvals before carrying out the transaction.

## Replacing a departing signer

A two-of-three treasury has two available owners and one departing owner. The available pair can authorize a change replacing the departing address. After execution, read the owner list and threshold from the wallet contract and test the new approval workflow. An offchain staff directory cannot change the wallet’s signing rules.

## Further reading

- [Safe smart account concepts](https://docs.safe.global/advanced/smart-account-concepts)
- [Ethereum wallets](https://ethereum.org/wallets/)
