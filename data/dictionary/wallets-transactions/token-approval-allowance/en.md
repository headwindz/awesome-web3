---
term: "Token Approval (Allowance)"
topic: "wallets-transactions"
definition: "An ERC-20 permission that lets a specified spender transfer up to a set amount of a token from the owner’s balance."
aliases: ["Token Approval","Allowance","Spending Cap"]
---

An approval sets an allowance for one token contract, owner, and spender. The spender uses that permission later through a delegated transfer. Some apps request effectively unlimited allowances so future actions skip approval. An existing allowance can outlive the first action, and setting it to zero revokes it.

A user can authorize a DEX router to spend up to a chosen amount of their [ERC-20](../../tokens-nfts/erc-20/en.md) token. That grants permission to the specified spender. The balance changes only when a transfer is executed, and unused allowance can remain available.

## Setting a spending limit

Suppose an Ethereum owner approves a router for 100 units of an ERC-20 token. That transaction records how much the router can transfer under the allowance. A later swap can use part of that amount. For a standard finite allowance, the remaining permission reflects what has been spent, subject to the token's implementation.

## Which addresses the approval connects

The permission belongs to the combination of owner, token contract, and spender. A site's display name does not define the spender. If you check an approval in an explorer, match the token and spender addresses with the intended transaction. An allowance can remain available even after the site is disconnected.

## What an approval leaves behind

If a user approves a router to spend up to 100 tokens, the approval can remain after the first trade if the allowance is only partly used. The user can check the allowance for that token and spender and change it through an appropriate transaction.

## How it works

1. **Set allowance**: The owner authorizes the token contract to record a spending limit for a particular spender.
2. **Use allowance**: The spender may call the token contract to transfer tokens from the owner under that limit.
3. **Update or revoke**: The owner can replace the allowance or set it to zero.

## Further reading

- [ERC-20 token standard](https://eips.ethereum.org/EIPS/eip-20)
- [OpenZeppelin ERC-20 allowance and approval reference](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20-approve-address-uint256-)
