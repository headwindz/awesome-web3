---
term: "Market Cap"
topic: "tokens-nfts"
definition: "Market capitalization multiplies a token’s current price by its circulating supply. It estimates the market value of those units at that price."
---

A token has a million circulating units. A small trade moves its quoted price from $2 to $3. Market cap rises by $1 million even though the buyer spent far less.

<MarketCap />

If an asset trades at two dollars and 50 million units circulate, its illustrative market capitalization is 100 million dollars. That calculation multiplies the latest unit price and circulating supply, and selling the whole supply would encounter the market's available [liquidity](../../defi/liquidity/en.md).

## Interpreting the multiplication

If a token trades at two dollars and ten million units are counted as circulating, the headline capitalization is 20 million dollars. That number uses a reference price for every counted unit. Selling a large amount can move the price, especially when market depth is limited.

## What supply a figure uses

Data providers can differ in how they treat vesting wallets, bridges, or locked balances. A fully diluted valuation uses a broader supply assumption, often including future units. Check the chosen price source and supply definition before comparing assets or changes over time.

## Why market cap can exceed traded cash

If 1 million tokens circulate and the quoted price is $2, market cap is $2 million by that measure. A thin market may only have traded a few hundred dollars at $2. Selling the entire supply would move through available liquidity and could produce a very different amount.

## Separating price changes from unlocks

Ten million tokens at $2 imply a circulating market cap of $20 million. After an unlock, twelve million at $1.80 imply $21.6 million. The token price fell 10% while the reported market cap rose 8%. Confirm that the newly unlocked units actually entered the data provider’s circulating count.

## Further reading

- [CoinMarketCap market capitalization methodology](https://coinmarketcap.com/faq/)
- [DefiLlama data definitions](https://docs.llama.fi/analysts/data-definitions)
- [ERC-20 total supply](https://eips.ethereum.org/EIPS/eip-20#totalsupply)
