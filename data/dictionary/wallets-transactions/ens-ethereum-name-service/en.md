---
term: "ENS (Ethereum Name Service)"
topic: "wallets-transactions"
definition: "The Ethereum Name Service (ENS) connects readable names to records such as wallet addresses so applications can look up a payment destination."
---

A friend changes the address linked to their ENS name. Your old receipt still shows the original destination. Looking up the name today tells you where a new payment would go.

A wallet resolving an ENS name looks up its configured record, such as the receiving [address](../address/en.md). Control of the name and the destination it points to are separate, so changing the address record can redirect future payments made using that name.

<Resolve />

## From a name to a destination

An application that supports ENS looks up the relevant resolver and asks for the requested record. A name can store records for addresses or other information, and its owner can change them. If you pay an ENS name, inspect the resolved destination in the wallet because the address is what the transaction ultimately uses.

## Forward and reverse resolution

A forward lookup answers what a name currently points to. A reverse record gives software a proposed name for an address. Wallets can verify that the name also resolves forward to that same address before presenting it as the account's label. Registration and expiration can change who has the ability to update a name.

## From a name to a payment destination

A wallet resolves a supported .eth name and reads its current address record before building the transaction. The name owner can update that record. Reviewing the resolved address and network helps confirm where the actual payment will go.

## Confirming a displayed name

A wallet starts with an address and reads its reverse record, which suggests a name. It then resolves that name forward and compares the returned address with the original. If they differ, display the address until the records agree. This matters when labeling counterparties in a payment history.

## Further reading

- [ENS resolution](https://docs.ens.domains/resolution/)
- [Ethereum accounts](https://ethereum.org/developers/docs/accounts/)
