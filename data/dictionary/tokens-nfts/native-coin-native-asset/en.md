---
term: "Native Coin (Native Asset)"
topic: "tokens-nfts"
definition: "A native asset is a currency a blockchain tracks under its own protocol rules. Networks commonly use it to charge transaction fees."
aliases: ["Native Asset","Native Currency"]
---

A wallet can show both ETH and WETH as separate rows. To read the first balance it asks Ethereum about the account. To read the second it asks a token contract.

A chain's native coin can exist from genesis or be issued under protocol rules. An [ERC-20](../erc-20/en.md) token is tracked by a contract, even if it represents the native coin of another network.

<Coin />

## Where a native balance lives

A native asset belongs to the chain's own accounting rules. ETH on Ethereum is tracked at account level, while ERC-20 balances are tracked by token contracts. Bitcoin tracks its native asset through transaction outputs. The ledger model determines which queries reveal the balance.

## Fees and cross-chain representations

A chain can require its native asset for fees even when the action moves an application token. An exchange can offer withdrawals for similar-looking assets on different networks. Check whether the receiving chain treats the result as native value or as a token representing value from elsewhere.

## Reading native ETH and wrapped ETH

Ethereum transactions can carry native ETH directly. A DEX may receive a standard token representation such as WETH to use the same interfaces as other ERC-20 assets. Their balances are tracked differently even when one is redeemable for the other in the wrapper.

## Why the fee balance matters

A wallet holds 500 tokens on Ethereum and no ETH. In a conventional transaction paid by that account, moving the tokens still requires ETH to execute the token contract. A sponsored wallet may arrange for another party to pay. Check the fee payer and network before diagnosing a token balance error.

## Further reading

- [Ethereum accounts](https://ethereum.org/developers/docs/accounts/)
- [ERC-20 token standard](https://eips.ethereum.org/EIPS/eip-20)
- [Ethereum gas payments](https://ethereum.org/developers/docs/gas/)
