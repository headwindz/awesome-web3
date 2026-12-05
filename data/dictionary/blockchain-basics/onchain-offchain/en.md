---
term: "Onchain / Offchain"
topic: "blockchain-basics"
definition: "Onchain activity or data is processed or recorded through a blockchain. Offchain activity or data resides outside that chain."
aliases: ["Onchain","Offchain","On-chain","Off-chain"]
---

An app may compute a result offchain and submit a hash, signature, or proof onchain. A rollup can execute a transaction on its Layer 2 and then publish data or commitments to Layer 1. In that case the same execution is onchain from the L2 perspective and outside Ethereum L1 execution.

An exchange can match an order in an offchain database, then use an [onchain transaction](../../wallets-transactions/transaction/en.md) when funds are withdrawn. Keeping work offchain can improve speed or cost, while later settlement still depends on how the system proves the result.

## Tracing where the evidence lives

Suppose an application matches orders on its server and settles the final transfers in a smart contract. The server can process matching quickly, while anyone can inspect the transfers on the chain. A transaction record may still leave the original order history or the reason a trade was matched available only through the operator.

## What a commitment provides

An application can store a digest onchain while leaving the document itself elsewhere. Once you obtain the document, you can hash it and check whether it matches the commitment. The digest does not give you the document back. Verifiability and availability depend on different components, so ask where each piece of evidence can be retrieved.

## Where a ticket app keeps its records

A ticket app might store ownership in a contract and keep ticket artwork on a web server. The chain can show which address owns the ticket, while the server delivers the picture. If the server disappears, the ownership record can still exist even if the artwork becomes unavailable.

## Further reading

- [Ethereum transaction structure and lifecycle](https://ethereum.org/developers/docs/transactions/)
- [Ethereum optimistic rollup guide](https://ethereum.org/developers/docs/scaling/optimistic-rollups/)
