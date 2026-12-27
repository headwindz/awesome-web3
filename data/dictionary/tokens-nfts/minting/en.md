---
term: "Minting"
topic: "tokens-nfts"
definition: "Minting creates new units of a token or registers a new NFT and assigns it to an account."
---

A collection reserves numbers 1 through 100. When the first buyer claims number 17, the contract creates the ownership record. A later sale of 17 changes that record without creating another item.

Minting an NFT assigns ownership to a token ID under the contract's rules. In a [fungible token](../fungible-token/en.md) contract, minting instead increases a balance and typically increases total supply. A later transfer changes ownership of units that already exist.

<SupplyChange />

## Issuing a new token balance or item

A fungible token can increase an account's balance and total supply through an authorized mint function. An NFT mint can assign a new ID to an owner and establish its metadata reference. Each contract decides who can mint and what checks happen before issuance.

## What issuance says about an asset

A mint event can record a token entering circulation under a contract's rules. It does not independently verify that an issuer owns a referenced artwork or deposited an underlying asset. Check the authority, supply limits, and external evidence relevant to the particular token.

## What a successful mint creates

A ticketing contract may record a new token ID and assign it to the buyer when a mint transaction succeeds. Some mint methods take payment or check an allowlist before creating the token. The explorer can show the transaction and the resulting ownership change.

## Separating minting from delivery

A game creates 10,000 items in a treasury account and later transfers 100 to players. Those transfers change ownership without increasing supply. A dashboard measuring new issuance should count the original creation once. For ERC-721, a Transfer event from the zero address conventionally identifies minting.

## Further reading

- [OpenZeppelin ERC-721 minting](https://docs.openzeppelin.com/contracts/5.x/erc721)
- [Solana token mint accounts](https://solana.com/docs/tokens)
