---
term: "Unstoppable Domains"
topic: "wallets-transactions"
definition: "Unstoppable Domains provides names that compatible wallets can resolve to cryptocurrency addresses for payments."
---

A domain works in one wallet but another rejects it. The second app may lack support for that naming system or for the particular currency record it needs to look up.

A wallet must support the domain's resolution system to turn the name into an [address](../address/en.md). The domains a user can resolve, and where their records are managed, depend on the namespace and integration.

<Resolve />

## Resolution depends on application support

A blockchain naming service can associate a human-readable name with one or more records. A supporting wallet interprets the relevant record for the asset or chain selected in the payment flow. The transaction still goes to the resolved network address, so the name serves as a lookup step before signing.

## Names and website navigation

A name used in a wallet can also have content records in applications that understand them. Browser handling depends on the naming system, gateway, or integration involved. When troubleshooting, first identify whether the application supports the particular name and record. Then verify what value it resolves before relying on it.

## Why name resolution depends on the wallet

A user publishes an address record under a blockchain domain. A wallet that supports the relevant naming system can resolve the name to a payment address. Another wallet may lack that integration, so check the resolved address before signing a transfer.

## After a payment record changes

A domain owner replaces a receiving address on Monday. A Sunday transaction still names the earlier address, even if a lookup today returns the new one. Save the resolved address, network and transaction ID with the invoice. Those records let support distinguish a historical payment from a stale lookup by a wallet.

## Further reading

- [Unstoppable Domains developer documentation](https://docs.unstoppabledomains.com/)
- [ENS resolution](https://docs.ens.domains/resolution/)
