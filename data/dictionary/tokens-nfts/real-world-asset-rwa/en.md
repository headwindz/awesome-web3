---
term: "Real-World Asset (RWA)"
topic: "tokens-nfts"
definition: "A real-world asset token represents a claim or interest tied to something outside the blockchain, such as a bond or property."
aliases: ["RWA","Tokenized Real-World Asset"]
---

A token tracks a warehouse receipt for coffee. To understand what a transfer delivers, trace the link from the token to the receipt and from the receipt to whoever can release the bags.

A token can refer to a treasury bill or another offchain asset, but custody and legal documents determine the holder's actual claim. The [smart contract](../../smart-contracts/smart-contract/en.md) can track who owns the token, while those arrangements determine who can redeem it.

<Coffee />

## How an external claim is represented

A token can point to an interest in securities, invoices, or another offchain asset. Custodians or legal entities can hold the underlying property. They define which token holders are recognized and how income, transfers, or redemption are processed.

## What comes from the chain and what comes from a contract

The blockchain can record token ownership and transfers. Enforcing a claim on property depends on documents, parties, and applicable law. Inspect the issuer's terms and the custody structure before assuming the token gives direct ownership of the underlying asset.

## Following a token back to an offchain claim

A token can represent an interest in a fund holding Treasury bills. The chain tracks token movements, while the fund's legal documents and custodian govern what holders can claim and how redemptions work. Similar assets onchain may offer different rights depending on their structure.

## Matching a token to a warehouse record

Suppose each token represents one kilogram of stored metal. The issuer reports 10,000 kilograms, but 500 are already committed to another claim. Comparing 10,000 tokens with the gross inventory misses that overlap. A reconciliation needs dated inventory records, outstanding claims and the terms governing physical delivery.

## Further reading

- [Ethereum.org guide to real-world assets](https://ethereum.org/real-world-assets/)
- [ERC-7943 real-world asset token interface](https://eips.ethereum.org/EIPS/eip-7943)
