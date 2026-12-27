---
term: "Cryptography"
topic: "blockchain-basics"
definition: "Cryptography supplies mathematical tools for protecting information. Blockchains use signatures to check authorization and hashes to detect changes to records."
---

A public receipt can reveal the amount while letting strangers check who authorized the payment. Here cryptography helps verify a message even when everyone can read it.

A [hash](../hash/en.md) helps detect whether data changed. A digital signature helps verify that an instruction was authorized by the holder of a corresponding private key. These tools answer different questions and can both operate on public data.

<Verify />

## What a recipient can verify

A Bitcoin payment references an earlier output and provides evidence that it can spend it. Where the output requires a signature, nodes verify that signature against the authorized public key and the relevant transaction data. Changing data covered by the signature causes the check to fail. The transaction can circulate publicly while the signing key stays with its holder.

## Match the tool to the claim

A digest commits to particular bytes, so it is useful for checking whether retrieved data matches the original. A signature additionally ties an authorization to a key. Encryption serves a different purpose by restricting access to readable content. A public chain can use hashes and signatures extensively while publishing transaction information to everyone.

## Three jobs in one payment

A hash gives a compact fingerprint of transaction data. A signature lets nodes check that the spender authorized the transaction. Encryption, where used, hides information from parties without the key. A public blockchain can use hashes and signatures while publishing addresses and amounts for everyone to read.

## Verifying a wallet release

A publisher signs a list of file digests. Obtain the publisher’s verification key through a trusted channel, verify the list’s signature, then compare the digest of your downloaded file with the entry for your operating system. A matching file can still contain a software bug. These checks establish origin and integrity.

## Further reading

- [NIST Secure Hash Standard](https://csrc.nist.gov/pubs/fips/180-4/upd1/final)
- [NIST Digital Signature Standard](https://csrc.nist.gov/pubs/fips/186-5/final)
