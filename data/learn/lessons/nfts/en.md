---
title: NFTs and ownership claims
objectives:
  - 'Identify a token by network, contract, and ID'
  - 'Separate ownership, metadata, hosting, and license'
  - Explain what a transfer does not guarantee
---

A unique token can point to an image or a right. These are related records, not the same object.

## Uniqueness is scoped to a token system

An NFT identifies a particular token within a contract. Its identity includes the network, contract address, and token ID. Another contract can issue a token with the same image and the same numeric ID. The ERC-721 interface tracks ownership and transfer behavior; it does not create a globally unique image or automatically authenticate the issuer’s real-world identity.

## The token and media can live in different places

A token may refer to metadata that contains a name, image link, or other properties. The metadata and media can be onchain, content-addressed, or hosted at ordinary URLs. A token transfer does not necessarily move or preserve those files. A mutable link or administrator-controlled metadata function can change what an interface displays while the token ownership record remains unchanged.

## Ownership of the token is one claim

Holding an NFT does not automatically convey copyright, commercial usage rights, physical ownership, or admission to an event. Those rights require their own terms and enforcement. A project may offer a license conditioned on token ownership, but the wording and jurisdiction matter. An artist’s authorship and a buyer’s right to display a copy are also different questions.

## Availability needs a maintenance plan

A content identifier can help detect whether retrieved bytes match the reference. It does not force someone to retain and serve those bytes forever. Hosting, pinning, gateways, and storage incentives affect availability. Inspect whether metadata is mutable, which parties can update it, and what happens if the project’s website disappears. The token can survive while its usual visual presentation breaks.

## Transferability is not a guarantee of demand

A token can represent access, a collectible, a position, or a credential-like claim. Some implementations restrict transfers. Even a transferable token may have little liquidity. Marketplace royalties and display conventions can depend on implementation and marketplace behavior. Evaluate the specific use and obligations instead of treating uniqueness as a promise of lasting value.

```learn-demo
### The token survives; the image may not

Fictional NFT. No copyright or enforceable offchain right is created by this example.

- Token identity
- Owner record
- Metadata pointer
- Media / rights

### Identify | Locate the unique token

Contract C, token 42 is distinct from token 42 in another contract.

Scoped identity

- Chain A · C · #42
- Alice
- URL M
- Image + separate terms

### Transfer | Change the owner record

Bob becomes the token owner. The media URL and license terms do not automatically change.

Token transferred

- Chain A · C · #42
- Bob
- URL M
- Terms unchanged

### Host fails | The hosted media is unavailable

The owner record can remain while the image fails to load.

Availability problem

- Chain A · C · #42
- Bob
- URL M
- Host offline

### Inspect | Check which promises survive

A durable reference, retained bytes, and clear license answer different questions.

Separate layers

- Same token
- Bob
- Inspect mutability
- Check retention + terms
```

```learn-quiz
### Does buying an NFT automatically transfer copyright?

- No. Examine separate rights and license terms.
- Yes, under ERC-721.
- Only if the file is large.

The token standard does not define copyright ownership.

### Does a content identifier guarantee permanent hosting?

- No. Someone must retain and serve the content.
- Yes, the hash stores every byte forever.
- Only if the NFT is sold twice.

Integrity and availability are different properties.

### What identifies a particular NFT?

- Network, contract, and token ID.
- Only its image.
- Only its numeric token ID.

Uniqueness is scoped to the relevant contract and chain.
```

## Takeaway

Separate token identity, ownership, metadata integrity, media availability, and legal rights.

## Apply it

An NFT’s image changes after a sale. List two technical possibilities and one nontechnical question to investigate.
