---
term: "Satoshi"
topic: "blockchain-basics"
definition: "A satoshi, or sat, is one hundred millionth of a bitcoin. It lets wallets quote small payments and fees in whole numbers."
---

A wallet switches from 0.000025 BTC to 2,500 sats. The balance appears to jump, but dividing 2,500 by 100 million gets you back to the original amount.

A satoshi is the base unit accounted for by the [Bitcoin](../bitcoin-btc/en.md) protocol. For example, 0.001 BTC is 100,000 sats. Wallets can display either unit while recording the same amount.

<Units />

## How much leaves the wallet?

A payment of 2,500 sats with a separate fee of 100 sats reduces your balance by 2,600 sats. The recipient still gets 2,500. Keeping both numbers in the same unit makes it easier to see that the fee equals 4% of the payment.

## Separating an amount from a fee rate

If a hypothetical transaction is 150 virtual bytes and its rate is 5 sats per virtual byte, the resulting fee is 750 sats. The payment amount is a separate number carried in the outputs. Transaction composition affects its size, so two payments of the same amount can pay different fees at the same rate.

## Splitting a payment exactly

A service distributing 10,000 sats equally among three contributors can pay 3,333 sats each and carry one sat forward. It can also assign the remainder by a published rule. Keeping an integer ledger makes the leftover visible when the service reconciles its payouts with the original balance.

## Further reading

- [Bitcoin developer glossary](https://developer.bitcoin.org/glossary.html)
- [Bitcoin transaction guide](https://developer.bitcoin.org/devguide/transactions.html)
