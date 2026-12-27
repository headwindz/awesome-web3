---
term: "以太坊"
topic: "networks-scaling"
definition: "以太坊是运行智能合约、结算交易的区块链。原生资产 ETH 用来支付计算费用，也通过质押保障共识安全。"
---

两个人同时在以太坊合约里买最后一张票，下单时都看到有票。第一笔购买把余票改成零后，第二笔调用面对的就是一场已售罄的演出。

<TransactionOrder />

## 为什么每个人算出的余票相同

节点按区块规定的顺序，在[以太坊虚拟机](../../smart-contracts/evm-ethereum-virtual-machine/zh.md)里执行合约。售票合约会读取余票，检查付款条件，再写入新的持票人。

假如合约在售罄时回滚，第二笔交易仍可能出现在同一区块里。查回执时，要同时看执行状态和售票记录。

## 为什么要分别监控两个客户端

以太坊执行客户端检查合约调用并计算新状态，共识客户端跟踪验证者投票并确定链头。两者断开时，本地应用可能仍能读出旧余额。判断接口返回的数据是否够新，要把区块高度和时间戳与共识客户端的同步状态对照起来。

## Further reading

- [What is Ethereum?](https://ethereum.org/what-is-ethereum/)
- [Ethereum’s Merge](https://ethereum.org/roadmap/merge/)
- [Ethereum clients and node architecture](https://ethereum.org/developers/docs/nodes-and-clients/)
