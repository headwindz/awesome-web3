---
term: "DYOR (Do Your Own Research)"
topic: "crypto-culture"
definition: "DYOR means “do your own research.” In practice, it means tracing a claim back to evidence you can check yourself."
---

A post claims a team has locked its tokens for a year. Turn DYOR into a specific question. Which address holds the tokens, and what rule prevents an early release?

For an unfamiliar project, DYOR could mean reading its [whitepaper](../../blockchain-basics/whitepaper/en.md), checking what code is deployed, and identifying who can change it. The point is to verify concrete claims using evidence independent of the person promoting them.

## Turning the phrase into evidence

For a token claim, start with the contract address and official documentation. Compare the stated supply and permissions with the deployment, then use the relevant explorer to see how those permissions have been exercised. For a claim about an institution or issuer, look for primary records that identify its obligations.

## Where the phrase stops

DYOR is an invitation to verify, and sometimes a shorthand disclaimer appended to promotion. It offers no proof for the underlying claim. Give more weight to a source you can inspect and reproduce than to the number of people repeating a slogan.

## Checking a supply claim

If a post says every team allocation is locked, look for the named vesting contracts and the allocation they actually hold. Inspect whether the administrator can change the beneficiary or unlock schedule. The announcement and the onchain configuration then give you specific facts to compare.

## Reproducing a user count

A team reports 10,000 users. Ask which contract, dates and actions it counted. If the source contains 10,000 calls from 600 addresses, group calls by sender and inspect whether a relayer submitted transactions for other people. Even the distinct address count may be a poor estimate of people.

## Further reading

- [CFTC guide to digital asset fraud](https://www.cftc.gov/LearnAndProtect/digitalassetfrauds)
- [Ethereum block explorer guide](https://ethereum.org/developers/docs/data-and-analytics/block-explorers/)
