---
title: Why blockspace is limited
objectives:
  - Explain resource limits and congestion
  - 'Distinguish throughput, latency, and finality'
  - Describe verification and data costs
---

Capacity limits protect the ability to verify the system. Raising a limit changes more than the queue.

## Every verifier has a resource budget

A network asks participants to process transactions, validate execution, communicate data, and maintain relevant state. Unlimited block sizes or computation would demand unlimited resources. Practical limits bound what can be included. They also affect the hardware and bandwidth needed to participate independently. Capacity is therefore linked to the cost of checking the system, not just its ability to display fast transfers.

## Demand can exceed available capacity

Imagine six equal-sized operations competing for four available execution slots in a fictional block. Some wait or need better fee terms. Real chains meter multiple resources and transactions need different amounts of work, so raw transaction count is an incomplete metric. A complex contract call and a plain payment need not consume comparable capacity.

## Three speed claims describe different things

Throughput measures work completed over an interval. Latency is the delay before a particular response or inclusion. Finality describes a later confidence or settlement condition. A system can acknowledge requests quickly while final settlement takes longer. Comparing networks by one transactions-per-second number can hide workload, hardware, data availability, and security assumptions.

## More capacity creates tradeoffs

Increasing a limit can lower congestion under one workload while raising bandwidth, processing, and storage demands. If fewer independent participants can afford verification, control can concentrate. Engineering improvements can reduce costs, but the tradeoff must still be analyzed. A benchmark from specialized hardware is not a universal experience for home operators or applications under adversarial load.

## Scaling can move or amortize work

Batching can share fixed costs. Rollups can execute outside the base layer while using it for defined data and settlement functions. Compression can reduce bytes. These approaches change where work happens and which evidence must be published. Ask which bottleneck is relieved, which new role appears, and whether independent users can still obtain the data and verify the result.

```learn-demo
### Six requests compete for four slots

Equal-sized fictional operations. Real networks use resource meters rather than this simple slot count.

- Waiting demand
- Block capacity
- Included now
- Still waiting

### Arrive | Demand reaches the queue

Six requests arrive before the next fictional block.

Demand

- 6 requests
- 4 slots
- 0
- 6

### Select | Choose a capacity-bounded set

A producer selects four acceptable requests. Capacity is not permission to include invalid ones.

Capacity bound

- 6 requests
- 4 slots
- 4
- 2

### Next block | Remaining requests wait

Two requests need a later opportunity. New arrivals can add further competition.

Latency

- 2 remaining
- 4 new slots
- Up to 2
- Depends on arrivals

### Tradeoff | Doubling capacity increases work

Eight slots could fit the example demand, but participants must process and communicate more work.

Capacity has a cost

- 6 requests
- 8 slots
- 6 possible
- Higher resource load
```

```learn-quiz
### Does a high throughput number prove fast finality?

- Yes, they are identical metrics.
- Only if a token is stable.
- No. Throughput and finality measure different things.

Ask which response and security milestone the benchmark measures.

### Why limit execution work per block?

- To prevent all transactions permanently.
- To make invalid transactions valid.
- To bound processing and verification requirements.

Resource budgets affect participation and operation.

### What does batching principally share?

- Some fixed overhead across multiple operations.
- Every private signing key.
- A guarantee of zero fees.

Amortization helps specific costs, not every dependency.
```

## Takeaway

A capacity claim is meaningful only with its workload, verification costs, and settlement assumptions.

## Apply it

Compare “10,000 TPS” claims by listing the missing workload, hardware, data, and finality details.
