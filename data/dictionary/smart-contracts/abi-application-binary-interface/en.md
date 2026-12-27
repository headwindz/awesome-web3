---
term: "ABI (Application Binary Interface)"
topic: "smart-contracts"
definition: "An application binary interface (ABI) specifies how software encodes contract calls and reads their results and events."
---

A wallet turns a string of bytes into “transfer 25 units to Lin.” The contract interface tells it which bytes represent the recipient and which represent the amount.

Imagine a wallet displaying a token transfer form. It uses the ABI to turn the recipient and amount into [calldata](../calldata/en.md), then uses the event schema to interpret the resulting [log](../event-log/en.md). The ABI describes the interface, while the deployed bytecode determines what the contract actually does.

<Decode />

## Decoding needs the right schema

Explorers use an ABI to interpret calldata, return values, and logs. A wrong or missing ABI can obscure what a transaction requested. Verify the contract address, network, and implementation if a proxy is involved. A readable decoded call describes fields rather than guaranteeing successful execution.

## Reading the size of a transfer request

A standard ERC-20 transfer call starts with a four-byte function selector. The recipient address and integer amount each occupy a 32-byte slot, so the input takes 68 bytes. An encoded amount of 25 means 25 base units. For a token with two decimal places, that sends 0.25 tokens.

## How it works

1. **Encode the call**: The app uses the ABI to encode a function selector and its arguments.
2. **Execute the call**: The EVM passes the encoded calldata to the contract.
3. **Decode the result**: The client uses the ABI to interpret return data from a call or logs from a transaction.

## Decoding a token transfer

For transfer(address,uint256), the four-byte selector precedes two 32-byte words. The first contains the padded recipient address. The second contains an integer. A decoder can recover both from the ABI, but it must read token metadata separately to display 1000000 as one token when decimals equals six.

## Further reading

- [Solidity contract ABI specification](https://docs.soliditylang.org/en/latest/abi-spec.html)
- [Ethereum JSON-RPC API](https://ethereum.org/developers/docs/apis/json-rpc/)
- [ERC-20 transfer parameters](https://eips.ethereum.org/EIPS/eip-20)
