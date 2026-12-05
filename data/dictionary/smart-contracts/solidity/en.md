---
term: "Solidity"
topic: "smart-contracts"
definition: "The primary programming language for writing smart contracts on Ethereum and EVM-compatible blockchains. Solidity is a statically-typed, object-oriented language influenced by JavaScript, Python, and C++."
---

The Solidity compiler produces EVM bytecode and an ABI. Nodes execute the deployed bytecode, while apps use the ABI to encode calls and interpret contract responses.

Solidity is compiled into bytecode for the [EVM](../evm-ethereum-virtual-machine/en.md). The compiler also produces an ABI, which tells apps how to encode calls. Once deployed, the network executes the bytecode rather than the original source file.

## From source code to deployment

A compiler translates Solidity into EVM bytecode and produces an ABI that explains how other software can call it. The deployment transaction creates a contract under network rules. A block explorer may verify published source against deployed bytecode using the specified compiler configuration.

## Why readable code still needs context

A function name can explain intent, but the deployed code and current state determine what happens. Access checks, external calls, and proxy configuration can change the effective behavior. Engineers inspect those dependencies alongside the Solidity source when evaluating a transaction.

## A familiar example of access control

A contract may define a withdrawal function that checks the caller against an owner stored onchain. The source can show the check, while the deployed contract's current state identifies who can pass it. A proxy upgrade may further change which code performs the check, so all three facts can matter.

## What happens when a contract is compiled

A developer writes a Solidity contract with a function for storing a number. The compiler can produce bytecode for deployment and an ABI for clients. A wallet then sends an encoded call to the deployed bytecode. The exact compiler and settings matter when someone tries to match the deployed code to the source.

## Further reading

- [Solidity language documentation](https://docs.soliditylang.org/en/latest/)
- [Solidity contract ABI specification](https://docs.soliditylang.org/en/latest/abi-spec.html)
