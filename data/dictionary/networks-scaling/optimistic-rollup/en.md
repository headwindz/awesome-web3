---
term: "Optimistic Rollup"
topic: "networks-scaling"
definition: "An optimistic rollup batches transactions and publishes results that stand unless successfully challenged during a dispute period."
aliases: ["Optimistic L2"]
---

A batch claims a balance of 12. An observer who replays the transactions gets 10. The challenge period gives that observer time to contest the claim before the system treats it as settled.

A user can see an optimistic rollup transaction quickly while its posted result remains challengeable. If the design permits a valid [fault proof](../fault-proof/en.md) to reject a bad commitment, the withdrawal process needs enough time for that verification.

<BatchCost />

## How disputed claims are handled

A rollup publishes a claim about the state produced by processing transactions. Its settlement contracts define a period and procedure for challenging a false claim. The mechanism depends on participants having the data and opportunity needed to check the result.

## Why confirmations arrive in stages

A sequencer may acknowledge a transaction quickly. Batch publication and the resolution of a state claim happen later. A canonical withdrawal can depend on that later stage. Read the status shown in the bridge or explorer before equating local execution with final settlement.

## From local execution to an accepted claim

A group of transfers executes on the rollup. The operator posts data and a claim about the resulting state, and the design allows eligible disputes during a challenge window. A canonical withdrawal can depend on that window and the resolution of any dispute.

## How it works

1. **Execute on Layer 2**: Transactions are ordered and processed in the rollup.
2. **Publish to Layer 1**: The rollup makes transaction data available and submits claims about the resulting state.
3. **Allow disputes**: The protocol allows incorrect claims to be contested during its challenge period.
4. **Complete settlement**: A claim can be used for eligible withdrawals after the protocol’s requirements are met.

## Why local transfers can continue

A user receives 20 tokens on the rollup and spends five there in the next block. The sequencer can build on the locally computed balance while the base chain still allows challenges. A canonical withdrawal depends on acceptance of the relevant state claim. The two actions therefore have different waiting times.

## Further reading

- [Ethereum optimistic rollup guide](https://ethereum.org/developers/docs/scaling/optimistic-rollups/)
- [OP Stack fault proof specification](https://specs.optimism.io/fault-proof/index.html)
