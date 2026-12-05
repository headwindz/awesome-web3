---
term: "Sandwich Attack"
topic: "security"
definition: "A transaction-ordering attack that places trades before and after another user's swap, worsening its execution price."
---

For a trader, the visible effect is often a worse execution price than the initial quote. Understanding the minimum acceptable output helps explain the boundary between a valid fill and a rejected swap.

A sandwich relies on ordering trades around a victim's swap so the victim receives a worse rate within their allowed [slippage](../../defi/slippage/en.md). It is a specific kind of [MEV](../mev-maximal-extractable-value/en.md) tied to the way trades change pool prices.

## How ordering affects the swap's terms

A swap's result depends on available liquidity at execution. When activity before it moves the price and activity after it reverses much of that movement, the middle swap can settle at worse terms. A minimum-output condition limits the poorest output the transaction will accept.

## What users can verify afterward

Compare the expected output and actual output, then examine the relevant pool activity around the transaction. Market changes and large trades can also affect execution, so check the account and pool evidence before attributing a specific loss to a sandwich.

## One execution detail worth checking

If the swap paid more per token than the interface initially quoted, read the actual settlement and the minimum-output field together. The difference shows how much execution latitude the trade allowed. Identifying a deliberate sequence requires the surrounding transactions and pool state, beyond the wallet's price display.

## Why a swap can execute near its limit

A swap can land between two related trades that move the price against it and then reverse much of the move. The trader might still receive at least their minimum amount while getting a worse result than the earlier quote. Reviewing the surrounding transactions helps distinguish the pattern from general market movement.

## Further reading

- [Ethereum guide to maximal extractable value](https://ethereum.org/developers/docs/mev/)
- [Uniswap guide to swap execution](https://developers.uniswap.org/docs/get-started/concepts/traders/swaps)
