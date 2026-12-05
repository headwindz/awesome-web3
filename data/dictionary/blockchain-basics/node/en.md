---
term: "Node"
topic: "blockchain-basics"
definition: "Software that participates in a blockchain network by sharing, tracking, or verifying data according to its role."
---

You can run an Ethereum node to verify chain data and serve your own application without putting up stake. Proposing blocks or attesting as a validator is an additional role with separate requirements.

One node may serve application requests, while another keeps the full chain and checks every new block. A [validator](../validator/en.md) has additional consensus duties, so a network can have nodes that verify and relay data without voting on blocks.

## What a full node checks

A full node can verify an incoming block from its peers against protocol rules and the state it has already checked. For a payment, that can include verifying the signature and checking that the inputs are still spendable. A remote wallet service can give you the result of its own checks, while operating a node lets you query software you control.

## Storage, access, and consensus duties

Node operators can have different storage and serving goals. An archive service may preserve historical state to answer old balance queries, whereas a validating node can use a storage policy that drops data it no longer needs for routine verification. Staking and mining add duties beyond running the verification software.

## What a node does when a block arrives

A full node can receive a block from a peer, check it against the network rules and update its view of the ledger if the block belongs on the chosen chain. An ordinary full node can do this without proposing blocks or collecting rewards.

## Further reading

- [Ethereum nodes and clients](https://ethereum.org/developers/docs/nodes-and-clients/)
- [Ethereum proof of stake](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
