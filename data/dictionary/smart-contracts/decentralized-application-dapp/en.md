---
term: "Decentralized Application (dApp)"
topic: "smart-contracts"
definition: "An application that uses a decentralized network for some of its logic, data, or settlement."
---

A trading app can use an onchain contract for swaps and a hosted website to construct transactions. If the website becomes unavailable, another compatible interface may still be able to interact with the same contract.

A dApp can combine a website, a wallet, and a [smart contract](../smart-contract/en.md). Its website may still be hosted by one operator, while the contract can be called independently. Decentralization depends on which part of the system you examine.

## Which parts run where

A dApp can serve its website conventionally while storing some state or executing important rules on a blockchain. The wallet provides authorization and a node connection carries requests. An independent interface may be able to reach the same contract if its interaction rules and deployment are known.

## What users can verify

The relevant questions include who controls the contract, what data remains offchain, and which permissions a wallet grants. A transaction receipt can establish that a call succeeded without proving that a site rendered it accurately. Follow the action across the interface, signer, and contract to understand the system.

## From a web button to a contract

A marketplace's website displays a listing. When a buyer clicks purchase, the interface prepares a transaction for the wallet, and a contract applies the sale rules if the transaction succeeds. The interface, listing index and media can be hosted separately from the contract that settles the sale.

## Further reading

- [Ethereum introduction to dapps](https://ethereum.org/developers/docs/dapps/)
- [Ethereum smart contracts](https://ethereum.org/developers/docs/smart-contracts/)
