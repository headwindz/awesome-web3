---
term: "SPL Token"
topic: "tokens-nfts"
definition: "The token standard on the Solana blockchain, similar to ERC-20 on Ethereum. SPL tokens are created using the Solana Program Library and can represent fungible or non-fungible assets."
---

On Solana the mint account identifies an asset, while token accounts track balances. The original Token Program and Token Extensions Program support different features.

On Solana, a mint account identifies a token and records settings such as decimals and mint authority. Separate token accounts hold balances for owners, and a [Solana program](../../smart-contracts/solana-program/en.md) applies the token rules when a transaction requests a transfer.

## Mint and token accounts on Solana

A mint identifies a token and records properties such as decimals. Token accounts hold quantities for particular owners and mints. A wallet can aggregate these balances while transactions interact with the relevant program and accounts directly.

## Why authorities and extensions matter

A mint can have authorities that control issuance or freezing. Token program versions and extensions can add behavior that applications need to handle. Check the mint address and the program before comparing balances or deciding how a transfer will work.

## Reading a transfer in an explorer

A Solana transaction can name token accounts as the source and destination. To understand the recipient, inspect the destination token account's owner and mint. The wallet's visible address and the account holding its token balance can be different addresses because they serve different roles.

## Reading a mint, a token account and an owner

A wallet on Solana can hold 20 units in a token account associated with a specific mint. The mint identifies the asset, while the account records the balance and who can authorize actions on it. A token program applies rules to those accounts when tokens are transferred or minted.

## Further reading

- [Solana token documentation](https://solana.com/docs/tokens)
- [Solana Token Extensions](https://solana.com/docs/tokens/extensions)
