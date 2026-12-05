---
term: "Miner"
topic: "blockchain-basics"
definition: "A participant in a proof-of-work blockchain network who uses computational power to validate transactions and create new blocks. Miners compete to solve cryptographic puzzles and are rewarded with newly minted coins and transaction fees."
---

A Bitcoin miner constructs a candidate block and searches for a header that meets the target. A full node checks the resulting block independently and will reject it if its transactions or reward break the rules.

A miner assembles candidate transactions and attempts to find a valid proof before competitors do. Other [nodes](../node/en.md) independently verify the winning block, so proposing history and checking that it follows the rules are separate jobs.

## From transaction selection to a block

A Bitcoin miner can choose among transactions available to it and build a candidate that fits the block limits. Fees matter because the miner can claim them if the rest of the network accepts the block. The candidate also includes a special transaction for the permitted reward. Once the miner finds a valid header, it broadcasts the block for peers to check.

## How mining pools split the work

A pool can distribute jobs to many machines and account for their contributions using easier work targets called shares. A share gives the pool evidence that a machine is working. Only a result meeting the network target can create a Bitcoin block. Payout arrangements are pool policy, while block validation remains a network rule.

## Following a miner's work

A miner assembles a candidate block and tries many variations of its header. When it finds a hash below the target, it broadcasts the candidate. Other nodes still check the entire block. If its transactions break the rules, valid proof of work alone will not persuade those nodes to accept it.

## Further reading

- [Bitcoin mining guide](https://developer.bitcoin.org/devguide/mining.html)
- [Bitcoin blockchain guide](https://developer.bitcoin.org/devguide/block_chain.html)
