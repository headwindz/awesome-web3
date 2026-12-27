---
term: "硬分叉"
topic: "governance"
definition: "硬分叉修改共识规则，使新节点可以接受旧节点拒绝的区块。只有两边都继续出块，才会形成持续的分裂。"
---

假设区块大小上限从一单位放宽到两单位。第一个大小为 1.5 单位的区块能通过新规则，旧节点却会拒收。两套规则的冲突这时就显现了。

<RuleChange />

## 为何旧节点跟不上

旧节点判断区块无效后，后面即使再接很多块，也无法改变它对前面那块的判断。希望继续跟随新规则的参与者需要更新软件。

[软分叉](../soft-fork/zh.md)收紧可接受范围，新规认可的区块仍可通过旧检查。硬分叉后是否长期存在两条链，取决于有没有人继续维护各自的分支。

## 怎样测试升级生效的边界

网络新增一条旧客户端不接受的指令。运维人员分别重放生效前的区块，以及生效后使用该指令的测试块。两版客户端应在前者得出相同状态，后者则只有新版能接受。这样可以区分升级配置错误和早已存在的同步故障。

## Further reading

- [NIST Blockchain Technology Overview](https://www.nist.gov/publications/blockchain-technology-overview)
- [Ethereum history](https://ethereum.org/history/)
