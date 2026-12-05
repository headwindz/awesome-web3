---
term: "未花费交易输出"
topic: "wallets-transactions"
definition: "仍可按其附带规则花费的交易输出。"
aliases: ["UTXO","Unspent Output"]
---

比特币交易完全消耗了选定的产出，为收件人创造了新的产出，并且往往将过剩返回到新的变化产出。总投入与总产出之间的差额即为交易费。钱包通过确定可以满足其支出条件的UTXO来计算可支出余额。

如果钱包用3单位UTXO支付2个单位，它可以为接收者创建一个输出，为自身创建一个改变输出，投入减去产出，支付任何费用。这些产出在后来的[交易](../transaction/zh.md)中可独立使用。

## 改变现有产出

假设比特币钱包控制了一万萨特输出 需要支付6000个座位的500萨特费用交易可以消耗全部输入，为接收者创造6 000秒的输出，并随着变化返回3 500秒。原产出付诸使用，新产出可在自身条件下付诸使用。

## 为什么钱包余额和输入看起来不同

钱包添加可消耗的输出以显示平衡值。其下一个交易可能使用一个大产出或几个小产出。更多的投入会影响交易规模和费用。探索者展示了这些个别投入和产出，因此不应将大量投入误认为支付给受援者的数额。

## 支付一项产出和接受变动

假设一个钱包用一个BTC输出来支付0.3 BTC, 费用是0.001 BTC。交易可产生0.3BTC给收款人的一个输出，0.699BTC给发件人的另一个输出。原始的1 BTC 输出已耗尽。

## How it works

1. **选择输入**: 钱包用的是已有的输出。
2. **创建新输出**: 一个人付钱，另一个人可以还钱。
3. **收费账户**: 输入值减去输出值是交易费。

## Further reading

- [Bitcoin developer guide to transactions](https://developer.bitcoin.org/devguide/transactions.html)
- [Bitcoin developer guide to the block chain](https://developer.bitcoin.org/devguide/block_chain.html)
