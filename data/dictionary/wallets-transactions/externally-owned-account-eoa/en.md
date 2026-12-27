---
term: "Externally Owned Account (EOA)"
topic: "wallets-transactions"
definition: "An externally owned account (EOA) is an Ethereum account controlled by a private key. It can initiate transactions and delegate execution to code."
aliases: ["EOA"]
---

A wallet app disappears from your phone. If you can restore the same signing key in compatible software, the Ethereum account still has its address, balance and transaction count.

An EOA authorizes transactions through a [private key](../private-key/en.md). Ethereum supports ways for EOAs to delegate executable behavior, so the practical behavior of an account can depend on additional rules it has authorized.

<Verify />

## What starts an account transaction

An externally owned account can submit an Ethereum transaction authorized by its signing key. The protocol checks fields such as the signature and nonce before it can execute. A contract account normally acts when code executes in response to a call. Both use address strings, so the address format itself does not explain how the account acts.

## What delegated execution changes

EIP-7702 allows an EOA to authorize delegation to code, adding programmable behavior while the account keeps its key-based authorization. In a wallet flow, distinguish an ordinary transaction signature from a delegation authorization. To understand the resulting permissions, check the delegated code and the account state.

## Following a transaction from a key-controlled account

Alice's wallet signs an Ethereum transaction from her account and sends it to a token contract. The signature authorizes the transaction and the token contract executes its own transfer rules. The account's key and the contract receiving the call play separate roles.

## When an account has delegated code

Under EIP-7702 an EOA can authorize a delegation designator pointing to an implementation. Calls to the account can then run that code in the account’s context. A wallet inspecting permissions should show the current delegation target separately from token allowances because each controls a different kind of authority.

## Further reading

- [Ethereum accounts](https://ethereum.org/developers/docs/accounts/)
- [EIP-7702 EOA code delegation specification](https://eips.ethereum.org/EIPS/eip-7702)
