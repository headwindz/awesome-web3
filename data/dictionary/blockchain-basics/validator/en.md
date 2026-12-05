---
term: "Validator"
topic: "blockchain-basics"
definition: "A participant in a proof-of-stake blockchain who validates transactions and creates new blocks. Validators stake cryptocurrency as collateral and earn rewards for honest behavior while risking penalties for malicious actions."
---

An Ethereum proof-of-stake validator may propose a block or vote on a block seen by its node. Failing to participate and signing conflicting messages are distinct behaviors and can carry different penalties.

A validator's duties can include proposing a block or voting on blocks received from others. Many participants run regular [nodes](../node/en.md) that independently check those blocks without holding validator duties.

## Proposals, attestations, and keys

A validator selected to propose a block provides a candidate for the network. Other validators can attest to the chain they see, while ordinary nodes still check the block independently. A validator uses a signing key for these messages. Keeping that key safe matters because two live copies can produce conflicting signed messages if their software falls out of sync.

## Downtime and conflicting votes

A validator that goes offline can miss duties and rewards. A validator that signs messages forbidden by a protocol can face slashing if the evidence is submitted and accepted. Ethereum defines these conditions separately. An operator needs both reliable uptime and controls that prevent a signing key from acting independently in two places.

## Why a validator needs to stay online

A validator may be scheduled to propose a block or vote on blocks produced by others. An offline validator misses those duties and may earn less or incur penalties under the network rules. The stake secures its role, while its software performs the day-to-day checking and signing.

## Further reading

- [Ethereum proof of stake](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
- [Ethereum proof-of-stake rewards and penalties](https://ethereum.org/developers/docs/consensus-mechanisms/pos/rewards-and-penalties/)
