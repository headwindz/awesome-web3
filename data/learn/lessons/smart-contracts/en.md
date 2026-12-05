---
title: What does a smart contract do?
objectives:
  - Explain deterministic execution and state
  - Distinguish a read from a state-changing transaction
  - Identify upgrade and administrator dependencies
---

A contract is an address with executable rules and state. Follow one conditional change, including the failure case.

## Rules applied by the network

A smart contract contains code and stored state that participants execute under the network’s rules. A call can inspect or change that state and interact with other contracts. For a given ordered input and relevant chain context, verifiers must reach the same result. The contract does not independently know facts such as weather or delivery unless some defined input supplies them.

## Use a vending rule as a small example

Our fictional contract sells one digital access unit for 2 tokens. It checks that a unit remains, that the payment path is valid, and that the requested operation meets its rules. A successful execution updates inventory and the relevant asset records. A transaction failing a required check reverts its intended changes, although an included call can still consume gas. Real token payment flows may need separate approvals.

## Reading and changing state differ

A local read can ask a node to simulate or inspect a contract without recording a new transaction. A state-changing operation needs an accepted transaction or execution path. Displaying a quoted price is not the same as locking it in. Other transactions may change inventory or prices before the user’s call executes. Order and conditions must be part of the user’s interpretation.

## Automatic does not mean correct

A contract enforces the rules it actually has, including mistakes. It can be manipulated through unintended interactions or depend on unsafe outside inputs. Published code and audits can improve evidence but cannot guarantee that every edge case is safe. A contract named insurance or escrow may not provide the protections its everyday name suggests. Inspect the rules and the promises separately.

## Some rules can change

A deployment may be immutable, upgradeable through a proxy, pausable, or controlled by administrator permissions. These are specific powers, not properties shared by every contract. Upgrades can fix problems and introduce new trust. Identify who can change implementation, move funds, freeze actions, or set prices, and whether users have time and a working path to exit before changes apply.

```learn-demo
### A purchase succeeds only if its checks pass

Illustrative token payment rule. Gas and the separate token-approval transaction are omitted.

- Request
- Required payment
- Inventory
- Recorded result

### Quote | Read the current rule

A read reports price and stock. It does not reserve inventory.

Read only

- Buy one
- 2 tokens
- 1 unit
- No change

### Check | Evaluate conditions

The submitted action satisfies the fictional payment and inventory checks.

Execute

- Pay 2
- 2 provided
- 1 available
- Checks pass

### Commit | Record related changes together

The contract decreases stock and records the buyer’s access. These are one successful operation.

Committed

- Buyer authorized
- 2 received
- 0 units
- Buyer has access

### Fail | A second purchase has no stock

A later call fails the inventory check. Its intended purchase changes revert; an included call can still cost gas.

No partial purchase

- Second buyer
- No purchase recorded
- 0 units
- Reverted
```

```learn-quiz
### Does reading a quote reserve its price and stock?

- Always, without a transaction.
- Not by itself. State can change before execution.
- Only if the wallet has a colorful icon.

A read observes or simulates; a recorded reservation needs explicit rules.

### Does a smart contract’s name prove its protection?

- Yes, escrow always guarantees delivery.
- No. Inspect its actual rules and dependencies.
- Yes, insurance always guarantees compensation.

Names are claims, not executable behavior.

### What should be checked for an upgradeable contract?

- Who can upgrade, under what process, and with what exit path.
- Only the contract’s token symbol.
- Whether its website has animations.

Upgrade authority changes the trust model.
```

## Takeaway

A contract reliably applies its actual rules under network assumptions. Understanding those rules matters more than the name.

## Apply it

A contract sale fails after the wallet showed stock. Explain a plausible ordering-related cause and why a fee may still exist.
