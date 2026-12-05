---
term: "DAO (Decentralized Autonomous Organization)"
topic: "governance"
definition: "A group that coordinates decisions through shared governance rules and uses blockchain tools for some of its operations."
---

A DAO proposal may need enough participation to reach quorum before it can pass. Execution can then depend on a timelock, a multisig, or another authorized mechanism, so approval and execution are separate steps.

In a DAO, a proposal may call for paying a contributor from the treasury. Voting decides whether it passes, while a contract or a group using a [multisignature wallet](../wallets-transactions/multi-signature-wallet.md) may execute the payment. The governance rules determine who can vote and who can act.

## From a proposal to changing state

A community can discuss a proposal offchain, then put it to a vote. An onchain governance contract can enforce voting windows, count eligible voting power, and queue execution. Some groups instead have signers who carry out decisions after a vote.

## Where control resides

Check who can submit proposals, what counts toward quorum, and whether a successful vote directly authorizes a call. Treasury signers, upgrade administrators, and timelocks can each affect how decisions become actions. The governance label alone does not describe these powers.

## Further reading

- [Ethereum DAOs](https://ethereum.org/dao/)
- [OpenZeppelin Governor guide](https://docs.openzeppelin.com/contracts/5.x/governance)
