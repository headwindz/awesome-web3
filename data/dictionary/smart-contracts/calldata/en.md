---
term: "Calldata"
topic: "smart-contracts"
definition: "The raw input bytes supplied to an Ethereum transaction or an external contract call."
aliases: ["Call Data","Transaction Input"]
---

For a standard ABI-encoded function call, the first four bytes select the function and the following bytes encode its arguments. Calldata can also contain other protocol-specific data. Rollups have used Ethereum transaction calldata to publish data needed by Layer 2 nodes.

The input to an EVM contract call can contain an encoded function selector and arguments. The [ABI](../abi-application-binary-interface/en.md) tells clients how to interpret those bytes. Calldata is read-only input during execution, whereas storage persists contract state.

## How instructions reach a contract

An Ethereum transaction's data field can contain a function selector followed by ABI-encoded arguments. During a call, the EVM exposes those bytes as read-only input. A router can inspect the arguments and call other contracts to carry out the requested action.

## Calldata, memory, and stored state

Calldata supplies inputs for the call. Memory is temporary working space, and storage persists across transactions. Opening the calldata in an explorer shows the request, while a receipt or a later state query can show its effect.

## Reading a broadcast request

A transaction to a swap router can have a zero native value field and still pass a token amount in calldata. The router reads those bytes and may use an allowance to transfer the input token. Inspect the decoded arguments to see what was requested and the logs or balances to see what happened.

## What a contract receives from a wallet

When a wallet asks a token contract to transfer funds, the destination address identifies the token contract. The calldata encodes the selected function and values such as the recipient and amount. A wallet decoder can translate those bytes into names and values if it has the right interface information.

## How it works

1. **Choose an action**: The wallet prepares a call to a function on the destination contract.
2. **Encode the arguments**: The function selector and arguments are packed into the transaction’s data field.
3. **Read the input**: The contract interprets the bytes as part of executing the transaction.

## Further reading

- [Solidity ABI specification](https://docs.soliditylang.org/en/latest/abi-spec.html)
- [Ethereum optimistic rollup guide](https://ethereum.org/developers/docs/scaling/optimistic-rollups/)
