---
term: "汇总式扩容"
topic: "networks-scaling"
definition: "Rollup 在基础链外分批执行交易，把重建结果所需的数据发布到基础链上，供其他人核验。"
---

一千笔转账可以分摊一次批量提交的成本。就像一张对账单能列出很多笔明细，每个付款人的余额变化仍然单独记录。

<BatchCost />

## 整批结果怎样核验

[乐观 Rollup](../optimistic-rollup/zh.md) 给观察者留出提出异议的时间。[有效性 Rollup](../zk-rollup-validity-rollup/zh.md) 则提交证明，让基础链检查结果是否按规则计算。

两种方式都要交代用户如何取得必要数据、重建自己的余额，以及在运营方停止服务时怎样退出。

## 如何在批次中找到一笔付款

回执显示付款位于二层第 480 块，批次索引把第 450 到 499 块对应到一次底层提交。那笔提交交易里可能只能看到提交者和协议合约。核对付款人要保留二层回执，跟踪结算进度则要保留批次编号。

## Further reading

- [Ethereum optimistic rollups](https://ethereum.org/developers/docs/scaling/optimistic-rollups/)
- [Ethereum ZK-rollups](https://ethereum.org/developers/docs/scaling/zk-rollups/)
