---
term: "Airdrop"
topic: "tokens-nfts"
definition: "An airdrop distributes tokens to selected addresses. Recipients may get them automatically or need to submit a claim."
---

A project rewards everyone who held a pass on Friday. Buying the pass on Saturday changes the current owner but leaves Friday’s eligibility list unchanged.

An airdrop can use a snapshot of earlier activity to decide which addresses qualify. The recipient may get the tokens directly or have to claim them through a [smart contract](../../smart-contracts/smart-contract/en.md). Eligibility and delivery are distinct steps, even when an announcement calls both an airdrop.

<Snapshot />

## How eligibility becomes a balance

A project may compute eligibility from a snapshot and publish a list or commitment. An eligible address can receive tokens directly or make a claim under the distribution contract's rules. Eligibility, claim deadlines, and token value are separate properties.

## What a claim asks the wallet to do

A claim may require a transaction and a network fee. Read the destination contract and the requested action before authorizing it. A token or message already visible in the wallet can contain misleading links, so locate the project and claim information through a trusted source.

## Eligibility and claiming are separate steps

A project might take a snapshot of users who used a protocol before a cutoff. An eligible wallet can then claim tokens during a later window, or receive them automatically in a different distribution design. Check the official eligibility rules and what a claim transaction authorizes.

## Reconciling a claim against a snapshot

A campaign allocates two tokens per qualifying point at block 500. An address with 70 points then and 90 today can claim 140 tokens. The claim contract may also mark the allocation as used. Check the historical point total and claim status separately when a second attempt returns nothing.

## Further reading

- [Optimism Airdrop #4 eligibility](https://optimism.io/blog/drop-4-create-together-benefit-together)
- [Uniswap UNI launch](https://blog.uniswap.org/uni)
