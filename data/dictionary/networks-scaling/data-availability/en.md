---
term: "Data Availability"
topic: "networks-scaling"
definition: "Whether participants can obtain the data needed to independently verify or reconstruct a chain’s state when required."
aliases: ["DA"]
---

An optimistic rollup needs available data so watchers can check and challenge state claims. A validity proof can show that a transition obeyed the rules while leaving users unable to reconstruct the resulting state if the required data is withheld. Historical archives address longer-term retrieval beyond a protocol’s data availability window.

A state commitment can show which data a system committed to while revealing little about the data itself. A rollup needs [data published](../blob-eip-4844/en.md) in a form that participants can obtain and verify when they reconstruct state or check results.

## Why a commitment is insufficient on its own

A commitment gives someone a way to check data after receiving it. It does not supply the data needed to reconstruct balances or check the claimed update. If a rollup depends on independent observers, those observers need access to the relevant material at the time their duties must be performed.

## The publication model affects recovery

Some systems publish data through a base chain, while others use a committee or separate network. Compare how participants check publication, how long data is retained, and who can help a user reconstruct state. These questions remain relevant even when a validity proof has verified an update.

## Knowing when a batch can be reconstructed

Suppose a rollup publishes a commitment identifying a batch. A verifier still needs access to the underlying data to independently reconstruct the relevant state. The network's data-availability design answers how and when those bytes can be checked. Keeping old data retrievable after that window is a separate archival question.

## Further reading

- [Ethereum data availability guide](https://ethereum.org/developers/docs/data-availability/)
- [ZKsync data availability implementation](https://docs.zksync.io/zksync-protocol/rollup/data-availability)
