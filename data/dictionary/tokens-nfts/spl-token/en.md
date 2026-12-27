---
term: "SPL Token"
topic: "tokens-nfts"
definition: "SPL tokens are assets managed by Solana token programs. A mint identifies the asset and token accounts hold balances."
---

A Solana wallet holds the same token in two accounts. The accounts have different addresses but point to the same mint. Adding their balances gives the wallet’s total for that mint.

On Solana, a mint account identifies a token and records settings such as decimals and mint authority. Separate token accounts hold balances for owners, and a [Solana program](../../smart-contracts/solana-program/en.md) applies the token rules when a transaction requests a transfer.

<Accounts />

## Why authorities and extensions matter

A mint can have authorities that control issuance or freezing. Token program versions and extensions can add behavior that applications need to handle. Check the mint address and the program before comparing balances or deciding how a transfer will work.

## Reading a transfer in an explorer

A Solana transaction can name token accounts as the source and destination. To understand the recipient, inspect the destination token account's owner and mint. The wallet's visible address and the account holding its token balance can be different addresses because they serve different roles.

## Reading an account export

Suppose two accounts for mint A show 125 and 75 base units and a third for mint B shows 200. With two decimal places for A, the holder has 2 tokens of A. Even if B uses the same ticker, its 200 units belong on a separate line with B’s own decimal setting.

## Finding a wallet’s complete balance

A Solana wallet can control several token accounts for one mint. Its associated token account may contain 30 units while a second account holds 12. To report 42, query accounts by owner, filter for the mint and token program, then sum amounts using the mint’s decimals. Check frozen balances separately.

## Further reading

- [Solana token documentation](https://solana.com/docs/tokens)
- [Solana Token Extensions](https://solana.com/docs/tokens/extensions)
