---
term: "Nonce"
topic: "wallets-transactions"
definition: "A number used once in cryptographic communication, often used in mining to find valid block hashes. In Ethereum, nonce also refers to the transaction count from an account, ensuring correct transaction ordering."
---

If an Ethereum account has already sent 12 transactions, its next normal transaction uses nonce 12. A pending transaction can compete with a replacement using that same nonce, subject to node fee policies.

On Ethereum, a [transaction](../transaction/en.md) from an account normally uses its next nonce. If a lower-nonce transaction is still pending, later transactions from that account can wait behind it. In mining, the same word also refers to a value varied during hashing.

## Keeping transactions from one account in order

Suppose an Ethereum account has already used nonces zero through four. A transaction with nonce five can execute next. A transaction signed with nonce six waits until five has been used, even if six offers a higher fee. This gives later transactions an ordering constraint tied to their sender.

## Why replacement uses the same position

Wallets can attempt to replace a stuck pending transaction by submitting another signed transaction with that account nonce and fee terms that satisfy node policies. Only one transaction can occupy the position on the accepted history. Check the account and the included transaction hash when deciding which action was actually carried out.

## Why a later Ethereum payment can wait

An Ethereum account sends transactions with nonces 12 and 13. If nonce 12 stays pending, nonce 13 normally cannot execute first from that account. A valid replacement with the same nonce can compete for inclusion, subject to the node's relay rules and the network's fee conditions.

## Further reading

- [Ethereum accounts](https://ethereum.org/developers/docs/accounts/)
- [Ethereum transactions](https://ethereum.org/developers/docs/transactions/)
