---
term: "Token Permit"
topic: "wallets-transactions"
definition: "An ERC-2612 signed authorization that sets an ERC-20 allowance when someone submits it onchain."
aliases: ["Permit","ERC-2612","EIP-2612"]
---

The token must support the permit extension. The signer authorizes a spender, amount, deadline, and nonce. The nonce prevents reuse after acceptance, while the signing domain binds the authorization to its intended context. A relayer or application can submit the permit and pay the gas. A separate transfer consumes the permission.

A permit-capable token accepts an offchain signature authorizing a spender and amount. A relayer can submit that signature, possibly together with a swap. The token's [allowance](../token-approval-allowance/en.md) changes when the permit is executed onchain.

## Signing now and submitting later

An ERC-2612 permit includes the owner, spender, allowance value, nonce, and deadline in signed data. A relayer or application can deliver it onchain. The token checks the signature and conditions before setting the allowance. This lets an app combine authorization with another transaction when the token supports the mechanism.

## What to read in the prompt

The value is permission for the named spender, so an unlimited approval deserves the same review whether it is granted by message or by transaction. The nonce helps prevent reuse of a previously consumed authorization, and the deadline limits when the permit can be accepted. Other permit schemes can use different formats or contracts.

## How approval can travel with another call

A token holder signs a permit specifying the spender, amount and deadline. A transaction submits that signature to the token contract, which checks it and updates the allowance if valid. A router can sometimes submit the permit and carry out the intended trade in the same transaction.

## How it works

1. **Sign offchain**: The owner signs structured data for the spender and amount with a nonce and deadline.
2. **Submit onchain**: A submitter sends the signature to the token contract before the deadline.
3. **Verify and record**: The contract verifies the signature and nonce, updates the allowance, and advances the nonce.

## Further reading

- [ERC-2612 signed approval specification](https://eips.ethereum.org/EIPS/eip-2612)
- [OpenZeppelin ERC20Permit reference](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20Permit)
