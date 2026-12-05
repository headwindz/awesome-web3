---
term: "Address"
topic: "wallets-transactions"
definition: "An identifier for an account, contract, or payment destination on a blockchain."
---

Ethereum addresses typically use 0x followed by 40 hexadecimal characters. The same address format can appear across several networks, so a token transfer still needs the correct network as well as the correct recipient.

An address tells a chain where to credit funds or which contract to call. Identical-looking addresses can appear on networks with separate state, so the network matters as well. Knowing an address is public information and grants no ability to create a [digital signature](../digital-signature/en.md) for it.

## Where a payment goes

On Ethereum, a wallet shows a destination address together with a selected network. The address identifies an account on that network. The same string can correspond to separate balances on two chains. For a token transfer, the token's contract keeps the balance record, so the sending network and contract identify which version of the asset is being moved.

## How to verify an address in context

An address can refer to a person-controlled account or to a deployed contract. Friendly names and contact labels can help users identify it, but the final transaction carries protocol data such as a destination and chain ID. Compare the displayed destination with a trusted copy, and check the destination network before relying on an address match.

## Why the address and network travel together

A friend sends an EVM address for a payment on one chain. The same address can be valid on another EVM network with a separate ledger. Confirm the expected chain and token as well as the address so the recipient can see and use the funds.

## Further reading

- [Ethereum accounts](https://ethereum.org/developers/docs/accounts/)
- [Ethereum transactions](https://ethereum.org/developers/docs/transactions/)
