---
term: "Onchain / Offchain"
topic: "blockchain-basics"
definition: "Onchain activity enters the blockchain’s shared record. Offchain activity happens elsewhere and may later settle on the chain."
aliases: ["Onchain","Offchain","On-chain","Off-chain"]
---

A ticket site changes your display name instantly but asks for a signature to transfer the ticket. The site stores the profile in its database while a contract records who owns the ticket.

An exchange can match an order in an offchain database, then use an [onchain transaction](../../wallets-transactions/transaction/en.md) when funds are withdrawn. Keeping work offchain can improve speed or cost, while later settlement still depends on how the system proves the result.

<GameView />

## Tracing where the evidence lives

Suppose an application matches orders on its server and settles the final transfers in a smart contract. The server can process matching quickly, while anyone can inspect the transfers on the chain. A transaction record may still leave the original order history or the reason a trade was matched available only through the operator.

## What a commitment provides

An application can store a digest onchain while leaving the document itself elsewhere. Once you obtain the document, you can hash it and check whether it matches the commitment. The digest does not give you the document back. Verifiability and availability depend on different components, so ask where each piece of evidence can be retrieved.

## Where a ticket app keeps its records

A ticket app might store ownership in a contract and keep ticket artwork on a web server. The chain can show which address owns the ticket, while the server delivers the picture. If the server disappears, the ownership record can still exist even if the artwork becomes unavailable.

## Reconciling a batch settlement

A marketplace records three sales of 8, 12 and 15 units in its database and settles 33 onchain after deducting a fee of 2. The chain shows the net payment. The merchant needs the order IDs, fee record and settlement transaction ID to explain why the invoice total was 35.

## Further reading

- [Ethereum transaction structure and lifecycle](https://ethereum.org/developers/docs/transactions/)
- [Ethereum optimistic rollup guide](https://ethereum.org/developers/docs/scaling/optimistic-rollups/)
