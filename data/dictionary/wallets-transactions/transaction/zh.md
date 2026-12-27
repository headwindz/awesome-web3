---
term: "交易"
topic: "wallets-transactions"
definition: "交易是向区块链提交的已授权操作请求，例如转账或调用合约。"
aliases: ["Tx"]
---

钱包刚广播请求就显示“已发送”。想知道预期的变动是否发生，还得追到打包这笔请求的区块，查看执行结果。

<Receipt />

## 一笔请求经过哪些阶段

钱包准备收款人和金额，取得[数字签名](../digital-signature/zh.md)后广播。节点接收并转发，出块者选择交易，其他节点按规则核验执行结果。

交易哈希可以帮助定位请求。已入块说明它被处理过，执行成功和收款人确实得到预期资产还要结合状态及转移记录核对。

## How it works

1. **授权**: 钱包生成交易并取得签名。
2. **广播**: 节点接收交易并向其他节点转发。
3. **打包**: 出块者将交易加入区块，以太坊回执记录执行结果。
4. **确认**: 收款方按所在网络的规则检查确认进度。

## 一张账单怎样跟踪到结算

收银系统在钱包签名前先创建账单，把广播后的交易编号记作一次付款尝试，再按链上实际结果核对资产、收款人和金额。若第一笔交易被替换，新交易仍能付清原账单。发货时应按账单号去重，避免寄出两次。

## Further reading

- [Bitcoin developer guide to transactions](https://developer.bitcoin.org/devguide/transactions.html)
- [Ethereum transaction structure and lifecycle](https://ethereum.org/developers/docs/transactions/)
