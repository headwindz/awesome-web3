---
term: "TPS (Transactions Per Second)"
topic: "networks-scaling"
definition: "A throughput measure that counts transactions processed per second under a given workload."
---

Read the counting rule before comparing TPS figures. A network might report submitted transactions, successfully executed user transactions, or transactions that include validator votes. The elapsed time to finality is a separate measurement.

To interpret a TPS figure, check the measurement interval and what the source counted as a [transaction](../../wallets-transactions/transaction/en.md). One transaction can bundle many app actions, and two networks may count different activity even when they report the same unit.

## Counting comparable work

A throughput figure can count simple payments, contract calls, internal votes, or all submitted transactions depending on the source. A benchmark may use independent transactions that can run in parallel, while production workloads can contend for the same state. The numerator needs a definition.

## Throughput and user experience

A chain can process many transactions per second while a particular action still waits for a block or stronger finality. Sustained throughput, latency, failure rate, and workload mix answer different questions. Use the measurement closest to the activity being compared.

## Comparing two throughput claims

A system processing 600 transactions over 10 seconds averages 60 TPS during that interval. Another system may count bundled operations or internal votes differently. Meaningful comparisons identify what was counted, the time window and the workload.

## Further reading

- [Solana core concepts](https://solana.com/developers/docs/core)
- [Ethereum scaling](https://ethereum.org/developers/docs/scaling/)
