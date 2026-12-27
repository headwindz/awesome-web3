---
term: "时间锁"
topic: "governance"
definition: "时间锁要求获批的操作等待一段时间才能执行，给相关人员留出检查待执行变更的时间。"
aliases: ["Time Lock","Governance Timelock"]
---

周一投票结束，周二中午操作才进入 48 小时的等待队列。最早执行时间是周四中午，因为倒计时从入队开始。

<QueueClock />

## 等待期间能做什么

以[可升级合约代理](../../smart-contracts/upgradeable-contract-proxy/zh.md)为例，管理员先登记新实现地址。观察者可以在生效前查看代码，核对地址是否与表决结果一致。

延迟只限定最早执行时间。谁有权取消、到期后谁能执行、是否存在紧急通道，都得另外查合约权限。

## How it works

1. **排入队列**: 周二中午登记获批操作。
2. **等待并核对**: 参与者有 48 小时检查目标地址和执行内容。
3. **执行操作**: 周四中午起，时间锁合约核对权限和时间条件后允许执行。

## 等待期内具体查什么

提案说要把费率降到 0.5%。等待期间可以解码排队中的调用，查看目标合约采用什么单位。参数 50 若按基点计就是 0.5%，若分母是一千则是 5%。发现不符要及时反馈，给有取消权限的人留出处理时间。

## Further reading

- [OpenZeppelin Governor implementation guide](https://docs.openzeppelin.com/contracts/5.x/governance)
- [Ethereum DAO governance overview](https://ethereum.org/dao/)
