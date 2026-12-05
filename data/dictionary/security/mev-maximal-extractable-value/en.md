---
term: "MEV (Maximal Extractable Value)"
topic: "security"
definition: "The maximum value that can be extracted from block production beyond standard rewards by reordering, including, or censoring transactions. Validators and searchers exploit MEV through strategies like front-running, back-running, and sandwich attacks, impacting users through slippage and failed transactions."
---

Transaction ordering can change who receives value. Arbitrage can bring pool prices closer together, while a swap placed at a disadvantage can receive less than its original quote.

MEV can come from choosing which transactions appear and their order. For example, trading between two venues after a price-changing swap can capture a temporary price gap. The term also covers harmful behavior such as a [sandwich attack](../sandwich-attack/en.md).

## Why a block is more than a transaction list

A block producer or builder can have choices about inclusion and ordering. A searcher can identify a profitable opportunity tied to those choices, such as bringing two market prices closer through arbitrage. The relevant value comes from how the operations fit together in a particular state.

## Which consequences users experience

Some activity improves price alignment, while other activity worsens execution for a user whose transaction changed the state. Determine who captured the value and which outcome would have been possible under different ordering. A reverted trade or price change can also have causes unrelated to MEV.

## Where ordering can create value

Suppose a swap leaves the same token priced differently across two venues. A later trade that reduces that difference can make a profit, and inclusion order determines who captures it. MEV is the broader value that can come from decisions about which transactions go into a block and where they appear.

## Further reading

- [Ethereum guide to maximal extractable value](https://ethereum.org/developers/docs/mev/)
- [Flashbots Protect overview](https://docs.flashbots.net/flashbots-protect/overview)
