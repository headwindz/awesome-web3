---
term: "Whitepaper"
topic: "blockchain-basics"
definition: "A whitepaper explains a project’s design and assumptions. Readers can compare its proposals with what the software actually does."
---

A paper promises a fixed supply. How could a reader check that promise? Look for the proposed issuance rule, then compare it with who can create tokens in the deployed system.

A whitepaper can describe a proposed system such as [Bitcoin](../bitcoin-btc/en.md) and explain the design choices behind it. To check a live deployment, compare the paper's claims with the software and the rules the network actually enforces.

## Reading a design in context

Start with the problem the paper tries to solve and identify the assumptions needed for its mechanism. Bitcoin's paper explains how proof of work gives nodes a signal for comparing histories. It is a primary record of that design. A developer implementing transaction serialization, by contrast, needs the detailed rules accepted by the deployed software.

## From proposal to operating network

A paper may describe planned features, use a simplified model, or predate later upgrades. For a claim such as whether a network supports a particular operation, check its implementation documentation and specifications. A useful reading practice is to mark which statements describe the original proposal and which have evidence from the current system.

## Reading a design claim closely

Suppose a whitepaper claims fast settlement. Find the part that defines when a transaction settles and what assumptions make that possible. Then compare the described design with the live implementation. The document can explain intent and trade-offs even when later software versions have changed.

## Turning a claim into a test

Section 8 of the Bitcoin paper describes a payment check using headers and a Merkle branch. To evaluate a wallet claiming to follow it, identify where the wallet obtains headers, how it selects a chain and whether it checks inclusion locally. A balance supplied by a server alone leaves those questions open.

## Further reading

- [Bitcoin whitepaper](https://bitcoin.org/bitcoin.pdf)
- [EIP-1: EIP purpose and guidelines](https://eips.ethereum.org/EIPS/eip-1)
