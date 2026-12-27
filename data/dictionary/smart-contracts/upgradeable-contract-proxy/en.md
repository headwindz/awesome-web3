---
term: "Upgradeable Contract (Proxy)"
topic: "smart-contracts"
definition: "An upgradeable proxy keeps a contract’s address and storage stable while an authorized upgrade changes which code runs."
aliases: ["Proxy Contract","Upgradeable Contract"]
---

A vault keeps the same address after a bug fix. Its proxy can retain deposit records while forwarding calls to new code. That makes the authority to select that code especially important.

A proxy can keep its address and storage while using an implementation that can change. Governance, a [timelock](../../governance/timelock/en.md), or an admin may control upgrades, and new code must interpret existing storage correctly.

<ProxyLab />

## An address can point to changing logic

A proxy forwards calls to an implementation under a defined pattern. Many designs use delegate calls so the implementation operates on the proxy's state. Updating the implementation can preserve the address users already know and change the code that interprets its stored data.

## Who controls an upgrade

The administrator can be a signer, multisig, or governance mechanism with a delay. The implementation must also preserve the expected storage layout during an upgrade. To evaluate a proxy, inspect its current implementation and the authority that can switch it.

## How a familiar address can gain new behavior

A proxy can keep the address users call and retain its stored balances while forwarding execution to an implementation contract. An authorized upgrade points it to a new implementation. The permissions and storage layout matter because a change can alter how the same address interprets existing balances.

## Why field order matters during upgrades

Suppose version one stores a full-width balance in slot zero. Version two puts a full-width counter there and moves the balance to slot one. Existing bytes stay in place, so the new code reads the old balance as a counter. Compare storage layouts and rehearse the upgrade against representative existing accounts.

## Further reading

- [ERC-1967 proxy storage slots](https://eips.ethereum.org/EIPS/eip-1967)
- [OpenZeppelin proxy contract documentation](https://docs.openzeppelin.com/contracts/5.x/api/proxy)
