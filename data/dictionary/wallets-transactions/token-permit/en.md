---
term: "Token Permit"
topic: "wallets-transactions"
definition: "An ERC-2612 permit lets an owner sign a token allowance offchain. The allowance changes when someone submits the valid signature to the token contract."
aliases: ["Permit","ERC-2612","EIP-2612"]
---

Suppose a checkout needs permission to collect 30 tokens. With a conventional approval you submit a transaction before the checkout can take payment. A token supporting ERC-2612 lets you sign the permission in your wallet and give it to a relayer instead.

<SpendingLimit />

## Who submits the permission?

Anyone holding the signed permit can submit it, but the signature fixes the owner, spender, amount, nonce and deadline. A relayer can pay for submission without becoming the spender. The token contract checks the authorization and current nonce, sets the [allowance](../token-approval-allowance/en.md) and advances the nonce.

A router can submit the permit and collect payment in one transaction. A permit submitted on its own only updates the permission.

## What expires at noon?

Suppose the permit deadline is noon. If it goes unused until 12:01, the token contract rejects it. If the contract accepted it at 11:59, the resulting allowance can remain usable after noon. Check the current allowance to find out what the spender can still take.

## How it works

1. **Sign offchain**: The owner signs structured data for the spender and amount with a nonce and deadline.
2. **Submit onchain**: A submitter sends the signature to the token contract before the deadline.
3. **Verify and record**: The contract verifies the signature and nonce, updates the allowance, and advances the nonce.

## When two signed permits compete

An owner signs two ERC-2612 permits for different spenders on the same token, both with nonce 7. When one succeeds, the owner’s permit nonce becomes 8. The other signature can no longer be used even before its deadline. Check the token’s nonces mapping before diagnosing an expiry problem.

## Further reading

- [ERC-2612 signed approval specification](https://eips.ethereum.org/EIPS/eip-2612)
- [OpenZeppelin ERC20Permit reference](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20Permit)
