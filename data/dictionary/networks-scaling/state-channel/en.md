---
term: "State Channel"
topic: "networks-scaling"
definition: "A Layer 2 scaling solution where participants conduct multiple transactions off-chain and only settle the final state on-chain. State channels enable instant, low-cost transactions for use cases like micropayments and gaming. Lightning Network for Bitcoin is a prominent example."
---

Two participants can sign successive offchain balances and publish only the closing outcome. An onchain dispute window can let either participant submit a newer signed state if an older one is proposed for settlement.

Channel participants can exchange signed balance updates privately after locking funds onchain. When closing, they can submit the appropriate final state for settlement. [Lightning](../lightning-network/en.md) connects payment channels so a payment can travel through multiple participants.

## Updating a balance without publishing each step

Two participants can open a channel and sign successive balances under its rules. An updated signed state can record a service payment while leaving previous updates offchain. Closing the channel submits evidence to the base chain so its contract or scripts can distribute the locked funds.

## Handling an out-of-date close

A participant may try to settle using an older state. Channel designs define ways for others to respond with newer evidence or exercise other remedies. Monitoring, dispute windows, and who holds the necessary data affect how participants can defend their claims.

## Updating balances without publishing every move

Two players lock funds in a channel and exchange signed updates after each round. Once they agree on the latest balance, they can settle that result onchain. A dispute procedure lets either party bring signed evidence to the chain if the other stops cooperating.

## Further reading

- [Ethereum state channels](https://ethereum.org/developers/docs/scaling/state-channels/)
- [Ethereum scaling](https://ethereum.org/developers/docs/scaling/)
