---
term: "Wei"
topic: "wallets-transactions"
definition: "Wei is the smallest unit of ether. Ethereum applications use whole numbers of wei to represent exact amounts, with 10¹⁸ wei in one ETH."
---

Split 10 wei equally among three accounts using whole units. Each receives 3 wei and 1 remains. A contract needs an explicit rule for handling that remainder.

One [ether](../../tokens-nfts/ether-eth/en.md) equals 10^18 wei. Contracts can therefore account for tiny fractions using integers, and a wallet can convert those integers into a decimal display for the user.

<IntegerSplit />

## Reading the integer behind an ETH value

Ethereum represents native amounts as integers in wei. A display of 0.01 ETH corresponds to 10,000,000,000,000,000 wei. Code that prepares an amount should parse the decimal input into an integer representation. Ordinary floating-point arithmetic can round values that need to remain exact for signatures, fees, and balances.

## Which quantity the unit describes

A JSON-RPC response may encode a wei amount as a hexadecimal integer. A fee price can also be expressed in wei per gas, while total fees are expressed in wei after multiplication by gas used. ERC-20 contracts can choose a different display precision, so an integer from a token balance needs that token's decimal convention.

## Reading balances returned by software

An Ethereum RPC response can report a balance of 1,500,000,000,000,000,000 wei. A wallet divides by one quintillion to display 1.5 ETH. Working in whole wei gives software an exact integer representation for the smallest amount.

## Preventing rounding in an invoice

A payment of 1.000000000000000001 ETH equals 1000000000000000001 wei. A floating-point conversion may discard the last wei. Parse the decimal text directly into an integer, compare it with the onchain amount and round only the display. Test with two invoices that differ by one wei.

## Further reading

- [Ethereum JSON-RPC and denomination examples](https://ethereum.org/developers/docs/apis/json-rpc/)
- [Ethereum gas and fees](https://ethereum.org/developers/docs/gas/)
