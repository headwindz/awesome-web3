---
term: "DEX (Decentralized Exchange)"
topic: "defi"
definition: "A decentralized exchange (DEX) lets traders settle swaps through smart contracts directly from their wallets."
---

A swap page offers a direct route and a route through a third token. The second can deliver more if both of its pools have enough liquidity to offset the extra fee.

A wallet typically signs a transaction to trade through a DEX. Some exchanges match orders, while an [AMM](../amm-automated-market-maker/en.md) quotes a swap from pool reserves. Either way, the interface and the contracts that settle the trade are separate parts of the system.

<SwapLimit />

## How different venues match trades

An automated pool computes the exchange terms from a pricing rule. Other DEX designs accept signed orders or use an auction to match buyers and sellers. The settlement contract checks the authorization and the conditions of the fill. The interface may route through several venues in one request.

## How to read a quote

Check the token contracts, estimated output, fees, and minimum output embedded in the transaction. An app can display an attractive quote while the final execution depends on other trades and available liquidity. The receipt records the outcome after inclusion.

## A swap can include several permissions

Suppose an interface quotes an ERC-20 swap through a router. The owner may first need to grant the router an allowance or sign a supported permit. The router then calls the pools as needed. In the wallet, the spending authorization and trade execution deserve separate inspection.

## Following a trade from quote to settlement

A wallet asks a DEX interface for a quote to trade token A for token B. After the user approves the required actions, a contract executes the trade against a pool or other available liquidity and sends the output as specified. The route and fee can differ between protocols and venues.

## Who submits the transaction?

With a direct swap the trader sends a transaction to a router. In an order system such as UniswapX, the trader signs terms and a filler can submit a settlement transaction. A support team investigating an unfilled order starts with the order ID, expiry and permitted amounts. A transaction hash may never exist for an expired order.

## Further reading

- [Uniswap swaps](https://developers.uniswap.org/docs/get-started/concepts/traders/swaps)
- [UniswapX whitepaper](https://uniswap.org/whitepaper-uniswapx.pdf)
