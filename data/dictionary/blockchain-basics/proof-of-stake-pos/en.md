---
term: "Proof of Stake (PoS)"
topic: "blockchain-basics"
definition: "A family of consensus mechanisms that use staked assets to select or weight protocol participants."
---

In Ethereum, validators propose or attest to blocks after placing ETH at stake. Signed evidence of certain conflicting actions can trigger penalties. Running a verifying node and participating as a staked validator are separate roles.

A validator commits stake and may be chosen to propose or vote on blocks. Some protocols apply [slashing](../../security/slashing/en.md) to specified conflicting actions, making dishonest votes carry a potential cost.

## How stake enters block decisions

In Ethereum, the protocol assigns validators opportunities to propose blocks and duties to attest to the chain they see. Voting decisions carry effective stake weight. Nodes verify those messages and apply the consensus rules to choose a head and finalize checkpoints. A validator can earn rewards for participation and lose rewards or stake for behavior covered by the respective penalty rules.

## What to examine across networks

The term describes a family of designs. Two chains may differ in who can delegate, how quickly stake can leave, and what evidence triggers slashing. For a user deciding whether a payment is settled, the relevant signal is the network's own confirmation or finality status. For an operator, signing-key controls and reliable participation matter as well.

## From locked stake to a block vote

Suppose a validator is selected to propose a block. Other validators check it and can attest to the result. The protocol defines how stake affects these duties and how to reward or penalize behavior. In systems with slashing, contradictory signed votes can put stake at risk.

## Further reading

- [Ethereum proof of stake](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
- [Ethereum proof-of-stake rewards and penalties](https://ethereum.org/developers/docs/consensus-mechanisms/pos/rewards-and-penalties/)
