---
term: "事件日志"
topic: "smart-contracts"
definition: "事件日志是合约执行时发出的记录。应用可以读取交易回执中的日志，追踪代币转账等活动。"
aliases: ["Transaction Log"]
---

门票转手两次，向合约查询当前持有人只能得到一个名字。查看两条转让日志，还能找出中间经手的人。

<TicketHistory />

## 应用怎样还原历史

合约执行时可以主动记录事件。应用用[合约接口](../abi-application-binary-interface/zh.md)解读事件名、原持有人、新持有人和票号，再按区块及日志顺序排列。

检索时要限定网络和发出日志的合约地址。只按事件名查，可能把其他票务合约发出的同名记录也算进来。

## 一笔交易里的多条日志怎样区分

一笔批量付款让同一个代币合约发出三条 Transfer 事件。数据库若只用交易哈希作键，三条记录会互相覆盖。还要加上日志序号和网络标识，并保留区块哈希，以便发生重组时撤回失效记录。

## Further reading

- [Ethereum JSON-RPC transaction receipt reference](https://ethereum.org/developers/docs/apis/json-rpc/#eth_gettransactionreceipt)
- [Solidity ABI specification](https://docs.soliditylang.org/en/latest/abi-spec.html)
