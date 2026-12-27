---
term: "闪电网络"
topic: "networks-scaling"
definition: "闪电网络通过支付通道路由比特币付款。参与者在链下更新余额，需要时再把结果提交到比特币链上结算。"
---

小林和小周有支付通道，小周和小陈也有。如果沿途余额充足，闪电网络就能借这两段通道让小林付给小陈，省去单独开通道的步骤。

<RouteCapacity />

## 通道里的钱怎么走

闪电网络把[状态通道](../state-channel/zh.md)用于比特币支付。沿途每段通道都要在付款方向上有足够可用余额，彼此关联的付款条件让各段能协调结算。

小周虽然总余额很多，如果能往小陈方向支付的额度不足，这条路径仍然走不通。钱包可能需要另找路径。

## 通道里有钱为何还收不了款

假设通道总额为十万聪，商家一侧有九万聪，对端只有一万聪。要收两万聪，单靠这条通道就不够。若商家先通过它付出一万五千聪，余额向对端移动，就可能腾出足够的收款空间。这里忽略通道储备和路由费。

## Further reading

- [Lightning Network overview](https://lightning.network/)
- [Lightning technical summary](https://lightning.network/lightning-network-technical-summary.pdf)
