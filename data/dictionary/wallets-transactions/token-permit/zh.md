---
term: "代币签名授权"
topic: "wallets-transactions"
definition: "ERC-2612 允许持有人在链下签署代币授权。有人把有效签名提交给代币合约后，链上额度才会更新。"
aliases: ["Permit","ERC-2612","EIP-2612"]
---

离线签好许可后，链上额度没有变化。还得有人把签过的许可提交给代币合约，合约才能记下这笔授权。

<SpendingLimit />

## 截止日期限制哪一步

以 ERC-2612 为例，持有人签署支出方、金额、序号和截止时间。代币合约核验后更新[授权额度](../token-approval-allowance/zh.md)，并推进序号，避免同一份许可重复生效。

截止时间约束许可何时可以提交。若昨天已成功提交，今天签名过期并不自动清除昨天写入的额度。

## 谁能提交，谁能扣款

假设签名允许收银合约扣 30 枚代币。代付手续费的人可以提交这份签名，但签名里写明的支出方仍是收银合约。若收银合约只扣了 20 枚，按普通的有限额度规则，剩余的 10 枚权限可能在签名截止后依然有效。

## How it works

1. **在链下签名**: 持有者对结构化数据签名，其中包括支出方、额度、nonce 和截止时间。
2. **提交到链上**: 提交者在截止时间之前，把签名发送给代币合约。
3. **验证并记账**: 合约检查签名和 nonce，更新额度，并推进 nonce。

## 两份签名授权为何只能用一份

持有人在同一代币合约上给两个扣款方分别签署 ERC-2612 授权，两份序号都是 7。第一份生效后，该持有人的授权序号变为 8。另一份即使没到期也无法使用。排查失败时可以先查代币合约的 nonces 记录。

## Further reading

- [ERC-2612 signed approval specification](https://eips.ethereum.org/EIPS/eip-2612)
- [OpenZeppelin ERC20Permit reference](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20Permit)
