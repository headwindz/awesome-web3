---
term: "智能合约钱包"
topic: "wallets-transactions"
definition: "智能合约钱包用代码判断哪些操作可以执行，因此能设置支出限额，或让可信联系人协助恢复账户。"
---

家庭钱包买菜只需一人签名，大额付款需要两人。合约每次都能先看金额，再按相应规则检查签名。

<WalletPolicy />

## 账户怎样执行自己的规则

钱包把收款人、金额和签名交给合约。合约读取预设的限额与成员名单，核验授权后才继续付款。还可以约定设备遗失时怎样更换签名人。

[账户抽象](../account-abstraction-erc-4337/zh.md)提供了提交和处理这类操作的一种方式。不同钱包支持的限额、恢复和代付功能要逐项确认。

## 怎样限制游戏会话的权限

钱包可以授权一把临时会话密钥，在午夜前调用游戏的移动函数。每次请求都由钱包核对目标、函数和有效期。即使在同一款游戏里，购买道具也可能需要所有者另行签名。开启自动操作前，要看清会话允许哪些调用。

## Further reading

- [Safe smart account concepts](https://docs.safe.global/advanced/smart-account-concepts)
- [Ethereum account abstraction](https://ethereum.org/roadmap/account-abstraction/)
- [ERC-4337 session keys and delegation](https://docs.erc4337.io/smart-accounts/session-keys-and-delegation.html)
