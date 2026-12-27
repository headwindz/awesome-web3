---
term: "Wrapped Token"
topic: "tokens-nfts"
definition: "A wrapped token represents another asset in a form that a different contract or network can use. Its value depends on how it can be exchanged back."
---

A trading contract expects every asset to support ERC-20 transfers and allowances. Native ETH doesn’t provide those methods. Wrapping 2 ETH gives you 2 WETH that the trading contract can handle in the same way as other ERC-20 balances.

<Relay />

## Who can get the ETH back?

In the standard Ethereum wrapper, the contract holds the deposited ETH. Suppose you send 0.5 WETH to a friend. You can now unwrap 1.5 WETH and your friend can unwrap 0.5 WETH. The right to withdraw follows the token, even though you made the original deposit.

The wrapper reduces the caller’s WETH balance and releases the corresponding ETH. On Ethereum, an ordinary transaction from your own account still requires ETH for gas. That matters if you wrap your entire spendable balance.

## When the original asset is on another network

A [bridge](../../networks-scaling/bridge/en.md) may issue a token backed by funds locked elsewhere. To redeem it, the destination network needs evidence that the corresponding tokens were taken out of circulation. Check which bridge issued the token and where the backing is held. Two tokens with the same ticker can have entirely different withdrawal paths.

## Accounting for both sides of a wrap

A user wraps 0.6 of one ETH into WETH. Ignoring gas, the wallet now has 0.4 ETH and 0.6 WETH. A swap contract can request an allowance for WETH, while ordinary Ethereum transaction fees still draw from the native balance. An accounting tool should record the conversion without treating it as new income.

## Further reading

- [Ethereum on wrapped Ether](https://ethereum.org/what-is-ether/)
- [Ethereum on blockchain bridges](https://ethereum.org/bridges/)
- [Ethereum guide to wrapping and unwrapping ETH](https://ethereum.org/wrapped-eth/)
