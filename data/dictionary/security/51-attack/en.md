---
term: "51% Attack"
topic: "security"
definition: "An attack in which one entity or coordinated group controls a majority of the mining power on a proof-of-work chain."
---

On a proof-of-work chain, a majority miner can outpace the competing chain and may reverse its own recent payments. Nodes still enforce validity rules. The voting thresholds for disrupting or rewriting proof-of-stake history depend on the protocol.

When honest miners see two valid histories, [proof of work](../../blockchain-basics/proof-of-work-pow/en.md) gives them a way to choose the one with more accumulated work. A majority can exploit that choice to cause a [reorganization](../reorg-reorganization/en.md), but it still cannot produce a valid signature for somebody else's coins.

## What a majority of work can influence

Bitcoin nodes compare histories that satisfy the validity rules. A participant with sustained majority mining power can make its valid branch grow faster on average and can exclude transactions from the blocks it produces. It still needs authorized spends and cannot make independently verifying nodes accept excess issuance.

## Reading settlement risk

A payment service can increase its confirmation requirement when it needs stronger assurance against history replacement. The work after a payment's block gives a useful signal, while the appropriate policy depends on the network and value at stake. Proof-of-stake networks have different voting and finality thresholds.

## What control over consensus can change

On a proof-of-work chain, a merchant may see a payment included and later learn that the chain switched to a competing valid history. A participant with majority hash power has a strong ability to influence which valid history wins. A signature from another user's key is still required to spend that user's funds under the normal rules.

## Further reading

- [Bitcoin whitepaper](https://bitcoin.org/bitcoin.pdf)
- [Ethereum proof of stake](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
