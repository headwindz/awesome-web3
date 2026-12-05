---
term: "Block Explorer"
topic: "blockchain-basics"
definition: "A tool that allows users to view and search blockchain data including blocks, transactions, and addresses. Popular block explorers include Etherscan for Ethereum, Solscan for Solana, and BscScan for BNB Chain."
---

An explorer can show a transaction hash as soon as its backend sees the transaction. Open the receipt to check whether execution succeeded, then check the block status if you need to know whether the network has finalized it.

Enter a [transaction hash](../../wallets-transactions/transaction-hash-txid/en.md) to see whether a transaction was included, which addresses it touched, and whether it succeeded. An explorer indexes public chain data and presents it through a website. Its labels and decoded descriptions are interpretations of the underlying records.

## Following a payment through the explorer

Suppose a wallet marks a transfer as sent and gives you a hash. Search for that hash on an explorer for the same chain. A pending result means the explorer has heard about the transaction. Once a block includes it, the page can show the block number and the fee. On Ethereum, a failed receipt means the transaction consumed gas without completing the requested action.

## Reading a decoded transaction

A token transfer can appear under a contract call rather than in the top-level value field. The explorer uses event logs to show the movement in a readable form. Likewise, an address label can make a contract easier to recognize. Treat labels as editorial information and check the contract address when identity matters.

## Checking whether a transfer succeeded

When a wallet provides a transaction hash, look it up on an explorer for the same network. Check the status, recipient and amount. On a smart-contract chain, the top-level recipient might be a contract, with the token transfer shown separately in the event logs. The explorer is an interface to the chain's records.

## Further reading

- [Ethereum block explorers](https://ethereum.org/developers/docs/data-and-analytics/block-explorers/)
- [Ethereum JSON-RPC API](https://ethereum.org/developers/docs/apis/json-rpc/)
