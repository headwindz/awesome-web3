---
title: Coins and fungible tokens
objectives:
  - Distinguish native balances and token balances
  - Interpret contract identity and decimals
  - Explain supply authority and allowances
---

A native coin belongs to the network’s accounting rules. A token has its own contract and supply rules.

## Two accounting locations

ETH is native to Ethereum and is used in its protocol fee system. A typical ERC-20 token tracks balances in a contract. One address can therefore have a native balance and balances in many token contracts. A wallet combines these into an interface. Hiding a token from that list does not erase the contract’s balance, and importing it does not mint new units.

## Fungibility describes interchangeable units

Within one fungible asset’s rules, one unit is interchangeable with another unit of the same asset. This does not mean two different contracts with the same ticker are interchangeable. The relevant identity includes the network and contract address. A bridged representation can add another layer of backing and redemption dependencies even if the name resembles the original token.

## Decimals change display, not economic substance

Contracts commonly store integer units while interfaces divide by a decimal scale for display. For a token using 6 decimals, 1,500,000 base units display as 1.5 tokens. The number of decimals does not establish scarcity, quality, or market value. Inconsistent formatting can create a large misunderstanding, so interpretation needs the token’s actual conventions.

## Transfers and allowances are different records

A direct transfer updates token balances under the contract’s rules. An allowance grants a spender a defined ability to transfer on the owner’s behalf. In a simple example, an approval of 100 does not itself move those 100 tokens. Implementations can differ, including fees, pauses, restrictions, and unusual allowance behavior. A standard interface improves interoperability without guaranteeing identical economics.

## Supply rules decide who can create or destroy units

A contract may have fixed supply, authorized minting, burning, or administrator controls. An issuer can sometimes freeze or restrict transfers. Ask who has each power and what constrains it. A token shown in a wallet is only a record until its utility, rights, demand, and redemption promises are independently understood. A familiar logo cannot answer those questions.

```learn-demo
### One address, separate asset records

Fictional ERC-20-style token with 6 decimals and simple allowance accounting.

- Native ETH
- Token T units
- Displayed Token T
- Allowance to S

### Locate | Read independent balances

The account has ETH and token base units in different accounting systems.

Two ledgers

- 0.5 ETH
- 1,500,000
- 1.5 T
- 0 T

### Display | Apply the decimal scale

Dividing the integer by one million changes display, not supply.

Same balance

- 0.5 ETH
- 1,500,000
- 1.5 T
- 0 T

### Approve | Grant a spending limit

Approving one T does not transfer it or change the native coin balance in this fee-omitted view.

Authority only

- 0.5 ETH
- 1,500,000
- 1.5 T
- 1 T

### Spend | The spender uses half a T

A simple transfer reduces the owner’s token balance and remaining allowance. Native gas costs are omitted.

Token state changed

- 0.5 ETH
- 1,000,000
- 1 T
- 0.5 T
```

```learn-quiz
### A 6-decimal token stores 1,500,000 units. What is the display?

- 1.5 tokens.
- 1,500,000 tokens in every interface.
- 0.0000015 tokens.

Divide by 10 to the power of the declared decimal scale.

### Two tokens share a ticker. Are they necessarily the same asset?

- No. Check the network and contract.
- Yes, ticker symbols are globally unique.
- Yes, if their logos match.

Names and logos can be duplicated.

### Does an approval itself transfer the approved amount?

- Always.
- Only when the user hides the token.
- Not in the simple standard allowance model.

Authority and asset movement are distinct state changes.
```

## Takeaway

Locate the actual asset record, interpret its units, and inspect the powers behind its supply and transfer rules.

## Apply it

A wallet lists two assets named USD. Explain how you would distinguish them without relying on logos.
