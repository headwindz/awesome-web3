---
term: "Blob (EIP-4844)"
topic: "networks-scaling"
definition: "A temporary data payload attached to a special Ethereum transaction, commonly used by rollups."
aliases: ["Blob","EIP-4844"]
---

Ethereum’s consensus layer distributes blob data and retains it for a limited period under protocol rules. Ethereum execution can refer to a blob through a commitment-derived hash. Blob gas is measured and priced separately from transaction execution gas.

Ethereum blobs let a [rollup](../rollup/en.md) publish batches more cheaply through a distinct fee market. Protocol support for retrieving blob data is time-limited, so applications that need historical batches later rely on archival services or their own copies.

## Data space for rollup batches

An Ethereum blob transaction can carry data whose commitment is visible to the protocol. Rollups use this space to publish batch data without putting the full payload in ordinary execution calldata. Contracts can use the available commitment interfaces while blob contents are handled differently by the network.

## Retention and pricing

Blobs have their own fee mechanism and a limited protocol retention window. Services that need older data may need to archive it separately. When interpreting a rollup fee, distinguish the cost of its execution from the cost of publishing data to Ethereum.

## Why rollups publish data in blobs

A rollup batches many transactions into a compact payload. It can publish the payload in a blob and use a commitment to refer to that data. Ethereum provides availability for a limited protocol window, so a node that needs history later may fetch it from an archival service.

## Further reading

- [EIP-4844 blob transaction specification](https://eips.ethereum.org/EIPS/eip-4844)
- [Ethereum data availability guide](https://ethereum.org/developers/docs/data-availability/)
