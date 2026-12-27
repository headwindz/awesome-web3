---
term: "Quantum Computing"
topic: "security"
definition: "Quantum computers process information using quantum states. Blockchain developers study how to migrate signatures to standards designed for a future with powerful quantum machines."
---

A headline counts qubits. A wallet owner wants to know whether a signature system remains secure. The gap between those questions includes how reliably a machine can complete a computation despite errors.

Some quantum algorithms could threaten widely used public-key schemes if sufficiently capable hardware becomes available. The potential effect differs by primitive, so a [digital signature](../../wallets-transactions/digital-signature/en.md) scheme and a hash function need separate analysis.

## Which cryptographic assumptions are relevant

Some public-key schemes used for signatures rely on problems a sufficiently powerful fault-tolerant quantum computer could solve differently from classical hardware. Hash-based constructions face a different class of potential speedup. The impact depends on the primitive, its parameters, and the capabilities of the quantum system.

## What a blockchain migration would involve

A protocol could add new signature formats and give users time to move assets to updated spending conditions. The plan would also have to address old accounts, wallet support, processing cost, and coordination among nodes. Watch the protocol's concrete proposals to understand what protection a particular network can provide.

## Separating capability from a theoretical result

An algorithm that promises a speedup under stated conditions does not establish when a machine can run it at the required scale. Measuring the threat to a signature system requires estimates for resources, error correction, and the time the attack would have. Protocol upgrade planning can proceed while those estimates remain uncertain.

## Why signatures and hashes are discussed separately

A blockchain signature relies on the difficulty of deriving a private key from public information. A hash serves a different job, such as linking blocks. Researchers analyze quantum algorithms against each kind of primitive separately. A network upgrade would also need a plan for moving users to new signing methods.

## Testing a wallet migration

A quantum processor manipulates qubits with operations that change the probabilities of measurement outcomes. For a wallet team planning a transition to standardized post-quantum signatures, the immediate engineering task is interoperability. A test network can check that a hardware device signs, a relay forwards the larger message and a node validates it under the same versioned rules.

## Further reading

- [NIST post-quantum cryptography project](https://csrc.nist.gov/projects/post-quantum-cryptography)
- [Ethereum roadmap for post-quantum security](https://ethereum.org/roadmap/future-proofing/)
