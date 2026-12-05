---
term: "Upgradeable Contract (Proxy)"
topic: "smart-contracts"
definition: "A contract design in which a proxy can direct calls to different implementations over time."
aliases: ["Proxy Contract","Upgradeable Contract"]
---

A typical proxy keeps its address and state while delegating execution to an implementation contract. An authorized upgrade can point the proxy at replacement code. Upgrade authority matters because it controls future behavior. Compatible storage layouts help upgrades preserve existing state.

A proxy can keep its address and storage while using an implementation that can change. Governance, a [timelock](../../governance/timelock/en.md), or an admin may control upgrades, and new code must interpret existing storage correctly.

## An address can point to changing logic

A proxy forwards calls to an implementation under a defined pattern. Many designs use delegate calls so the implementation operates on the proxy's state. Updating the implementation can preserve the address users already know and change the code that interprets its stored data.

## Who controls an upgrade

The administrator can be a signer, multisig, or governance mechanism with a delay. The implementation must also preserve the expected storage layout during an upgrade. To evaluate a proxy, inspect its current implementation and the authority that can switch it.

## How a familiar address can gain new behavior

A proxy can keep the address users call and retain its stored balances while forwarding execution to an implementation contract. An authorized upgrade points it to a new implementation. The permissions and storage layout matter because a change can alter how the same address interprets existing balances.

## Further reading

- [ERC-1967 proxy storage slots](https://eips.ethereum.org/EIPS/eip-1967)
- [OpenZeppelin proxy contract documentation](https://docs.openzeppelin.com/contracts/5.x/api/proxy)
