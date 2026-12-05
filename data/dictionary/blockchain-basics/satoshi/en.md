---
term: "Satoshi"
topic: "blockchain-basics"
definition: "The smallest unit of Bitcoin, equal to 0.00000001 BTC. Named after Bitcoin's creator Satoshi Nakamoto, this denomination allows for precise transactions even at high BTC prices."
---

One bitcoin is exactly 100,000,000 satoshis. A wallet may show 0.00010000 BTC while a fee estimate uses satoshis per virtual byte, which is a rate applied to the transaction’s size.

A satoshi is the base unit accounted for by the [Bitcoin](../bitcoin-btc/en.md) protocol. For example, 0.001 BTC is 100,000 sats. Wallets can display either unit while recording the same amount.

## Moving between display units

A wallet displaying 0.00025 BTC is displaying 25,000 sats. Both displays refer to the same amount, so convert before comparing totals from two interfaces. Bitcoin base-layer outputs account for whole sats. A Lightning application can use finer internal units for accounting, with separate rules when amounts settle on the Bitcoin chain.

## Separating an amount from a fee rate

If a hypothetical transaction is 150 virtual bytes and its rate is 5 sats per virtual byte, the resulting fee is 750 sats. The payment amount is a separate number carried in the outputs. Transaction composition affects its size, so two payments of the same amount can pay different fees at the same rate.

## Reading an amount in sats

One bitcoin equals 100 million satoshis. A wallet showing 25,000 sats is showing 0.00025 BTC. A fee quoted at 5 sats per virtual byte would cost 1,000 sats for a transaction of 200 virtual bytes.

## Further reading

- [Bitcoin developer glossary](https://developer.bitcoin.org/glossary.html)
- [Bitcoin transaction guide](https://developer.bitcoin.org/devguide/transactions.html)
