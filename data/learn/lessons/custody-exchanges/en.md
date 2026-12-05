---
title: Custody and exchanges
objectives:
  - Trace a custodial deposit and withdrawal
  - Distinguish solvency from a reserve snapshot
  - Locate who can block or authorize movement
---

An exchange balance is a claim on an operator; an onchain balance is a different kind of record.

## Who signs on the network?

A custodial exchange typically controls addresses and signing systems on behalf of many users. After a deposit, the app credits an internal account. The exchange may consolidate deposits or keep assets in pooled addresses. The number beside a user’s name is not necessarily a dedicated onchain balance at an address they control. The user usually asks the operator to process a withdrawal.

## Two ledgers, two kinds of promise

Imagine Alice deposits 100 fictional units. The network records a transfer to an exchange-controlled address. Separately, the exchange records a 100-unit liability to Alice. Internal trading can update customer claims without a network transaction for every trade. Settlement between the operator and the user happens when a withdrawal is actually executed, subject to the service’s rules and ability to pay.

## Availability and solvency differ

A service can temporarily suspend withdrawals while remaining solvent, or display a functioning interface while unable to meet all claims. A visible reserve address shows assets at a point in time. It does not by itself reveal all liabilities, encumbrances, ownership arrangements, or whether the operator borrowed those assets. Assessing solvency requires more than a balance screenshot.

## Self-custody changes responsibilities

With a simple self-custody account, the user controls the signer and must maintain its recovery path. This reduces some operator dependencies but introduces key loss, authorization mistakes, and software risks. Hardware custody changes where a key operates. A multisignature arrangement changes the approval threshold. Each approach distributes powers and responsibilities differently; none eliminates all risk.

## Inspect the exit path

Ask who can initiate, approve, delay, or refuse a withdrawal. Check whether the asset is supported on the intended network and whether the recipient can use it there. A withdrawal request marked complete in an app should be connected to an actual network result when one is claimed. Understand the distinction before interpreting an account balance as direct onchain control.

```learn-demo
### The exchange has a ledger inside the ledger

A simplified custodial example. No particular exchange or reserve claim is evaluated.

- Alice onchain
- Exchange onchain
- Alice’s claim
- Withdrawal

### Start | Before the deposit

Alice controls 100 units onchain. The exchange owes her nothing yet.

Self-custody

- 100 units
- 0 units
- 0 units
- None

### Deposit | Assets move to the operator

The network transfer and internal customer credit are separate records.

Custodial claim

- 0 units
- 100 units
- 100 units
- Not requested

### Request | A request is not settlement

Alice asks for 40 back. Until execution, the exchange still controls the onchain funds.

Operator dependency

- 0 units
- 100 units
- 100 units
- 40 requested

### Settle | The withdrawal executes

The exchange sends 40 and reduces its liability to Alice by 40.

Settled

- 40 units
- 60 units
- 60 units
- 40 recorded
```

```learn-quiz
### Who generally signs a custodial withdrawal transaction?

- The user’s app password directly onchain.
- Every user in the exchange.
- The operator’s signing system.

The customer requests; the custodian controls the network signer.

### Does a reserve-address screenshot prove solvency?

- No. Liabilities and other obligations also matter.
- Yes, even if customer liabilities are unknown.
- Yes, if the screenshot is recent.

Assets alone do not establish the complete balance sheet.

### What new responsibility accompanies simple self-custody?

- Guaranteeing token market prices.
- Maintaining signing security and a usable recovery path.
- Allowing the exchange to reset the key.

Control and recovery obligations move together.
```

## Takeaway

Follow both the operator’s assets and its promises to customers. A displayed claim is not the same as controlling the signer.

## Apply it

A platform shows 100 units and withdrawals are paused. List what you know and what evidence is still missing.
