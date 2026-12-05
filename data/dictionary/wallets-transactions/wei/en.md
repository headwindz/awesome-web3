---
term: "Wei"
topic: "wallets-transactions"
definition: "The smallest denomination of Ether, named after Wei Dai, a cryptography pioneer. 1 ETH equals 1,000,000,000,000,000,000 Wei (10^18 Wei). Wei is used for precise calculations in smart contracts."
---

Ethereum RPC responses can return balances as hexadecimal integers denominated in wei. Using integers lets applications represent tiny values with exact arithmetic before formatting them as ETH.

One [ether](../../tokens-nfts/ether-eth/en.md) equals 10^18 wei. Contracts can therefore account for tiny fractions using integers, and a wallet can convert those integers into a decimal display for the user.

## Reading the integer behind an ETH value

Ethereum represents native amounts as integers in wei. A display of 0.01 ETH corresponds to 10,000,000,000,000,000 wei. Code that prepares an amount should parse the decimal input into an integer representation. Ordinary floating-point arithmetic can round values that need to remain exact for signatures, fees, and balances.

## Which quantity the unit describes

A JSON-RPC response may encode a wei amount as a hexadecimal integer. A fee price can also be expressed in wei per gas, while total fees are expressed in wei after multiplication by gas used. ERC-20 contracts can choose a different display precision, so an integer from a token balance needs that token's decimal convention.

## Reading balances returned by software

An Ethereum RPC response can report a balance of 1,500,000,000,000,000,000 wei. A wallet divides by one quintillion to display 1.5 ETH. Working in whole wei gives software an exact integer representation for the smallest amount.

## Further reading

- [Ethereum JSON-RPC and denomination examples](https://ethereum.org/developers/docs/apis/json-rpc/)
- [Ethereum gas and fees](https://ethereum.org/developers/docs/gas/)
