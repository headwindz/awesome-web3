---
term: "KYC (Know Your Customer)"
topic: "defi"
definition: "A regulatory process requiring financial services to verify customer identities before providing services. In crypto, KYC typically involves submitting government ID, proof of address, and sometimes selfie verification. While KYC enhances security and regulatory compliance, it contradicts crypto's privacy ethos and is criticized by decentralization advocates."
---

A provider may need to verify who is opening an account and request additional information during a review. Accepted documents and the circumstances that trigger verification vary.

A custodial service can request identity documents and verify that the person opening an account matches them. The checks concern the service's customer relationship, which is distinct from whether a public [blockchain](../../blockchain-basics/blockchain/en.md) requires identity to receive a transaction.

## How an account gets verified

A service can request information to identify the person behind an account and check it against documents or other records. The process can happen at signup or when access to particular services changes. It is performed by the provider or its verification partner.

## What onchain evidence can establish

A signed challenge shows that someone controls the signing key under the wallet's rules. Connecting that key to a person requires additional evidence. This is why a service can treat the same blockchain address differently depending on which customer account is using it.

## Where privacy questions arise

Verification can involve a provider or a separate document processor. An onchain action may show a wallet address without publishing the identity documents used at onboarding. Check the provider's policy if you need to understand which party handles the records and how the service associates them with an account.

## Why identity checks can appear during onboarding

A custodial service may ask someone for identification before enabling withdrawals or raising limits. It associates the service account with a verified customer. The public blockchain address by itself may show transaction activity without containing the personal documents the service collected.

## Further reading

- [Coinbase account reviews](https://help.coinbase.com/en/coinbase/managing-my-account/other/account-review)
- [FATF Recommendations](https://www.fatf-gafi.org/en/publications/Fatfrecommendations/Fatf-recommendations.html)
