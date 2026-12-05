---
term: "ABI (Application Binary Interface)"
topic: "smart-contracts"
definition: "A specification for encoding smart contract inputs, outputs, and events for use by other programs."
---

When an Ethereum app calls a contract, the ABI tells the app how to encode the function selector and arguments into calldata. It also gives the app a schema for decoding return values and event logs.

Imagine a wallet displaying a token transfer form. It uses the ABI to turn the recipient and amount into [calldata](../calldata/en.md), then uses the event schema to interpret the resulting [log](../event-log/en.md). The ABI describes the interface, while the deployed bytecode determines what the contract actually does.

## Encoding a function call

A Solidity ABI specifies how callers turn a function signature and argument values into bytes. In a common EVM call, the selector identifies the function and the rest of the data encodes its parameters. A wallet or library uses the ABI to build the request without having to display raw bytes.

## Decoding needs the right schema

Explorers use an ABI to interpret calldata, return values, and logs. A wrong or missing ABI can obscure what a transaction requested. Verify the contract address, network, and implementation if a proxy is involved. A readable decoded call describes fields rather than guaranteeing successful execution.

## Turning a button click into bytes

A DApp calls a contract function to transfer 20 units to a recipient. Its library uses the ABI to encode the function and arguments into bytes. It can also use the ABI to decode the result or events. The ABI gives the format, while the deployed contract supplies the actual behavior.

## How it works

1. **Encode the call**: The app uses the ABI to encode a function selector and its arguments.
2. **Execute the call**: The EVM passes the encoded calldata to the contract.
3. **Decode the result**: The client uses the ABI to interpret return data from a call or logs from a transaction.

## Further reading

- [Solidity contract ABI specification](https://docs.soliditylang.org/en/latest/abi-spec.html)
- [Ethereum JSON-RPC API](https://ethereum.org/developers/docs/apis/json-rpc/)
