---
term: "State Channel"
topic: "networks-scaling"
definition: "A state channel lets participants sign updates offchain and use a blockchain to settle the final state or resolve a dispute."
---

Two players sign a new score after every round. After ten rounds they can settle using the latest agreed score, keeping the earlier signed updates off the public ledger.

Channel participants can exchange signed balance updates privately after locking funds onchain. When closing, they can submit the appropriate final state for settlement. [Lightning](../lightning-network/en.md) connects payment channels so a payment can travel through multiple participants.

<ChannelBalance />

## Updating a balance without publishing each step

Two participants can open a channel and sign successive balances under its rules. An updated signed state can record a service payment while leaving previous updates offchain. Closing the channel submits evidence to the base chain so its contract or scripts can distribute the locked funds.

## Handling an out-of-date close

A participant may try to settle using an older state. Channel designs define ways for others to respond with newer evidence or exercise other remedies. Monitoring, dispute windows, and who holds the necessary data affect how participants can defend their claims.

## Updating balances without publishing every move

Two players lock funds in a channel and exchange signed updates after each round. Once they agree on the latest balance, they can settle that result onchain. A dispute procedure lets either party bring signed evidence to the chain if the other stops cooperating.

## Settling a metered service

A customer deposits 100 units for a data service. After each download both parties sign a numbered update. At update 40 they agree the provider has earned 12. A cooperative close distributes 12 and 88. If someone submits update 35, the other party needs the later signed state before the dispute deadline.

## Further reading

- [Ethereum state channels](https://ethereum.org/developers/docs/scaling/state-channels/)
- [Ethereum scaling](https://ethereum.org/developers/docs/scaling/)
