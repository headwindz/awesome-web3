---
term: "IDO (Initial DEX Offering)"
topic: "tokens-nfts"
definition: "An initial DEX offering (IDO) launches a token through a decentralized trading platform. The sale rules determine allocation and when trading begins."
---

A launch sells 100 tokens at one unit each, then opens a trading pool. The first public swap uses the pool’s reserves, so its price can differ from the sale price.

An IDO uses a [DEX](../../defi/dex-decentralized-exchange/en.md) or related launch platform to distribute a token. Participation rules, sale pricing, and later trading liquidity may each be controlled by a separate contract or stage of the launch.

## From allocation to open trading

A launch can use a DEX or launch platform to sell an initial allocation, then allow buyers and sellers to trade through a liquidity pool. An offering's fixed or formula-based sale price can differ sharply from the first market price when available reserves are small.

## Which rules belong to the launch

Eligibility, vesting, and refunds depend on the offering contract and its terms. The later pool has its own reserves and trading rules. Review the two stages separately when deciding whether a price refers to an allocation or an executable market quote.

## What a participant can verify

If a sale advertises an allocation, compare that promise with the contract's eligibility checks and the transaction needed to claim. After tokens reach the wallet, inspect the pool before assuming they can be sold in the quoted quantity. The allocation and the market's capacity are separate facts.

## From a launch allocation to a market price

A launchpad can allocate a limited amount of a new token at a stated price. Once a trading pool opens, buyers and sellers move its price according to available liquidity. Receiving an allocation and being able to sell it at a particular price are separate outcomes.

## How an auction sets more than one price

In Uniswap’s continuous clearing auction, an eligible bid can participate across multiple blocks. Each block sells a portion of the supply at its clearing price. A bidder with a limit of two can receive an allocation at 1.8 and miss a later block clearing at 2.1. The limit bounds participation.

## Further reading

- [Uniswap Liquidity Launchpad overview](https://developers.uniswap.org/docs/liquidity/liquidity-launchpad/overview)
- [Uniswap auction design paper](https://developers.uniswap.org/whitepaper_cca.pdf)
