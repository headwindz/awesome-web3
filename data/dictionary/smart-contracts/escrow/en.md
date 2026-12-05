---
term: "Escrow"
topic: "smart-contracts"
definition: "An arrangement that holds assets until specified conditions are met."
---

An escrow contract can hold a buyer’s payment until both sides confirm delivery. If fulfillment depends on an event the chain cannot observe, the agreement also needs rules for evidence, dispute resolution, or refunds.

In a sale, an escrow can release funds after the agreed event or return them when a timeout expires. A [smart contract](../smart-contract/en.md) can enforce conditions it can observe, but a dispute about a physical delivery may still require an external decision maker.

## Putting settlement conditions into custody

In a simple onchain sale, a buyer deposits funds and a contract releases them after specified evidence or approval. The contract can also define a refund path if a deadline passes. While funds are held, the parties' options depend on these written conditions.

## When the evidence comes from outside

A contract can check a signature or onchain event directly. A disagreement over delivery may require an arbitrator, multisignature rule, or oracle. Read who can supply the decisive evidence and how funds are released if the parties disagree.

## Setting a rule for a deposit's release

A buyer places payment in escrow before a seller delivers a digital item. The agreement may release funds when the buyer confirms delivery or after an arbitrator resolves a dispute. If delivery happens outside the blockchain, the contract needs an agreed way to learn or adjudicate what happened.

## Further reading

- [Solidity simple purchase example](https://docs.soliditylang.org/en/latest/solidity-by-example.html#safe-remote-purchase)
- [Ethereum oracles](https://ethereum.org/developers/docs/oracles/)
