---
term: "代币签名授权"
topic: "wallets-transactions"
definition: "ERC-2612 规定的签名授权，在有人将签名提交到链上后设置 ERC-20 支出额度。"
aliases: ["Permit","ERC-2612","EIP-2612"]
---

代币必须支持 Permit 扩展。持有者签名确认支出方、额度、截止时间和 nonce。nonce 可以防止已经被接受的授权再次使用，签名域则把授权绑定到预期的使用环境。中继者或应用可以提交 Permit 并支付燃料费，实际转账另行消耗额度。

支持 Permit 的代币可以用链下签名授权支出方和额度。中继者可以把签名与兑换一同提交。Permit 在链上执行后，代币的[授权额度](../token-approval-allowance/zh.md)才会变更。

## 先签名，后提交

ERC-2612 的签名数据包含持有者、支出方、额度、nonce 和截止时间。中继者或应用将其提交到链上，代币合约先检查签名和条件，再设定额度。对于支持此扩展的代币，应用由此能把授权与后续操作合并。

## 签名前核对哪些字段

额度赋予指定支出方相应权限。无论通过签名消息还是链上交易授权，都应同样谨慎地检查无限额度。nonce 有助于防止授权被重复使用，截止时间限定可提交的时间。其他 Permit 方案可能采用不同的格式或合约。

## 将授权与兑换放进同一笔交易

代币持有者签署 Permit，指定支出方、额度和截止时间。提交者通过交易把签名发送给代币合约。合约验证后更新额度。有些路由合约可以在同一笔交易里提交 Permit 并完成预期的兑换。

## How it works

1. **在链下签名**: 持有者对结构化数据签名，其中包括支出方、额度、nonce 和截止时间。
2. **提交到链上**: 提交者在截止时间之前，把签名发送给代币合约。
3. **验证并记账**: 合约检查签名和 nonce，更新额度，并推进 nonce。

## Further reading

- [ERC-2612 signed approval specification](https://eips.ethereum.org/EIPS/eip-2612)
- [OpenZeppelin ERC20Permit reference](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20Permit)
