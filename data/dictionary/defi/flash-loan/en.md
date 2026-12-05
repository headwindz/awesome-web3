---
term: "Flash Loan"
topic: "defi"
definition: "An uncollateralized loan that must be borrowed and repaid within a single blockchain transaction. Flash loans enable complex DeFi strategies like arbitrage and collateral swaps, but can also be exploited for attacks. Popularized by Aave and dYdX."
---

The loan is available only within one transaction. The transaction must meet repayment conditions, including any fee, before it completes. Aave also documents a multi-asset mode that can open regular debt when the borrower qualifies.

A flash loan is repaid, including any required fee, within the same transaction that borrowed it. If repayment fails, the transaction [reverts](../../smart-contracts/revert/en.md), rolling back the loan and the intermediate actions in that transaction.

## Why the lending contract can enforce repayment

A flash lender delivers funds during a transaction and checks that the required amount has been returned before the call completes. If the final balance check fails, execution reverts and the intermediate state changes do not persist. The sender can still pay the network fee for execution.

## Where the design is useful

A self-contained operation can move collateral or refinance debt without holding the full amount in advance. Both sides depend on the contract code executing as expected. When studying a flash loan, trace the permission to move funds and the repayment check at the transaction boundary.

## A loan that settles before the transaction ends

Imagine a refinancing contract that needs temporary funds to close an old loan before opening a replacement. A flash loan can supply the temporary balance. If the replacement cannot deliver the funds needed for settlement, the whole state change reverts under ordinary flash-loan repayment rules, and the sender can still owe network fees.

## How it works

1. **Borrow**: The lender makes the funds available inside one transaction.
2. **Use the funds**: The borrower carries out the intended operations.
3. **Settle or revert**: The lender checks repayment. If repayment fails, the transaction rolls back.

## Further reading

- [Aave flash loan guide](https://aave.com/docs/aave-v3/guides/flash-loans)
- [ERC-3156 flash loan interface](https://eips.ethereum.org/EIPS/eip-3156)
