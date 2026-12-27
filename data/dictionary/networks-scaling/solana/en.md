---
term: "Solana"
topic: "networks-scaling"
definition: "Solana is a blockchain where programs operate on accounts. Transactions that don’t conflict over account access can run in parallel."
---

Two Solana transfers touch different accounts. If neither needs data the other changes, the runtime can process them in parallel. If both try to spend from the same account, the runtime has to order them.

On Solana, state lives in accounts that a transaction lists when invoking a [program](../../smart-contracts/solana-program/en.md). Transactions with nonconflicting account access can be executed in parallel, while transactions that use the same writable accounts may have to wait.

<AccountConflict />

## Reading a transaction with several instructions

A Solana wallet action may bundle multiple instructions, such as creating a token account and transferring tokens. An explorer can show the programs and accounts each instruction used. The transaction's status helps you distinguish a successful bundle from a failure during one of its steps.

## Why two readers can share an account

Imagine two purchases read the same price list but update different buyers’ balances. If every other shared account is read-only, the purchases can run together. A third transaction that edits the price list needs exclusive write access, so the runtime must order that edit relative to the purchases.

## Reading a multi-instruction payment

A Solana wallet can create a recipient’s token account and transfer tokens in one transaction. Each instruction names its program and accounts. If the transfer fails, the account creation also rolls back, although the fee payer can still be charged. Inspect the failing instruction index before retrying the whole payment.

## Further reading

- [Solana core concepts](https://solana.com/developers/docs/core)
- [Solana whitepaper](https://solana.com/solana-whitepaper.pdf)
- [Solana transaction pipeline and account locking](https://solana.com/developers/docs/core/transactions/transaction-pipeline)
- [Solana transaction execution](https://solana.com/developers/docs/core/transactions)
