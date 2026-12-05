---
term: "Mempool"
topic: "wallets-transactions"
definition: "A node's local pool of pending transactions it has accepted for possible inclusion in a block."
---

Each node can hold its own set of pending transactions based on what it received and accepted. Private order flow may bypass the public mempool entirely, so visibility varies by network and submission path.

Nodes may learn about different pending transactions at different times. Once a [block](../../blockchain-basics/block/en.md) includes a transaction, nodes remove it from their pending view as they update to the new chain state.

## Why two observers see different pending transactions

A node can store a valid unconfirmed transaction while it waits for inclusion. Propagation takes time and nodes have their own policies for accepting or evicting pending transactions. A producer can also receive transactions privately. Those facts explain why a wallet and explorer may have different views even if both follow the same accepted chain.

## How a pending record changes

A pending transaction can be included, dropped by a node, or replaced by another transaction under applicable rules. On Ethereum, transactions from the same account with the same nonce compete for that position. Once a block includes one, the others cannot execute at the same nonce on that history.

## Why two explorers can see different pending transactions

A wallet broadcasts a transaction through one node. Some nodes relay it and place it in their pending pools while others may never receive it or may drop it under local rules. Seeing it as pending at one service confirms that service has observed it. Inclusion requires a block.

## Further reading

- [Ethereum transactions](https://ethereum.org/developers/docs/transactions/)
- [Flashbots Protect overview](https://docs.flashbots.net/flashbots-protect/overview)
