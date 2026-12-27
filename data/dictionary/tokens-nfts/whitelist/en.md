---
term: "Whitelist"
topic: "tokens-nfts"
definition: "An allowlist, also called a whitelist, limits an action such as minting to approved participants. Other conditions can still apply."
---

A sale admits 500 addresses for 300 items. Getting on the list lets an address participate. Whether everyone gets an item depends on a separate allocation rule.

A mint contract can check whether a wallet is on an allowlist before accepting the transaction. For large sets, it can use a [Merkle proof](../../blockchain-basics/merkle-tree/en.md) to verify membership against a root without storing each address onchain.

<SupplyRace />

## Who can pass an eligibility check

A sale can maintain an explicit set of allowed addresses or publish a commitment and require each participant to show membership. The contract can combine eligibility with per-address limits or deadlines. The list grants only the action its rules allow.

## Where the list comes from

An organizer can populate addresses using earlier ownership, registrations, or manual review. Membership may depend on a specific snapshot and network. Check the official contract or published criteria before assuming a wallet connection proves eligibility.

## An example of a snapshot

A project may allow wallets that held an item at a specified block to claim a later reward. Buying the item after the block can grant ownership without eligibility for that claim. An address's present balance and its recorded balance at the snapshot answer different questions.

## When being on the list matters

A collection might give eligible wallets a two-hour window to mint one token each. A contract can check a list or verify proof of eligibility. The list grants permission under the sale rules, while actual minting can still depend on supply and completing a valid transaction in time.

## Enforcing a per-address allocation

A sale commits to an address and an allocation of five units in one Merkle leaf. The buyer proves inclusion and claims two. The contract also records the amount already claimed so a later request for four fails. A valid proof can be presented repeatedly unless the application tracks usage.

## Further reading

- [OpenZeppelin Merkle proof utilities](https://docs.openzeppelin.com/contracts/5.x/api/utils/cryptography#MerkleProof)
- [ERC-3643 permissioned token standard](https://eips.ethereum.org/EIPS/eip-3643)
