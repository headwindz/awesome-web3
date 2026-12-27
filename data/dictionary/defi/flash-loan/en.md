---
term: "Flash Loan"
topic: "defi"
definition: "A flash loan lets a contract borrow without collateral if it returns the funds and any fee in the same transaction. Otherwise the transaction reverts."
---

Imagine borrowing 1,000 units with a fee of one. If the final step can return only 1,000, the lender’s check fails and the transaction unwinds, including the original loan.

A flash loan is repaid, including any required fee, within the same transaction that borrowed it. If repayment fails, the transaction [reverts](../../smart-contracts/revert/en.md), rolling back the loan and the intermediate actions in that transaction.

<AtomicLoan />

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

## Refinancing without temporary savings

A borrower owes 1,000 in market A. A flash loan clears that debt, freeing collateral to deposit in market B. If B allows a new loan of 1,001, the transaction can return 1,000 plus a hypothetical fee of one. A lower borrowing limit in B can cause the entire refinancing to revert.

## Further reading

- [Aave flash loan guide](https://aave.com/docs/aave-v3/guides/flash-loans)
- [ERC-3156 flash loan interface](https://eips.ethereum.org/EIPS/eip-3156)
