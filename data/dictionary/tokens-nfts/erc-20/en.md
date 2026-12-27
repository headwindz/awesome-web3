---
term: "ERC-20"
topic: "tokens-nfts"
definition: "ERC-20 gives fungible tokens a common interface so wallets and applications can read balances, transfer units and manage spending permissions."
---

A wallet encounters a token it has never seen. It calls balanceOf with your address and gets 2,500,000. If decimals returns 6, the wallet displays 2.5 tokens. The contract still works in whole base units.

ERC-20 defines what these calls mean. A wallet can use the same interface across contracts, but the standard makes name, symbol and decimals optional. Two contracts can even advertise the same symbol. The network and contract address tell the wallet which ledger to query.

<SpendingLimit />

## Paying directly or letting an app collect

To send 0.5 tokens to a friend, you call transfer with their address and 500,000 base units. For a standard transfer without fees, your remaining balance is 2,000,000 base units, displayed as 2 tokens.

A checkout contract needs a different permission to collect payment. You can call approve to give it an [allowance](../../wallets-transactions/token-approval-allowance/en.md). The checkout then calls transferFrom to move the authorized amount. Approving alone leaves the merchant unpaid.

## What a payment app checks

The ERC-20 standard allows a transfer call to return false. An integration that ignores the return value can mark an invoice paid even though no tokens moved. A merchant can reconcile the payment against the expected token contract, recipient and amount received.

## What if a token returns no value?

Older tokens sometimes complete a transfer without returning a Boolean. OpenZeppelin’s SafeERC20 wrapper accepts an empty result from a successful token call and rejects an explicit false. That compatibility check still leaves a separate accounting question. A token that deducts a transfer fee can deliver less than the requested amount.

## Further reading

- [ERC-20 standard](https://eips.ethereum.org/EIPS/eip-20)
- [OpenZeppelin ERC-20 implementation](https://docs.openzeppelin.com/contracts/5.x/erc20)
- [OpenZeppelin SafeERC20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20)
