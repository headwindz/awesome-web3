---
term: "智能合约"
topic: "smart-contracts"
definition: "智能合约是部署在区块链上的程序。收到调用后，它按代码规定的条件更新记录或转移资产。"
---

计数器起初是 7，两个人各调用一次加一。后执行的调用读到前一次的结果，所以即使两人最初看到的都是 7，最后也会变成 9。

<Insurance />

## 为什么合约不会忘记上一次操作

合约把计数保存在链上状态里。每笔[交易](../../wallets-transactions/transaction/zh.md)按顺序读取并改写这个数字，下一次调用就能看到更新后的值。

只在网页里查询计数，不会把新数字写入账本。要让其他人也读到变化，需要有交易触发写入并成功执行。

## 定时付款由谁触发

归属合约允许员工在指定日期后领取一百枚代币。日期一到，时间检查就能通过。员工或自动化服务仍要提交交易，调用放款函数。合约可以记录累计已付金额，避免再次调用时重复发放同一期款项。

## Further reading

- [Ethereum smart contracts](https://ethereum.org/developers/docs/smart-contracts/)
- [ERC-20 token standard](https://eips.ethereum.org/EIPS/eip-20)
