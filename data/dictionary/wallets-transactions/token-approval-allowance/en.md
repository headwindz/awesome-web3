---
term: "Token Approval (Allowance)"
topic: "wallets-transactions"
definition: "An ERC-20 approval sets how much of a token a spender may transfer on the owner’s behalf. The allowance is the permission remaining."
aliases: ["Token Approval","Allowance","Spending Cap"]
---

You authorize a shop to spend 100 tokens and it collects 30. Under ordinary ERC-20 allowance accounting, 70 remain available to that shop. The approval itself never moved the full 100.

A user can authorize a DEX router to spend up to a chosen amount of their [ERC-20](../../tokens-nfts/erc-20/en.md) token. That grants permission to the specified spender. The balance changes only when a transfer is executed, and unused allowance can remain available.

<SpendingLimit />

## Why an unused balance can still matter

If your wallet now holds only 10 tokens, the shop cannot immediately collect all 70. A later deposit can make more of that remaining allowance usable. The contract tracks what you own and what the shop may spend separately.

## Which addresses the approval connects

The permission belongs to the combination of owner, token contract, and spender. A site's display name does not define the spender. If you check an approval in an explorer, match the token and spender addresses with the intended transaction. An allowance can remain available even after the site is disconnected.

## How it works

1. **Set allowance**: The owner authorizes the token contract to record a spending limit for a particular spender.
2. **Use allowance**: The spender may call the token contract to transfer tokens from the owner under that limit.
3. **Update or revoke**: The owner can replace the allowance or set it to zero.

## Why disconnecting a site leaves an allowance

A wallet disconnect removes the site’s access to the wallet session. The token contract stores the allowance under the owner and spender addresses. To verify a revocation, read allowance for that pair on the relevant network after the change confirms. Revoking one router leaves permissions for other spenders unchanged.

## Further reading

- [ERC-20 token standard](https://eips.ethereum.org/EIPS/eip-20)
- [OpenZeppelin ERC-20 allowance and approval reference](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20-approve-address-uint256-)
