---
term: "Validator"
topic: "blockchain-basics"
definition: "A validator checks proposed blocks and votes on the chain’s history. On Ethereum, validators also take turns proposing blocks when selected."
---

A validator can spend a round checking somebody else’s block. Its signed vote tells peers which history it supports, even when it never proposes a block that round.

A validator's duties can include proposing a block or voting on blocks received from others. Many participants run regular [nodes](../node/en.md) that independently check those blocks without holding validator duties.

<StakeWeight />

## Proposals, attestations, and keys

A validator selected to propose a block provides a candidate for the network. Other validators can attest to the chain they see, while ordinary nodes still check the block independently. A validator uses a signing key for these messages. Keeping that key safe matters because two live copies can produce conflicting signed messages if their software falls out of sync.

## Downtime and conflicting votes

A validator that goes offline can miss duties and rewards. A validator that signs messages forbidden by a protocol can face slashing if the evidence is submitted and accepted. Ethereum defines these conditions separately. An operator needs both reliable uptime and controls that prevent a signing key from acting independently in two places.

## Why a validator needs to stay online

A validator may be scheduled to propose a block or vote on blocks produced by others. An offline validator misses those duties and may earn less or incur penalties under the network rules. The stake secures its role, while its software performs the day-to-day checking and signing.

## Moving a validator to a new host

Two machines using the same validator key can see different chain tips and sign conflicting messages. During a migration, stop signing on the old host and transfer the signing history using the client’s supported procedure before enabling the new host. Check subsequent duties against the validator index.

## Further reading

- [Ethereum proof of stake](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
- [Ethereum proof-of-stake rewards and penalties](https://ethereum.org/developers/docs/consensus-mechanisms/pos/rewards-and-penalties/)
- [EIP-3076 slashing protection interchange](https://eips.ethereum.org/EIPS/eip-3076)
