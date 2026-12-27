---
term: "Address"
topic: "wallets-transactions"
definition: "An address identifies a destination on a particular network. Wallets use addresses to send assets and call contracts."
---

A friend sends the same address twice, once for Ethereum and once for a rollup. The address identifies where to look within each network. You also need the network name to find the right balance.

An address tells a chain where to credit funds or which contract to call. Identical-looking addresses can appear on networks with separate state, so the network matters as well. Knowing an address is public information and grants no ability to create a [digital signature](../digital-signature/en.md) for it.

<Network />

## Where a payment goes

On Ethereum, a wallet shows a destination address together with a selected network. The address identifies an account on that network. The same string can correspond to separate balances on two chains. For a token transfer, the token's contract keeps the balance record, so the sending network and contract identify which version of the asset is being moved.

## How to verify an address in context

An address can refer to a person-controlled account or to a deployed contract. Friendly names and contact labels can help users identify it, but the final transaction carries protocol data such as a destination and chain ID. Compare the displayed destination with a trusted copy, and check the destination network before relying on an address match.

## Why the address and network travel together

A friend sends an EVM address for a payment on one chain. The same address can be valid on another EVM network with a separate ledger. Confirm the expected chain and token as well as the address so the recipient can see and use the funds.

## Finding the recipient of a token payment

For a direct ERC-20 transfer the transaction’s destination is usually the token contract. The payment recipient is encoded in the call arguments. A reconciliation tool should also inspect the resulting Transfer event from the expected contract. Storing only the outer destination would assign every invoice to the token contract.

## Further reading

- [Ethereum accounts](https://ethereum.org/developers/docs/accounts/)
- [Ethereum transactions](https://ethereum.org/developers/docs/transactions/)
- [ERC-20 transfer parameters](https://eips.ethereum.org/EIPS/eip-20)
