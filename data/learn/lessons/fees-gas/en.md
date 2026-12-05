---
title: Fees and gas
objectives:
  - Calculate a simple gas fee
  - 'Distinguish gas limit, gas used, and price'
  - Explain why an included revert can still cost gas
---

Separate the amount of work from its unit price, and a spending cap from the actual bill.

## Gas measures work, not money by itself

Gas is a metering unit for execution. Different operations consume different amounts. A plain Ethereum transfer between simple accounts is commonly modeled as 21,000 gas; contract interactions can require much more. The gas limit bounds how much execution work the transaction may consume. It is not an amount of ETH and is not interchangeable with a fee-per-gas setting.

## The bill combines quantity and price

In our illustration, 21,000 gas at 10 gwei per gas costs 210,000 gwei, or 0.00021 ETH. A gwei is one billionth of an ETH. For the standard fee-market model, the effective execution price depends on the block’s base fee and the allowed priority payment, constrained by the sender’s cap. The maximum budget is not necessarily the actual amount charged.

## Why the price changes

Users compete for limited block resources. Base fees adjust according to protocol rules as demand changes. A priority fee can influence producer incentives, but does not make an invalid transaction valid or guarantee inclusion at an exact time. Fee estimation is a prediction under uncertainty. Increasing the amount sent is different from increasing the execution work, especially for a simple transfer.

## Failure can still consume resources

If an included contract call reverts, its intended state changes are rolled back, but work already performed can still be charged. A transaction rejected before inclusion is a different case. Running out of gas also differs from a normal successful call. Explain failure by identifying when it happened and which resources the network already spent checking or executing it.

## Keep the fee model in context

An execution fee may not be the whole user cost. Rollups can include data-publication costs, applications may charge their own fees, and sponsored account systems can place payment responsibilities elsewhere. In the lab, Alice pays a plain base-layer transfer fee. Do not generalize its number to a bridge, swap, deployment, or every network. Check the units and the payer each time.

```learn-demo
### Build the bill from units and price

Illustrative execution fee only. Base fee, tips, and other network-specific costs are simplified.

- Gas used
- Price per gas
- Execution fee
- Total with 0.25 ETH

### Units | Count execution units

The same plain transfer uses 21,000 units in this model. A gas unit is not an ETH.

Quantity

- 21,000 gas
- 10 gwei
- Not calculated
- Not calculated

### Price | Choose an effective unit price

Change the control to see the price component. We hold work constant.

Unit price

- 21,000 gas
- 10 gwei
- Not calculated
- Not calculated

### Multiply | Multiply, then convert units

Gas times gwei per gas yields gwei. Divide by one billion to get ETH.

Actual illustration

- 21,000 gas
- 10 gwei
- 0.00021 ETH
- 0.25021 ETH

### Compare | A cap is a ceiling

A higher maximum cap permits a higher price; it does not necessarily cause the full cap to be charged.

Budget ≠ bill

- 21,000 gas
- 10 gwei
- 0.00021 ETH
- 0.25021 ETH
```

```learn-quiz
### 21,000 gas at 10 gwei costs how much?

- 0.00021 ETH.
- 21,000 ETH.
- 10 ETH.

21,000 × 10 ÷ 1,000,000,000 = 0.00021.

### An included contract call reverts. Can a fee remain?

- No, every failed call is free.
- Yes. Execution work can still be charged.
- Only if it transfers an NFT.

Reverting the intended changes does not erase resources consumed.

### What does a higher fee cap guarantee?

- Immediate finality.
- Only more permitted budget, not exact inclusion timing.
- That the full cap is always spent.

Budget limits and actual market conditions are separate.
```

## Takeaway

Fee = metered work × effective price, with context-specific extra costs and payment rules.

## Apply it

A swap estimate shows more gas than a plain transfer. Explain why the amount of money swapped is not the only relevant variable.
