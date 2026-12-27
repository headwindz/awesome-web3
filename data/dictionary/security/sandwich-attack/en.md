---
term: "Sandwich Attack"
topic: "security"
definition: "A sandwich attack places trades around another user’s swap to profit from the price movement, leaving that user with a worse execution price."
---

A swap receipt shows a worse price than expected. Nearby trades may help explain the change, but a bad fill alone cannot establish that anyone deliberately surrounded the order.

A sandwich relies on ordering trades around a victim's swap so the victim receives a worse rate within their allowed [slippage](../../defi/slippage/en.md). It is a specific kind of [MEV](../mev-maximal-extractable-value/en.md) tied to the way trades change pool prices.

<SwapLimit />

## How ordering affects the swap's terms

A swap's result depends on available liquidity at execution. When activity before it moves the price and activity after it reverses much of that movement, the middle swap can settle at worse terms. A minimum-output condition limits the poorest output the transaction will accept.

## What users can verify afterward

Compare the expected output and actual output, then examine the relevant pool activity around the transaction. Market changes and large trades can also affect execution, so check the account and pool evidence before attributing a specific loss to a sandwich.

## One execution detail worth checking

If the swap paid more per token than the interface initially quoted, read the actual settlement and the minimum-output field together. The difference shows how much execution latitude the trade allowed. Identifying a deliberate sequence requires the surrounding transactions and pool state, beyond the wallet's price display.

## Why a swap can execute near its limit

A swap can land between two related trades that move the price against it and then reverse much of the move. The trader might still receive at least their minimum amount while getting a worse result than the earlier quote. Reviewing the surrounding transactions helps distinguish the pattern from general market movement.

## Estimating the effect on a buyer

A buyer receives 96 tokens. Replaying the same order from the state immediately before the suspected opening trade gives 99 after the same fees. The difference is three tokens under that comparison. To attribute the gap, check for unrelated trades in between and trace whether the surrounding positions actually offset each other.

## Further reading

- [Ethereum guide to maximal extractable value](https://ethereum.org/developers/docs/mev/)
- [Uniswap guide to swap execution](https://developers.uniswap.org/docs/get-started/concepts/traders/swaps)
