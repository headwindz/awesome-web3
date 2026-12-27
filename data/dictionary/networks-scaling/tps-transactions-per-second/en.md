---
term: "TPS (Transactions Per Second)"
topic: "networks-scaling"
definition: "Transactions per second (TPS) measures throughput by dividing a transaction count by elapsed seconds. Comparisons depend on which transactions count."
---

A network records 6,000 transactions in one minute. That averages 100 TPS. It could have processed most of them in a burst, so the average tells you little about any one user’s wait.

To interpret a TPS figure, check the measurement interval and what the source counted as a [transaction](../../wallets-transactions/transaction/en.md). One transaction can bundle many app actions, and two networks may count different activity even when they report the same unit.

<Throughput />

## Counting comparable work

A throughput figure can count simple payments, contract calls, internal votes, or all submitted transactions depending on the source. A benchmark may use independent transactions that can run in parallel, while production workloads can contend for the same state. The numerator needs a definition.

## Throughput and user experience

A chain can process many transactions per second while a particular action still waits for a block or stronger finality. Sustained throughput, latency, failure rate, and workload mix answer different questions. Use the measurement closest to the activity being compared.

## Seeing a burst in the average

If all 6,000 transactions landed in the first ten seconds, the active interval would average 600 TPS and the next fifty seconds would have none. The full minute would still average 100 TPS. A peak figure needs its measurement window.

## Comparing completed work

One chain records 100 transactions per second, each paying ten recipients. Another records 500 single-recipient payments per second. Assuming all succeed, the first delivers 1,000 payouts per second. A payroll service should also track failures and time to settlement when comparing the two systems.

## Further reading

- [Solana core concepts](https://solana.com/developers/docs/core)
- [Ethereum scaling](https://ethereum.org/developers/docs/scaling/)
