---
term: "Oracle"
topic: "smart-contracts"
definition: "A system that supplies data or attestations to a smart contract from sources outside that contract’s blockchain."
---

A lending contract cannot fetch an exchange price directly during deterministic execution. An oracle can make a reported price available onchain, where the lending contract can check the timestamp before using it.

A lending contract can use an oracle's price to check whether a position is still adequately backed by [collateral](../../defi/collateral/en.md). If the price is stale or unreliable, even correct contract code can apply the rules to bad inputs.

## Bringing an outside observation onchain

A contract cannot fetch a live price from a website during deterministic execution. An oracle system can publish observations to a contract, where other programs can read them as part of shared state. The published value may aggregate data or arrive in a signed report.

## Evaluating the source of a decision

For a collateral protocol, a stale or misconfigured feed can change whether a position appears eligible for liquidation. Check the asset pair, update conditions, and contract address used by the application. An oracle's trust assumptions include who supplies data and what happens when updates stop arriving.

## How a lending contract learns an outside price

A lending contract needs an ETH price to assess collateral. It reads an oracle feed that follows a specified update and reporting process. If that feed is stale or unavailable, the price the contract sees can lag a trading venue. The protocol's rules determine how it handles that situation.

## Further reading

- [Ethereum oracles](https://ethereum.org/developers/docs/oracles/)
- [Consuming Chainlink Data Feeds](https://docs.chain.link/docs/consuming-data-feeds)
