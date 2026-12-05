---
term: "Proof of History (PoH)"
topic: "blockchain-basics"
definition: "Solana’s cryptographic sequence that helps validators establish the order and timing of events."
---

Solana’s design uses a sequential hash chain as a verifiable clock. Participants can check that events were inserted at specific positions in that sequence. A separate voting mechanism determines which history validators accept.

Proof of History gives Solana a verifiable sequence by repeatedly hashing and inserting event references into that sequence. This helps order events, while [validators](../validator/en.md) still vote under the consensus rules to agree on the accepted chain.

## Establishing an ordering reference

A sequential hash computation feeds each result into the next step. Inserting a reference to an event at a step ties it to a position in that sequence. Later, validators can check the recorded sequence and see which event was inserted earlier. The clock gives participants a common reference for ordering protocol work.

## Where consensus takes over

A verifiable sequence can say how a leader ordered the data it included. Different leaders or histories still need a way to converge on what the network accepts. Solana combines its ordering design with validator votes. When a transaction interface says a result is finalized, the relevant assurance comes from the consensus process rather than its position in the clock alone.

## Placing events in a verifiable sequence

Think of a sequence that repeatedly feeds the previous hash into the next calculation. An event can be mixed in at a known position. A verifier can check that placement by recomputing the corresponding sequence. Solana uses this ordering mechanism alongside validator voting.

## Further reading

- [Solana whitepaper](https://solana.com/solana-whitepaper.pdf)
- [Solana Proof of History explainer](https://www.youtube.com/watch?v=rywOYfGu4EA)
