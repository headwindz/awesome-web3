---
term: "Mempool"
topic: "wallets-transactions"
definition: "A mempool is a node’s local collection of pending transactions. Nodes can see different sets of transactions before a block is produced."
---

One explorer sees a pending payment and another cannot find it. Each may be asking a different node. A transaction can reach one waiting room before it reaches the next.

Nodes may learn about different pending transactions at different times. Once a [block](../../blockchain-basics/block/en.md) includes a transaction, nodes remove it from their pending view as they update to the new chain state.

<NextNonce />

## Why two observers see different pending transactions

A node can store a valid unconfirmed transaction while it waits for inclusion. Propagation takes time and nodes have their own policies for accepting or evicting pending transactions. A producer can also receive transactions privately. Those facts explain why a wallet and explorer may have different views even if both follow the same accepted chain.

## How a pending record changes

A pending transaction can be included, dropped by a node, or replaced by another transaction under applicable rules. On Ethereum, transactions from the same account with the same nonce compete for that position. Once a block includes one, the others cannot execute at the same nonce on that history.

## Why two explorers can see different pending transactions

A wallet broadcasts a transaction through one node. Some nodes relay it and place it in their pending pools while others may never receive it or may drop it under local rules. Seeing it as pending at one service confirms that service has observed it. Inclusion requires a block.

## When a pending entry disappears

A node may remove a low-fee transaction from its local queue while another node retains it. A missing lookup alone cannot establish cancellation. For an Ethereum payment, check the sender’s confirmed nonce and look for a mined transaction using the same nonce before deciding whether the original request can still execute.

## Further reading

- [Ethereum transactions](https://ethereum.org/developers/docs/transactions/)
- [Flashbots Protect overview](https://docs.flashbots.net/flashbots-protect/overview)
