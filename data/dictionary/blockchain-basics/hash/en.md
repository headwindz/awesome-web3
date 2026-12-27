---
term: "Hash"
topic: "blockchain-basics"
definition: "A cryptographic hash is a short, fixed-size digest of data. Recomputing it lets you check whether a file or transaction matches a known copy."
---

Download the same document twice and compare its hashes. Even an invisible extra space can explain a mismatch. The hash tells you the bytes differ, but you still need to find the edit.

A small change to the input produces a different digest with high probability. A node can recompute a [block](../block/en.md) hash to verify a reference, while a hash alone generally cannot recover the data it represents.

<Digest />

## Commitment and verification

A publisher can share a file separately from its digest. After downloading, you can run the same hash function on your copy and compare the result with the expected digest. This catches accidental changes and makes deliberate substitution hard when the expected digest comes from a trusted source. Replacing both the file and the published digest would bypass that comparison.

## Why the bytes matter

Hash functions operate on a precise representation. Whitespace, field order, or a different encoding can change the bytes and therefore the digest. Protocols such as Bitcoin specify how transaction and header fields are serialized so independent implementations can calculate identical identifiers. The algorithm and serialization matter as much as the text a wallet displays.

## Checking whether data changed

Suppose a download page publishes a file's expected hash. You hash the downloaded bytes and compare the two values. A mismatch tells you the bytes differ. A match gives strong evidence of integrity when you obtained the expected hash from a trusted source and the hash function is suitable.

## Agreeing on a document format

Two teams export the same allocation list. One sorts by account, the other by amount. Their files produce different digests even though every recipient gets the same amount. To make an audit reproducible, specify column order, row sorting, text encoding and line endings before publishing the digest.

## Further reading

- [NIST Secure Hash Standard](https://csrc.nist.gov/pubs/fips/180-4/upd1/final)
- [Bitcoin whitepaper](https://bitcoin.org/bitcoin.pdf)
