---
term: "Chainlink"
topic: "networks-scaling"
definition: "Chainlink provides oracle services that connect contracts to external data and other networks. Lending apps use its price feeds to value collateral."
---

Suppose a Chainlink feed reports 123450000 with eight decimal places. An app divides by 100 million to display 1.2345. Reading the raw integer as a price would change the result dramatically.

A lending contract cannot browse the web to look up an asset price. It can read a Chainlink [oracle](../../smart-contracts/oracle/en.md) feed that publishes price data onchain. The feed has its own sources and update conditions, which matter when an application uses it to make decisions.

<FeedScale />

## From an outside observation to a contract input

An application can read a Chainlink feed contract instead of querying a website during execution. An oracle network gathers observations and publishes a result under the feed's rules. The consuming application chooses the feed and decides how to interpret the reported value and update time.

## What to examine before relying on a feed

A price feed is configured for a particular asset pair, network, and update policy. A protocol that uses the wrong contract or accepts stale data can make a decision that differs from a user's market quote. Check the deployment and the application's handling of the feed, along with the oracle design.

## Using a data feed inside a contract

A lending protocol can read a Chainlink price feed when it evaluates collateral. The feed is an external input to the contract's rules, so its update cadence and what it measures matter. A price feed is one use of the Chainlink ecosystem, which also includes other services.

## Reading a price feed safely

A feed returns 245000000000 with eight decimals. That represents 2,450 in the quoted currency. Before valuing collateral, confirm the base and quote assets and inspect updatedAt. A market that pauses borrowing when data is too old needs a freshness limit appropriate to that feed’s update schedule.

## Further reading

- [Chainlink Data Feeds](https://docs.chain.link/data-feeds)
- [Consuming Chainlink Data Feeds](https://docs.chain.link/docs/consuming-data-feeds)
