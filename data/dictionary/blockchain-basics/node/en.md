---
term: "Node"
topic: "blockchain-basics"
definition: "A node runs blockchain software to exchange and check network data. A full node independently enforces the rules for accepting blocks."
---

Your wallet shows yesterday’s balance while a friend sees today’s payment. Compare the latest block each data source has processed. A computer still catching up can answer correctly for an older block.

One node may serve application requests, while another keeps the full chain and checks every new block. A [validator](../validator/en.md) has additional consensus duties, so a network can have nodes that verify and relay data without voting on blocks.

<NodeLag />

## What a full node checks

A full node can verify an incoming block from its peers against protocol rules and the state it has already checked. For a payment, that can include verifying the signature and checking that the inputs are still spendable. A remote wallet service can give you the result of its own checks, while operating a node lets you query software you control.

## Storage, access, and consensus duties

Node operators can have different storage and serving goals. An archive service may preserve historical state to answer old balance queries, whereas a validating node can use a storage policy that drops data it no longer needs for routine verification. Staking and mining add duties beyond running the verification software.

## What a node does when a block arrives

A full node can receive a block from a peer, check it against the network rules and update its view of the ledger if the block belongs on the chosen chain. An ordinary full node can do this without proposing blocks or collecting rewards.

## Choosing a node for historical queries

A tax report needs a contract balance at the end of last year. A synced node may have the block and all its transactions yet have pruned the old state needed for that query. Test a read at the actual cutoff block before scheduling thousands of account lookups.

## Further reading

- [Ethereum nodes and clients](https://ethereum.org/developers/docs/nodes-and-clients/)
- [Ethereum proof of stake](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
- [Ethereum JSON-RPC block parameters](https://ethereum.org/developers/docs/apis/json-rpc/)
