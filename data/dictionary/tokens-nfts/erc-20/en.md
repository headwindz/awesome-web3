---
term: "ERC-20"
topic: "tokens-nfts"
definition: "A technical standard for fungible tokens on the Ethereum blockchain. ERC-20 defines a common list of rules for Ethereum tokens, enabling seamless interaction with wallets, exchanges, and smart contracts."
---

Applications use common methods to read balances, move units, or authorize a spender. A token’s decimals tell interfaces how to display integer amounts and are optional under the standard.

An ERC-20 contract exposes shared operations such as querying a balance and transferring units. It also gives owners a way to authorize another address to spend through an [allowance](../../wallets-transactions/token-approval-allowance/en.md). Applications can call these methods without knowing the token's business logic.

## The common interface behind a wallet balance

An ERC-20 contract records balances and exposes methods for transfers, allowances, and balance queries. Wallets and applications use this shared interface to build requests across many tokens. Each token contract keeps its own ledger and can choose display metadata such as decimals.

## Where integrations still need care

Contracts may impose fees, have issuer controls, or handle transfer responses differently in practice. A contract's address identifies the asset on its network. A familiar symbol or an ERC-20 interface does not tell an integration what amount a destination ultimately receives.

## Example of a wallet transfer

If a wallet has 12 tokens and sends 4, the token contract updates the sender's and recipient's balances according to its logic. The user can pay the network fee using the chain's native coin. An explorer can therefore display a token transfer even when the transaction sends no native value to the recipient.

## Why wallets can display unfamiliar tokens

A wallet can query an ERC-20 contract for your balance using a shared interface. If a token uses six decimals, one million base units are displayed as one whole token. Common methods make integration easier, while a particular contract can add rules that affect how transfers behave.

## Further reading

- [ERC-20 standard](https://eips.ethereum.org/EIPS/eip-20)
- [OpenZeppelin ERC-20 implementation](https://docs.openzeppelin.com/contracts/5.x/erc20)
