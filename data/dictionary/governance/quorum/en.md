---
term: "Quorum"
topic: "governance"
definition: "Quorum is the minimum participation a vote needs to count. A proposal can win a majority and still fall short of quorum."
---

A proposal needs 100 votes to reach quorum. With 99 in favor, a single abstention can put it over the line. That depends on the counting rules.

<VoteQuorum />

## Reading the voting contract

OpenZeppelin’s Governor contracts can describe their rules through COUNTING_MODE. With quorum=for,abstain, the tally is 99 plus 1, so the vote reaches 100. With quorum=bravo, only votes in favor count. The same ballots leave the proposal one vote short.

Count voting power, too. If the final voter controls five [delegated](../delegation/en.md) votes and abstains with all five, the first rule gives 104 and the second still gives 99.

## Can a vote reach quorum and lose?

Suppose the rules count votes in favor and abstentions toward quorum and require more votes in favor than against. A tally of 60 in favor, 40 abstaining and 70 against reaches the participation threshold of 100. The proposal loses because 70 outweighs 60.

## Which supply sets the threshold?

A governor requires 4% of supply at the proposal snapshot. With one million tokens then, quorum is 40,000. A later mint of 250,000 would make a dashboard using live supply display 50,000. A tally of 45,000 qualifying votes clears the historical requirement even if that dashboard says otherwise.

## Further reading

- [OpenZeppelin Governor implementation guide](https://docs.openzeppelin.com/contracts/5.x/governance)
- [Ethereum DAO governance overview](https://ethereum.org/dao/)
- [OpenZeppelin Governor counting modes](https://docs.openzeppelin.com/contracts/5.x/api/governance)
