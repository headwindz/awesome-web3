---
term: "BNB Chain"
topic: "networks-scaling"
definition: "An ecosystem of blockchain networks that includes the EVM-compatible BNB Smart Chain."
---

The BNB Chain name covers multiple networks. BNB Smart Chain is the EVM-compatible network that uses Proof of Staked Authority, so confirm which specific network a wallet or contract address refers to.

An EVM application can reuse much of its code on BNB Smart Chain, but its balances and deployed contracts are separate from Ethereum's. The wallet chooses the network using its [chain ID](../chain-id/en.md), and users normally pay execution fees in BNB.

## Reading a BNB Smart Chain transaction

BNB Smart Chain uses Ethereum-style addresses and smart contract interfaces. A compatible wallet can add the network, select it, and sign transactions for it. Its contracts and balances belong to BNB Smart Chain, so an Ethereum explorer or Ethereum token address cannot establish the result there.

## Using ecosystem names precisely

BNB Chain can refer to an ecosystem instead of one execution environment. Documentation and wallet selectors name specific networks. Identify the network that holds the asset and the network that will receive it before using a bridge, exchange withdrawal, or app.

## Finding an asset on the intended chain

A token may be listed under the same symbol on Ethereum and BNB Smart Chain. A wallet shows the contract balance for the currently selected chain. To receive a transfer, the chosen withdrawal network must match the network the recipient expects to use.

## Further reading

- [BNB Smart Chain overview](https://www.bnbchain.org/en/bnb-smart-chain)
- [BNB Smart Chain validator overview](https://docs.bnbchain.org/bnb-smart-chain/validator/overview/)
