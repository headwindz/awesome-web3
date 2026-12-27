---
term: "Peer-to-Peer (P2P)"
topic: "blockchain-basics"
definition: "In a peer-to-peer network, computers exchange data directly with one another. A blockchain uses these connections to relay transactions and blocks."
---

Your computer sends a transaction to three neighbors. Each can relay it to neighbors of its own. A distant node may receive several copies and recognize them as the same transaction.

In a peer-to-peer blockchain network, peers can relay blocks and transactions to one another. [Nodes](../node/en.md) may still have different roles and use services to discover peers. The term describes how they communicate rather than every detail of how the system is governed.

<PeerRelay />

## How a message travels

A Bitcoin transaction reaches the network when a wallet or intermediary sends it to connected peers. Those peers may verify and relay it, allowing the message to reach participants far beyond the original connections. Each peer has its own partial view of pending transactions. Two explorers can therefore disagree about a pending payment while remaining in agreement about accepted blocks.

## What the network shape tells you

Peer-to-peer describes the links that carry protocol messages. There can still be structured roles such as seed services for finding peers and gateways for users who connect through web apps. To evaluate independence, look at both who can exchange protocol messages and who has the power to decide what becomes accepted history.

## How a transaction spreads

A wallet sends a signed transaction to one node. That node can pass it to several peers, which relay it again. Each peer applies its own relay checks, so observing a transaction at one node does not establish that every other node has received it.

## Diagnosing a slow broadcast

In Bitcoin a peer can announce a transaction by identifier. A neighbor that already has it can skip the download. Another neighbor requests the data and checks its relay policy before forwarding it. A wallet connected to one peer may therefore see the payment well before an unrelated explorer does.

## Further reading

- [Bitcoin peer-to-peer network](https://developer.bitcoin.org/devguide/p2p_network.html)
- [Bitcoin whitepaper](https://bitcoin.org/bitcoin.pdf)
