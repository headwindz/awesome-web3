---
term: "Solana"
topic: "networks-scaling"
definition: "A high-performance Layer 1 blockchain using Proof of History and Proof of Stake. Solana is known for fast transaction speeds and low fees. Its native token is SOL, used for staking and transaction fees."
---

Solana transactions declare the accounts they will read or write. Transactions whose account access is compatible can run in parallel, while conflicting writes have to be coordinated.

On Solana, state lives in accounts that a transaction lists when invoking a [program](../../smart-contracts/solana-program/en.md). Transactions with nonconflicting account access can be executed in parallel, while transactions that use the same writable accounts may have to wait.

## How applications represent state

Solana instructions call programs and pass in the accounts needed for processing. A program's code and the application data it manages can live in separate accounts. Transactions describe which accounts will be accessed, which helps the runtime identify when operations can execute independently.

## Reading a transaction in Solana terms

A transaction can contain multiple instructions and require signatures from different parties. The fee payer, program IDs, and data accounts each have different roles. An explorer can show inner instructions and confirmation status, which helps separate what the transaction requested from what execution did.

## Why account access can affect scheduling

Two transactions that write to the same account can contend for that shared state. Operations that use separate writable accounts give the runtime more room to schedule work independently. Check which accounts an instruction touches when analyzing potential bottlenecks in an application.

## Reading a transaction with several instructions

A Solana wallet action may bundle multiple instructions, such as creating a token account and transferring tokens. An explorer can show the programs and accounts each instruction used. The transaction's status helps you distinguish a successful bundle from a failure during one of its steps.

## Further reading

- [Solana core concepts](https://solana.com/developers/docs/core)
- [Solana whitepaper](https://solana.com/solana-whitepaper.pdf)
