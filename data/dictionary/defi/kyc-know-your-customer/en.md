---
term: "KYC (Know Your Customer)"
topic: "defi"
definition: "Know Your Customer (KYC) is the process a service uses to identify a customer, verify that identity and assess risk."
---

Two customers have the same name. A service might compare dates of birth and identity documents to distinguish them. A wallet signature alone would only demonstrate control of a key.

A custodial service can request identity documents and verify that the person opening an account matches them. The checks concern the service's customer relationship, which is distinct from whether a public [blockchain](../../blockchain-basics/blockchain/en.md) requires identity to receive a transaction.

## How an account gets verified

A service can request information to identify the person behind an account and check it against documents or other records. The process can happen at signup or when access to particular services changes. It is performed by the provider or its verification partner.

## What onchain evidence can establish

A signed challenge shows that someone controls the signing key under the wallet's rules. Connecting that key to a person requires additional evidence. This is why a service can treat the same blockchain address differently depending on which customer account is using it.

## Where privacy questions arise

Verification can involve a provider or a separate document processor. An onchain action may show a wallet address without publishing the identity documents used at onboarding. Check the provider's policy if you need to understand which party handles the records and how the service associates them with an account.

## Why identity checks can appear during onboarding

A custodial service may ask someone for identification before enabling withdrawals or raising limits. It associates the service account with a verified customer. The public blockchain address by itself may show transaction activity without containing the personal documents the service collected.

## When a name fails to match

An identity document may list the family name first while a payment account puts it last. Automated matching can flag the difference for review. Check the field labels and use the provider’s authenticated review page to explain the discrepancy. A public transaction screenshot adds little evidence about legal names.

## Further reading

- [Coinbase account reviews](https://help.coinbase.com/en/coinbase/managing-my-account/other/account-review)
- [FATF Recommendations](https://www.fatf-gafi.org/en/publications/Fatfrecommendations/Fatf-recommendations.html)
