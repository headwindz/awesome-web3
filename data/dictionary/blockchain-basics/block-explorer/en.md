---
term: "Block Explorer"
topic: "blockchain-basics"
definition: "A block explorer indexes blockchain records so you can look up a payment, inspect a contract or trace an address’s activity."
---

A shop sees three identical payments from the same address. Searching by amount brings up all three. The transaction hash takes the shop straight to the record for one order.

Enter a [transaction hash](../../wallets-transactions/transaction-hash-txid/en.md) to see whether a transaction was included, which addresses it touched, and whether it succeeded. An explorer indexes public chain data and presents it through a website. Its labels and decoded descriptions are interpretations of the underlying records.

<NodeLag />

## Following a payment through the explorer

Suppose a wallet marks a transfer as sent and gives you a hash. Search for that hash on an explorer for the same chain. A pending result means the explorer has heard about the transaction. Once a block includes it, the page can show the block number and the fee. On Ethereum, a failed receipt means the transaction consumed gas without completing the requested action.

## Reading a decoded transaction

A token transfer can appear under a contract call rather than in the top-level value field. The explorer uses event logs to show the movement in a readable form. Likewise, an address label can make a contract easier to recognize. Treat labels as editorial information and check the contract address when identity matters.

## Checking whether a transfer succeeded

When a wallet provides a transaction hash, look it up on an explorer for the same network. Check the status, recipient and amount. On a smart-contract chain, the top-level recipient might be a contract, with the token transfer shown separately in the event logs. The explorer is an interface to the chain's records.

## Reconciling a swap

A swap may list a router as the destination. Open the receipt and find the transfer emitted by the expected output token contract. Check the receiving address and scale the raw amount by the token’s decimals. With six decimals, 2450000 represents 2.45 tokens. Several contracts can display the same ticker.

## Further reading

- [Ethereum block explorers](https://ethereum.org/developers/docs/data-and-analytics/block-explorers/)
- [Ethereum JSON-RPC API](https://ethereum.org/developers/docs/apis/json-rpc/)
- [ERC-20 transfer events](https://eips.ethereum.org/EIPS/eip-20)
