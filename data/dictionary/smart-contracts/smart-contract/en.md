---
term: "Smart Contract"
topic: "smart-contracts"
definition: "A smart contract is a program deployed on a blockchain. When called, it applies its rules to update records or move assets."
---

A counter starts at seven. Two people each call “increment” once. The second call reads the first call’s result, so the final value is nine even though both users initially saw seven.

A loan contract might record a deposit and release borrowing power when its rules are satisfied. It runs when called by a [transaction](../../wallets-transactions/transaction/en.md) or another contract. Scheduled behavior depends on someone or something submitting that call.

<Insurance />

## Code processes calls against shared state

A deployed contract can hold data and apply rules when called by a transaction or another contract. Every verifier can check the execution according to the chain's rules. The code generally cannot schedule its own execution without an external transaction or another call triggering it.

## What changes after deployment

A contract may deliberately give administrators permission to pause actions, set parameters, or upgrade an implementation. Other deployments can have fixed code and still rely on changing external inputs. The contract's public interface and the distribution of authority both affect what users can expect.

## Turning a simple rule into shared state

Imagine a contract that holds a refundable reservation deposit. It records who deposited funds and defines which address can request a refund within a time window. A transaction triggers that check, and nodes verify the result. The contract can react only to information available in its execution environment.

## Who triggers a scheduled payment?

A vesting contract lets an employee claim 100 tokens after a date. Passing the date changes the result of the time check. The employee or an automation service still has to submit a transaction that calls the release function. A paid-to-date counter can prevent a second call from collecting the same installment.

## Further reading

- [Ethereum smart contracts](https://ethereum.org/developers/docs/smart-contracts/)
- [ERC-20 token standard](https://eips.ethereum.org/EIPS/eip-20)
