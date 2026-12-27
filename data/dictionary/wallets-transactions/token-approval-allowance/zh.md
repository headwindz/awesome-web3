---
term: "代币授权与额度"
topic: "wallets-transactions"
definition: "ERC-20 授权规定某个支出方可以代持有人转走多少代币。剩余可用的支出权限叫授权额度。"
aliases: ["Token Approval","Allowance","Spending Cap"]
---

你授权商家最多扣 100 枚代币，商家扣了 30 枚。按常见的 ERC-20 授权规则，商家还剩 70 枚额度。最初授权时并没有转走 100 枚。

<SpendingLimit />

## 授权和扣款怎样分别查

普通 [ERC-20](../../tokens-nfts/erc-20/zh.md) 合约按持有人和支出方这一对地址记录额度。批准额度后，支出方还要调用代扣功能，才会发生实际转移。

后来即使断开网站连接，链上额度也可能仍是 70。核对时要认准网络、代币合约和被授权的地址，再查剩余额度。

## How it works

1. **设定额度**: 持有者授权代币合约为指定支出方记录支出上限。
2. **使用额度**: 支出方可调用代币合约，在限额内从持有者账户转出代币。
3. **更新或撤销**: 持有者可替换原额度，或将额度设为零。

## 断开网站连接为什么还有额度

断开网站只会结束钱包与网站的会话。代币合约仍按所有者和扣款方地址保存额度。撤销交易确认后，要在对应网络读取这对地址的 allowance，核实剩余额度。撤销一个路由的权限不会改变其他扣款方的授权。

## Further reading

- [ERC-20 token standard](https://eips.ethereum.org/EIPS/eip-20)
- [OpenZeppelin ERC-20 allowance and approval reference](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20-approve-address-uint256-)
