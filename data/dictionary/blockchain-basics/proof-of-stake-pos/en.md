---
term: "Proof of Stake (PoS)"
topic: "blockchain-basics"
definition: "Proof of stake uses assets committed by validators to secure consensus. Protocol rules determine voting weight, rewards and penalties."
---

Would splitting a stake of 100 units across ten identities give someone ten times the influence? In a system that weights votes by stake, those identities still share 100 units of weight.

A validator commits stake and may be chosen to propose or vote on blocks. Some protocols apply [slashing](../../security/slashing/en.md) to specified conflicting actions, making dishonest votes carry a potential cost.

<StakeWeight />

## How stake enters block decisions

In Ethereum, the protocol assigns validators opportunities to propose blocks and duties to attest to the chain they see. Voting decisions carry effective stake weight. Nodes verify those messages and apply the consensus rules to choose a head and finalize checkpoints. A validator can earn rewards for participation and lose rewards or stake for behavior covered by the respective penalty rules.

## What to examine across networks

The term describes a family of designs. Two chains may differ in who can delegate, how quickly stake can leave, and what evidence triggers slashing. For a user deciding whether a payment is settled, the relevant signal is the network's own confirmation or finality status. For an operator, signing-key controls and reliable participation matter as well.

## From locked stake to a block vote

Suppose a validator is selected to propose a block. Other validators check it and can attest to the result. The protocol defines how stake affects these duties and how to reward or penalize behavior. In systems with slashing, contradictory signed votes can put stake at risk.

## When voting power goes offline

Imagine four operators control 40%, 25%, 20% and 15% of active stake. If the largest goes offline, three operators remain but only 60% of voting weight can participate. Ethereum needs two thirds for checkpoint agreement. Tracking operator concentration helps explain why finality can stall while blocks continue.

## Further reading

- [Ethereum proof of stake](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
- [Ethereum proof-of-stake rewards and penalties](https://ethereum.org/developers/docs/consensus-mechanisms/pos/rewards-and-penalties/)
