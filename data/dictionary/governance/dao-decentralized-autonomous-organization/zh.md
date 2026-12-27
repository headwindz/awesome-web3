---
term: "去中心化自治组织"
topic: "governance"
definition: "去中心化自治组织（DAO）让成员按共同规则协作。智能合约可以统计选票，执行从金库拨款等决定。"
---

社区投票同意给译者付费，钱由谁转？从投票页面一路追到金库，就能看出哪些决定可以由社区直接执行。

<VoteQuorum />

## 投票通过以后

有的 DAO 把收款地址和金额直接写进提案，表决通过后就能按规则调用金库。另一些社区只在网上收集意见，实际转账还得由[多签钱包](../../wallets-transactions/multi-signature-wallet/zh.md)的签名人批准。

核对一笔拨款时，可以从论坛提议查到表决记录，再查金库付款回执。三份记录分别回答提了什么、大家同意了什么和实际做了什么。

## How it works

1. **提议付款**: 成员提出翻译预算、收款地址和付款金额。
2. **社区表决**: 按规则统计参与票数和赞成票数。
3. **执行拨款**: 提案通过后，由合约或获得授权的签名人从金库付款。

## 拨款通过后为何还没到账

组织投票通过翻译经费，治理合约安排转出五千枚代币。到执行时，金库只剩四千枚，转账回滚，团队仍未收到款。贡献者可以核对执行回执和收款地址的余额变化，再把这笔拨款标记为已支付。

## Further reading

- [Ethereum DAOs](https://ethereum.org/dao/)
- [OpenZeppelin Governor guide](https://docs.openzeppelin.com/contracts/5.x/governance)
