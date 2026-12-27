---
term: "Finality"
topic: "blockchain-basics"
definition: "Finality tells a recipient when a transaction can be treated as settled under a network’s security assumptions."
---

An exchange sees a deposit in the latest block but waits to credit it. The open question is whether the network could still settle on a different history that leaves the deposit out.

A transaction can be included before the network gives its block stronger settlement assurances. Proof-of-work systems accumulate [confirmations](../../wallets-transactions/confirmations/en.md), while some voting protocols explicitly finalize checkpoints when enough voting weight agrees.

<ConfirmationCount />

## Why inclusion comes first

A wallet may report a successful transaction as soon as the receipt is available. At that point the receipt describes execution in a particular block. If the accepted history reorganizes, the same transaction could appear later, execute with a different result, or remain pending. Finality is the assurance a recipient has that the block will remain part of the accepted history.

## Two ways to gain settlement confidence

Bitcoin recipients can wait for further blocks, which increases the work needed to replace the payment's history. An Ethereum application can separately observe the finalized checkpoint under proof of stake. An application's confirmation policy is a business rule. Compare it with the network signal before treating a credit, withdrawal, or handoff as settled.

## When a payment can be treated as settled

A payment may first show as included while competing branches are still possible. On Bitcoin, each later block adds work that would have to be overtaken to replace the payment's history. Ethereum also has a formal finalized status based on validator votes. The way to read the status depends on the network.

## Separating a credit from a withdrawal

A bridge can show a deposit as pending as soon as it sees the source event. Before releasing funds it can require that the finalized checkpoint descend from the deposit block. If votes stall, new blocks may still arrive while withdrawals wait. Monitoring the finalized checkpoint explains the delay.

## Further reading

- [Bitcoin payment processing](https://developer.bitcoin.org/devguide/payment_processing.html)
- [Ethereum proof of stake](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
