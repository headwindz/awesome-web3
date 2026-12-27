---
term: "Nonce"
topic: "wallets-transactions"
definition: "An Ethereum transaction nonce is a sequence number for one sender. It orders that account’s transactions and prevents the same signed transaction from executing twice on the same chain."
---

An Ethereum account has sent transactions numbered 0 through 6. Its next ordinary transaction needs 7. A transaction numbered 8 must wait for that gap to close.

On Ethereum, a [transaction](../transaction/en.md) from an account normally uses its next nonce. If a lower-nonce transaction is still pending, later transactions from that account can wait behind it. In mining, the same word also refers to a value varied during hashing.

<NextNonce />

## Keeping transactions from one account in order

Suppose an Ethereum account has already used nonces zero through four. A transaction with nonce five can execute next. A transaction signed with nonce six waits until five has been used, even if six offers a higher fee. This gives later transactions an ordering constraint tied to their sender.

## Why replacement uses the same position

Wallets can attempt to replace a stuck pending transaction by submitting another signed transaction with that account nonce and fee terms that satisfy node policies. Only one transaction can occupy the position on the accepted history. Check the account and the included transaction hash when deciding which action was actually carried out.

## Why a later Ethereum payment can wait

An Ethereum account sends transactions with nonces 12 and 13. If nonce 12 stays pending, nonce 13 normally cannot execute first from that account. A valid replacement with the same nonce can compete for inclusion, subject to the node's relay rules and the network's fee conditions.

## Coordinating two payment workers

Two workers read the same next nonce of 42 and prepare different payments from one Ethereum account. Only one can settle with that nonce. A shared queue can reserve 42 and 43 separately, associate each with an invoice and reconcile receipts. If 42 stalls, 43 must wait even when its fee is higher.

## Further reading

- [Ethereum accounts](https://ethereum.org/developers/docs/accounts/)
- [Ethereum transactions](https://ethereum.org/developers/docs/transactions/)
