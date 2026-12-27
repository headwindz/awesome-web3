---
term: "Token"
topic: "tokens-nfts"
definition: "A token is a digital unit a blockchain application issues and tracks. Its rules determine what holding or transferring it means."
---

A café issues ten digital stamps. Its contract can record who holds them, while the café decides whether ten stamps buy a drink. The usefulness of the balance depends on both rules.

An application's token can represent voting power, a collectible, or a balance transferable between users. By comparison, a [native coin](../native-coin-native-asset/en.md) is accounted for directly by the network itself and often pays transaction fees.

<Claim />

## What is being recorded

A contract can record balances for interchangeable units or ownership for distinct items. A protocol can also assign native assets directly in its own state. In each case, applications read the relevant record and use the rules for transferring or exercising the asset's permissions.

## When a token represents something else

A token can represent voting weight, access, a deposit claim, or an external asset. Its transfer function tells the chain how to move the token. The practical right it carries depends on who recognizes that record and which conditions they enforce.

## An example of a permission

A governance system can treat a token balance snapshot as voting weight. Transferring the token after the snapshot can move ownership without changing who could vote on that existing proposal. The contract's transfer record and governance's eligibility record are related but evaluated under different rules.

## What a token balance tells an app

A community app can read whether a wallet holds a membership token. The token contract provides the balance or ownership record, while the app decides what access that record grants. Another app can read the same record and use it for a different purpose.

## When two balances share a symbol

Two issuers each create a token named POINT. A wallet receives 50 from one and 80 from the other. A shop accepting only the first issuer’s contract can spend down just 50 of those points. A portfolio tracker should group by network and contract or mint address before attaching display names.

## Further reading

- [ERC-20 standard](https://eips.ethereum.org/EIPS/eip-20)
- [Solana token documentation](https://solana.com/docs/tokens)
