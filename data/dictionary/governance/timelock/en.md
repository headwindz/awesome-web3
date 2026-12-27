---
term: "Timelock"
topic: "governance"
definition: "A timelock enforces a waiting period before an authorized action can run, giving people time to inspect a queued change."
aliases: ["Time Lock","Governance Timelock"]
---

A vote ends Monday but the action enters a 48-hour queue on Tuesday at noon. The earliest execution is Thursday at noon. The clock starts when the action enters the queue.

A passed upgrade can be queued for execution after a delay. In an [upgradeable contract](../../smart-contracts/upgradeable-contract-proxy/en.md), that gives users time to inspect the pending change, though its protection depends on whether any administrator can bypass the queue.

<QueueClock />

## From approval to execution

After governance approves an action, a timelock can queue the exact calls for a defined delay. Once the delay expires, an authorized executor or any eligible caller can execute the queued operation, depending on the contract.

## What the delay makes visible

The waiting period gives users time to inspect destinations, parameters, and permissions. Check whether a guardian can cancel an operation or bypass the queue through another path. The effective protection depends on which actions actually pass through the timelock.

## Following an executed proposal

An explorer can show a queue event for a specific operation and a later transaction that executes it. Compare the operation identifier and call parameters across both records. Governance approval, readiness after the delay, and actual execution are distinct stages that can appear days apart.

## Following an approved change through a delay

A proposal to change a fee passes on Monday and is queued with a two-day delay. Users have time to inspect the queued action before it becomes executable. Depending on the contract, someone may still have to send a separate transaction to carry it out.

## How it works

1. **Queue an approved action**: Governance schedules the operation for a future time.
2. **Wait through the delay**: Participants can inspect the operation before it is executable.
3. **Execute the queued action**: The timelock checks the schedule and authorization.

## Checking what was queued

A proposal promises to lower a fee to 0.5%. During the delay, decode the queued call and check the target contract’s units. A value of 50 means 0.5% in basis points but 5% if the denominator is 1,000. Report discrepancies while an authorized canceller still has time to act.

## Further reading

- [OpenZeppelin Governor implementation guide](https://docs.openzeppelin.com/contracts/5.x/governance)
- [Ethereum DAO governance overview](https://ethereum.org/dao/)
