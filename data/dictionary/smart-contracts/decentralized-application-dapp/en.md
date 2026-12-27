---
term: "Decentralized Application (dApp)"
topic: "smart-contracts"
definition: "A decentralized application (dapp) uses smart contracts for part of its logic, letting different interfaces interact with the same onchain state."
---

A voting website goes offline midway through a poll. If the contract accepts votes directly, another interface can still submit one. The website and the voting rules have different dependencies.

A dApp can combine a website, a wallet, and a [smart contract](../smart-contract/en.md). Its website may still be hosted by one operator, while the contract can be called independently. Decentralization depends on which part of the system you examine.

<VoteView />

## Which parts run where

A dApp can serve its website conventionally while storing some state or executing important rules on a blockchain. The wallet provides authorization and a node connection carries requests. An independent interface may be able to reach the same contract if its interaction rules and deployment are known.

## What users can verify

The relevant questions include who controls the contract, what data remains offchain, and which permissions a wallet grants. A transaction receipt can establish that a call succeeded without proving that a site rendered it accurately. Follow the action across the interface, signer, and contract to understand the system.

## From a web button to a contract

A marketplace's website displays a listing. When a buyer clicks purchase, the interface prepares a transaction for the wallet, and a contract applies the sale rules if the transaction succeeds. The interface, listing index and media can be hosted separately from the contract that settles the sale.

## When the dashboard falls behind

A voting app shows zero votes after a successful transaction. Read the proposal tally directly from the contract at the receipt block, then check which block the app’s indexing service has processed. If the index is behind, resubmitting the vote adds cost without fixing the display delay.

## Further reading

- [Ethereum introduction to dapps](https://ethereum.org/developers/docs/dapps/)
- [Ethereum smart contracts](https://ethereum.org/developers/docs/smart-contracts/)
