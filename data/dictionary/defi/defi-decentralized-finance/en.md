---
term: "DeFi (Decentralized Finance)"
topic: "defi"
definition: "Decentralized finance (DeFi) uses smart contracts to run services such as trading and lending. Users interact with the contracts through wallets and apps."
---

Two lending websites display exactly the same outstanding loan. Both may be reading one contract. Closing either browser tab leaves the debt recorded at that contract address.

In a DeFi loan, contracts can accept [collateral](../collateral/en.md), track debt, and apply liquidation rules. The user can inspect onchain activity, but still relies on the contract code and any price feeds it uses.

<LoanView />

## Tracing an exchange from wallet to contract

A user can sign a swap request that an onchain contract executes against a pool. Other participants can inspect the contract address and the execution result. A hosted interface may quote prices or route trades, while the contracts hold assets and enforce the settlement rules.

## Where control still lives

A financial app can depend on oracle operators, upgrade administrators, front-end services, and governance. Those dependencies differ by implementation. Ask who can change the rules and what users can do if the usual interface stops working.

## A lending example

A deposit transaction can transfer collateral to a lending contract and create a position. A price feed helps determine how much the position can borrow, and anyone eligible under the rules can liquidate it after a threshold breach. The contracts, oracle, and governance each govern a different part of that result.

## What a lending app does when you borrow

A user connects a wallet and supplies collateral. The lending contract checks its value against the proposed debt and, if the position meets the rules, sends the borrowed asset. The app's interface helps construct the transaction. The contract holds the position and applies the repayment and liquidation rules.

## Following a receipt through two apps

Suppose a lending market issues a transferable receipt for a deposit. A second app accepts the receipt as collateral. To exit, the user may need to repay the second app, recover the receipt and redeem it in the first market. Available cash in the first market now matters to users of both apps.

## Further reading

- [Ethereum DeFi overview](https://ethereum.org/defi/)
- [Aave lending mechanics](https://aave.com/help/borrowing/borrow-tokens)
