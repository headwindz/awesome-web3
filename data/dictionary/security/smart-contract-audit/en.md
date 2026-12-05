---
term: "Smart Contract Audit"
topic: "security"
definition: "A scoped review of smart contract code and assumptions to identify security weaknesses."
---

An audit report names what the reviewers evaluated and explains findings and their status. The audited version matters because a later deployment or upgrade can run code outside the scope of the original review.

An audit report applies to a stated code version and scope. An [upgradeable contract](../../smart-contracts/upgradeable-contract-proxy/en.md) can later run different code, and integrations or admin configuration may change the deployed system's risk even after reviewers finish.

## What the report covers

An audit typically identifies the source version, components reviewed, and assumptions about external dependencies. Findings describe issues observed under that scope. A review of one contract version does not establish whether later code, changed configurations, or connected contracts share the same properties.

## Connecting the report to the deployment

Compare the audited version with deployed bytecode or the verified implementation. Check which findings were addressed and who can upgrade the system. An audit is one input alongside testing, monitoring, and operational controls, especially for systems whose behavior can change.

## An example of a scope boundary

A report may review the core lending contracts while leaving token integrations, governance deployment, or operational key management outside its stated scope. If the question is whether an external price input can stop updates, look for a finding or specification about that integration in particular.

## Reading an audit report beside a deployed contract

Suppose a lending protocol shares an audit. Look for the commit and contracts the auditors reviewed, then check whether the deployed version matches. The report describes the scope and findings at that point in time. An upgrade, a new oracle or a changed permission can alter the risks later.

## Further reading

- [Ethereum smart contract security](https://ethereum.org/developers/docs/smart-contracts/security/)
- [OWASP Smart Contract Security Verification Standard](https://owasp.org/www-project-smart-contract-security-verification-standard/)
