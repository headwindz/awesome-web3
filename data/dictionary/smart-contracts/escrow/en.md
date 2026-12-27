---
term: "Escrow"
topic: "smart-contracts"
definition: "Escrow holds assets until agreed conditions determine who receives them. A smart contract can enforce conditions it can verify."
---

A buyer deposits payment before a parcel ships. If the parcel never arrives, what releases the money? The agreement needs a refund deadline or a way to resolve conflicting accounts.

In a sale, an escrow can release funds after the agreed event or return them when a timeout expires. A [smart contract](../smart-contract/en.md) can enforce conditions it can observe, but a dispute about a physical delivery may still require an external decision maker.

<EscrowDeadline />

## Putting settlement conditions into custody

In a simple onchain sale, a buyer deposits funds and a contract releases them after specified evidence or approval. The contract can also define a refund path if a deadline passes. While funds are held, the parties' options depend on these written conditions.

## When the evidence comes from outside

A contract can check a signature or onchain event directly. A disagreement over delivery may require an arbitrator, multisignature rule, or oracle. Read who can supply the decisive evidence and how funds are released if the parties disagree.

## Setting a rule for a deposit's release

A buyer places payment in escrow before a seller delivers a digital item. The agreement may release funds when the buyer confirms delivery or after an arbitrator resolves a dispute. If delivery happens outside the blockchain, the contract needs an agreed way to learn or adjudicate what happened.

## Handling a disputed delivery

A freelancer delivers a design file and the client disputes its quality. The contract can verify a file digest, but quality requires judgment. An agreement can designate a reviewer and specify whether a timeout triggers a refund, release or escalation. Without such a path, both parties may wait indefinitely for the other’s signature.

## Further reading

- [Solidity simple purchase example](https://docs.soliditylang.org/en/latest/solidity-by-example.html#safe-remote-purchase)
- [Ethereum oracles](https://ethereum.org/developers/docs/oracles/)
