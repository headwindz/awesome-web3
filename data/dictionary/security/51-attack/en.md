---
term: "51% Attack"
topic: "security"
definition: "A 51% attack is an abuse of majority mining power to disrupt a proof-of-work chain, for example by reversing recent payments or delaying transactions."
---

A merchant worries about a recent payment disappearing from the accepted chain. A majority of mining power can threaten that history, but it gives nobody the customer’s signing key.

When honest miners see two valid histories, [proof of work](../../blockchain-basics/proof-of-work-pow/en.md) gives them a way to choose the one with more accumulated work. A majority can exploit that choice to cause a [reorganization](../reorg-reorganization/en.md), but it still cannot produce a valid signature for somebody else's coins.

<Work />

## What a majority of work can influence

Bitcoin nodes compare histories that satisfy the validity rules. A participant with sustained majority mining power can make its valid branch grow faster on average and can exclude transactions from the blocks it produces. It still needs authorized spends and cannot make independently verifying nodes accept excess issuance.

## Reading settlement risk

A payment service can increase its confirmation requirement when it needs stronger assurance against history replacement. The work after a payment's block gives a useful signal, while the appropriate policy depends on the network and value at stake. Proof-of-stake networks have different voting and finality thresholds.

## What control over consensus can change

On a proof-of-work chain, a merchant may see a payment included and later learn that the chain switched to a competing valid history. A participant with majority hash power has a strong ability to influence which valid history wins. A signature from another user's key is still required to spend that user's funds under the normal rules.

## Evaluating an incident report

A deposit service sees six previously accepted blocks replaced. To investigate, preserve the old and new block hashes, their common ancestor and the accumulated work on each branch. A deep reorganization can justify pausing credits while the cause is investigated. Its depth alone cannot identify who controlled the mining equipment.

## Further reading

- [Bitcoin whitepaper](https://bitcoin.org/bitcoin.pdf)
- [Ethereum proof of stake](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
