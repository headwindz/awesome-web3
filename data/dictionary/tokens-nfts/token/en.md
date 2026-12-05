---
term: "Token"
topic: "tokens-nfts"
definition: "A digital asset created and managed on an existing blockchain platform. Tokens can represent various assets including currency, utility, governance rights, or ownership. They differ from coins which have their own blockchains."
---

Token behavior depends on the program or smart contract that defines balances, issuance, transfers, and permissions. A standard helps wallets and applications recognize common operations.

An application's token can represent voting power, a collectible, or a balance transferable between users. By comparison, a [native coin](../native-coin-native-asset/en.md) is accounted for directly by the network itself and often pays transaction fees.

## What is being recorded

A contract can record balances for interchangeable units or ownership for distinct items. A protocol can also assign native assets directly in its own state. In each case, applications read the relevant record and use the rules for transferring or exercising the asset's permissions.

## When a token represents something else

A token can represent voting weight, access, a deposit claim, or an external asset. Its transfer function tells the chain how to move the token. The practical right it carries depends on who recognizes that record and which conditions they enforce.

## An example of a permission

A governance system can treat a token balance snapshot as voting weight. Transferring the token after the snapshot can move ownership without changing who could vote on that existing proposal. The contract's transfer record and governance's eligibility record are related but evaluated under different rules.

## What a token balance tells an app

A community app can read whether a wallet holds a membership token. The token contract provides the balance or ownership record, while the app decides what access that record grants. Another app can read the same record and use it for a different purpose.

## Further reading

- [ERC-20 standard](https://eips.ethereum.org/EIPS/eip-20)
- [Solana token documentation](https://solana.com/docs/tokens)
