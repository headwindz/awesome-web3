---
term: "钱包"
topic: "wallets-transactions"
definition: "加密钱包帮助你管理账户、查看余额和授权交易。资产归属记录保存在区块链上。"
---

恢复账户后，两个钱包应用各显示 3 ETH。你总共仍然只有 3 ETH，因为两边读的是同一网络上的同一个地址。

<WalletView />

## 查看和支配有什么区别

知道地址就能读取许多公开余额。真正花钱时，普通账户需要相应密钥签名，[智能合约钱包](../smart-contract-wallet/zh.md)则会按预设规则检查签名人和权限。

因此，换手机时要弄清恢复的是只读地址、签名密钥，还是合约要求的授权方式。看到余额只是恢复过程的一部分。

## 观察钱包为什么能查余额却不能付款

会计把公开地址导入观察钱包，就能查询交易历史，并准备一笔待审核的未签名付款。广播前，还需要有权限的人在另一台设备上签名。这样财务人员无须持有金库的签名凭据，也能完成日常对账。

## Further reading

- [Ethereum wallets](https://ethereum.org/wallets/)
- [Ethereum accounts](https://ethereum.org/developers/docs/accounts/)
