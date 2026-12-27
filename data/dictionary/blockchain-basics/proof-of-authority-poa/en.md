---
term: "Proof of Authority (PoA)"
topic: "blockchain-basics"
definition: "Proof of authority limits block production to approved signers. Whoever controls that list has a say in who can extend the chain."
---

Suppose five shipping companies run a ledger. A sixth can read every delivery record but needs approval to sign new blocks. Who grants that permission determines who can run the network.

A proof-of-authority network can restrict block production to known operators selected under its rules. Its trust assumptions depend on how those [validators](../validator/en.md) are chosen and replaced and how much agreement is needed to finalize blocks.

<Authority />

## An approved signing set

Imagine a consortium whose participating organizations each run a block producer. Nodes know the authorized identities and check signed blocks against that set. A new organization needs approval through whatever governance rule manages membership. Because the network already knows which parties can sign, it can coordinate block production without requiring an open competition for hashing capacity.

## What happens when signers disagree

The consequences depend on how many authorities the protocol needs to progress and what it does with competing blocks. Losing access to several keys can interrupt block production. Compromised signers can have more influence when one organization controls several nominally distinct authorities. Count independent operators and read the membership rules when evaluating the system.

## Who is trusted to produce blocks?

A group of institutions could run a shared ledger with one approved signing identity per member. Each node checks whether a proposed block came from an authorized participant according to the rules. When a member leaves, the network needs a procedure for updating the approved set.

## Replacing a signer in Clique

In a Clique network with five authorized signers, three distinct signers can vote through their block headers to remove a retiring operator. Removal changes who may seal later blocks. A consortium planning the handover checks that enough remaining operators are online to continue producing blocks under the recent-signer rule.

## Further reading

- [EIP-225: Clique proof-of-authority design](https://eips.ethereum.org/EIPS/eip-225)
- [NIST Blockchain Technology Overview](https://www.nist.gov/publications/blockchain-technology-overview)
