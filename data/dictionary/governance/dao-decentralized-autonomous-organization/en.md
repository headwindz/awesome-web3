---
term: "DAO (Decentralized Autonomous Organization)"
topic: "governance"
definition: "A decentralized autonomous organization (DAO) coordinates members through shared rules. Smart contracts can count votes and carry out decisions such as treasury payments."
---

A community votes to pay a translator. The vote passes, but who sends the money? Follow the proposal from the voting page to the treasury to see which decisions the group can enforce directly.

In a DAO, a proposal may call for paying a contributor from the treasury. Voting decides whether it passes, while a contract or a group using a [multisignature wallet](../../wallets-transactions/multi-signature-wallet/en.md) may execute the payment. The governance rules determine who can vote and who can act.

<VoteQuorum />

## From a proposal to changing state

A community can discuss a proposal offchain, then put it to a vote. An onchain governance contract can enforce voting windows, count eligible voting power, and queue execution. Some groups instead have signers who carry out decisions after a vote.

## Where control resides

Check who can submit proposals, what counts toward quorum, and whether a successful vote directly authorizes a call. Treasury signers, upgrade administrators, and timelocks can each affect how decisions become actions. The governance label alone does not describe these powers.

## Tracing a vote to a treasury payment

A community proposes using its treasury to fund a translation. Members discuss the request and vote under the project's rules. If it passes, a contract or designated signers carry out the payment, depending on how the treasury is controlled. The vote and execution are separate events to check.

## How it works

1. **Propose a payment**: A member asks the DAO to fund a translation.
2. **Vote under the rules**: Eligible members vote, and the proposal must meet its participation and approval requirements.
3. **Execute the approved action**: A contract or authorized signers make the treasury payment according to the DAO’s setup.

## Why a winning grant can remain unpaid

A DAO votes to fund a translation team. Its governor schedules a call to transfer 5,000 tokens, but the treasury holds only 4,000 when execution begins. A transfer that reverts leaves the grant unpaid. Contributors can check the execution receipt and recipient balance before marking the grant as disbursed.

## Further reading

- [Ethereum DAOs](https://ethereum.org/dao/)
- [OpenZeppelin Governor guide](https://docs.openzeppelin.com/contracts/5.x/governance)
