---
term: "账户抽象"
topic: "wallets-transactions"
definition: "账户抽象让钱包用程序规定怎样授权操作、怎样付费。ERC-4337 支持代付手续费、批量执行等功能。"
---

新用户手里没有 ETH 却能转出代币。在 ERC-4337 流程里，赞助方可以通过代付合约承担费用。用户看到零手续费，网络依然有人付费。

<WalletPolicy />

## 签名和付费可以由谁完成

在 ERC-4337 中，用户先授权一份操作请求。[智能合约钱包](../smart-contract-wallet/zh.md)按自己的规则核验授权，打包者把请求装进交易，交给统一入口合约处理。

代付合约可以只赞助指定应用或新用户的第一笔操作。因此，同一个账户下次使用不同功能时，仍可能需要自己支付费用。

## How it works

1. **准备请求**: 钱包生成用户操作并取得授权。
2. **打包提交**: 打包者把多份请求放进一笔交易，提交给入口合约。
3. **核验和执行**: 入口合约协调账户验证、费用支付和操作执行。

## 怎样查一笔代付操作

游戏通过代付合约承担玩家第一步的费用。打包者把这次请求与其他人的请求一起提交给 EntryPoint。外层交易成功时，某个玩家的操作仍可能失败。游戏要按 UserOperation 哈希查该操作自己的成功标记，再更新玩家进度。

## Further reading

- [ERC-4337 specification](https://eips.ethereum.org/EIPS/eip-4337)
- [EIP-7702 delegation specification](https://eips.ethereum.org/EIPS/eip-7702)
- [Ethereum account abstraction](https://ethereum.org/roadmap/account-abstraction/)
