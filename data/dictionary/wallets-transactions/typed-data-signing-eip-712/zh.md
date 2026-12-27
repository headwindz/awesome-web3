---
term: "类型化数据签名"
topic: "wallets-transactions"
definition: "EIP-712 为以太坊消息规定带名称和类型的字段，并注明签名适用的环境，方便钱包展示应用请求的授权内容。"
aliases: ["Typed Data","EIP-712"]
---

钱包把被授权人、金额和截止时间分栏显示。签代币许可时可以把它们连起来读，谁能花多少，以及这份签名最迟何时必须提交。

<PermitClock />

## 为什么签名窗口会显示合约地址

EIP-712 让应用给字段标明名称和类型，并通过域信息说明签名适用的环境。常见字段包括链 ID 和验证合约地址，用来区分不同网络与应用。

遇到[代币签名授权](../token-permit/zh.md)时，即使当前不付手续费，签名也可能在稍后被提交。要按字段核对实际权限，还要看应用怎样防止重复使用。

## 签订单时逐项看什么

订单约定卖出十枚代币，至少换回另一种资产的二十五个单位。签名前核对两种代币的合约、收款人和有效期，再检查签名域里的链 ID 和验证合约是否对应预期市场。应用还要记录已成交订单，避免同一签名重复结算。

## Further reading

- [EIP-712 typed structured data signing](https://eips.ethereum.org/EIPS/eip-712)
- [ERC-2612 signed approval specification](https://eips.ethereum.org/EIPS/eip-2612)
