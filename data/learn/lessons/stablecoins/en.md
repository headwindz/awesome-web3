---
title: Stablecoins and backing
objectives:
  - Compare reserve-backed and crypto-collateralized models
  - Separate market price from redemption value
  - 'Identify issuer, collateral, and liquidity dependencies'
---

A price target needs a mechanism. Follow issuance, backing, redemption, and the ways they can come apart.

## Stable is a target, not a property of a ticker

A stablecoin aims to track a reference such as a currency. Its token balance is still a record governed by a particular contract and issuer or protocol. Maintaining the target requires assets, incentives, redemption arrangements, or other mechanisms. A dollar-like name does not prove that each token can always be exchanged for one dollar by every holder.

## Reserve-backed issuance creates a claim structure

A simplified issuer receives 100 dollars, holds permitted reserve assets, and issues 100 tokens. Eligible customers may redeem tokens under the issuer’s terms, with tokens removed from circulation. Actual reserves can involve banks, custodians, liquid instruments, and legal entities. The holder needs to understand who can redeem, what obligations exist, and what happens if access to the reserve is disrupted.

## Crypto collateral replaces some dependencies with others

A protocol can issue a stable asset against onchain collateral worth more than the debt. Falling collateral prices can trigger liquidation, while oracle quality and market liquidity affect execution. The overcollateralization buffer absorbs some movement, but cannot guarantee every stressed outcome. Systems that depend heavily on confidence in a related token can create feedback loops when confidence falls.

## Trading price and redemption are connected but distinct

If a token trades below its target, eligible arbitrageurs may buy it cheaply and redeem it, supporting price convergence. That mechanism depends on redemption access, cost, speed, and confidence that reserves can be obtained. A temporary market discount can reflect liquidity stress; a lasting discount may reflect deeper doubts. A price chart alone does not reveal which dependency failed.

## Map the full promise

Inspect reserve composition and reporting, legal redemption terms, freeze or blacklist powers, supported networks, and bridge exposure. A wrapped version can add a separate custodian or bridge on top of the issuer. Holding a stablecoin does not automatically provide deposit insurance or eliminate currency and operational risk. Name the exact token and redemption route rather than evaluating the category as one product.

```learn-demo
### Issuance and redemption should reconcile

Fictional fully reserve-backed issuer with zero fees. Actual rights and reserve rules vary.

- Reserve assets
- Circulating tokens
- Redemption request
- Market / claim

### Issue | Receive backing before issuance

The example issuer receives 100 reserve units and issues 100 tokens.

Backed issuance

- 100 dollars
- 100 tokens
- None
- Target $1

### Trade | The secondary price moves

A market discount does not itself change the issuer’s reserve or circulating supply.

Price ≠ reserve

- 100 dollars
- 100 tokens
- None
- Trades at $0.98

### Redeem | An eligible holder redeems 20

Twenty tokens are removed while 20 reserve units are paid out. This depends on access to the redemption process.

Reconciled

- 80 dollars
- 80 tokens
- 20 paid
- 80 claims remain

### Disrupt | Access can fail while tokens remain

An inaccessible banking path can prevent timely payment even if reports show assets. The nature of the problem needs evidence.

Inspect the dependency

- 80 reported
- 80 tokens
- Delayed
- Liquidity / access risk
```

```learn-quiz
### Does a $1 ticker guarantee redemption for every holder?

- Yes, ticker symbols are binding protocol guarantees.
- Only when a wallet shows a dollar icon.
- No. Check the mechanism and eligibility terms.

A target, market price, and redemption right differ.

### What may a bridged stablecoin add?

- Bridge and representation risks beyond the original issuer.
- Automatic deposit insurance.
- A guarantee of identical redemption access.

The representation has its own dependency path.

### Why might arbitrage fail to restore a peg promptly?

- Arbitrage never needs capital.
- Redemption can be restricted, costly, delayed, or uncertain.
- Market price is fixed by the token name.

The link between trading and reserves depends on an accessible conversion mechanism.
```

## Takeaway

Ask what supports the target and who can perform the conversion. Stability depends on an operational chain of promises.

## Apply it

Two tokens both trade at $1. Compare their backing, redemption access, administrator powers, and network representations.
