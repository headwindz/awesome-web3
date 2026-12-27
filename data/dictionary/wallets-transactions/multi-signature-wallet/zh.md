---
term: "多签钱包"
topic: "wallets-transactions"
definition: "多签钱包按预设门槛收集授权，例如三位管理人中至少两位同意才能付款。"
---

社团规定三人中至少两人签字才能付款。一人出差，另外两人仍能付账。两人出差，剩下一人就得等。

<SignatureThreshold />

## 为什么三个人要看同一笔请求

签名要对应同一组收款地址、金额和操作。若第二个人把金额改了，原来的同意就不能直接算在新请求上。

在[智能合约钱包](../smart-contract-wallet/zh.md)里，合约可以核对签名人是否在名单内、有没有重复，以及数量是否达标。更换成员也需要相应授权。

## How it works

1. **提议付款**: 一位成员填写收款地址和金额。
2. **收集签名**: 三位成员中至少两位为同一请求签名。
3. **执行付款**: 钱包验证签名人和数量，满足条件后转账。

## 签名人离职怎样交接

三人中两人签名即可付款的金库有一人离职。其余两人可以共同批准替换地址。执行后，从钱包合约读取所有者名单和签名门槛，再测试新的审批流程。仅修改公司通讯录不会改变钱包的签名规则。

## Further reading

- [Safe smart account concepts](https://docs.safe.global/advanced/smart-account-concepts)
- [Ethereum wallets](https://ethereum.org/wallets/)
