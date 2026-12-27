---
term: "Soulbound Token (SBT)"
topic: "tokens-nfts"
definition: "A soulbound token ties a credential or other record to an account by restricting transfers. Revocation and recovery depend on the implementation."
---

A school issues a nontransferable badge to a graduate. If the graduate changes wallets, an ordinary transfer cannot move it. The school needs a recovery or reissue process.

A community might issue an SBT for completing a course. The holder can show that an address received it, while the credential is only as meaningful as its issuer and the link between the address and person. Its transfer rules distinguish it from a typical [NFT](../nft-non-fungible-token/en.md).

## What makes the item non-transferable

A credential issuer can deploy a token whose transfer rules prevent ordinary movements to another wallet. Possession can then represent an issuance to a particular address. Other methods may exist for revocation or reissue depending on the contract.

## Why recovery and privacy matter

People can lose keys or need to change wallets. A credential system needs a policy for moving recognition to a replacement address. Publicly visible records can also reveal associations, even when an application hides them in its interface. Review both the issuer's policy and the chain data it publishes.

## Issuing a credential that stays with an account

A course provider could issue a nontransferable completion token to a learner's wallet. A verifier can check who issued it and which address received it. The credential's reliability also depends on how the issuer checked identity and whether its design allows revocation or reissue after account loss.

## Replacing a lost credential

A school issues a nontransferable diploma to a graduate’s address. If the graduate changes wallets, the issuer can verify identity and, where its rules permit, invalidate the earlier credential and issue a replacement. A verifier should check issuer and revocation status as well as the token’s locked flag.

## Further reading

- [ERC-5192 minimal soulbound NFTs](https://eips.ethereum.org/EIPS/eip-5192)
- [ERC-4973 account-bound tokens](https://eips.ethereum.org/EIPS/eip-4973)
