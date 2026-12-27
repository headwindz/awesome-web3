---
term: "非托管钱包"
topic: "wallets-transactions"
definition: "非托管钱包由用户掌握交易授权的决定权。能否恢复访问取决于用户保管的密钥或事先设置的恢复规则。"
---

钱包公司关停了。有兼容备份的用户仍能通过其他应用授权付款，因为每笔转账原本就无须这家公司的服务器批准。

<WalletView />

## 恢复能力掌握在谁手里

常见个人钱包通过[助记词](../seed-phrase/zh.md)恢复密钥。也有账户把恢复条件写进合约，要求几位预先指定的人共同确认。

判断是否自托管，可以分别问谁能独自转走资产、谁能恢复账户、服务商停止运营后还剩什么途径。仅凭是否需要登录很难判断。

## 钱包服务商停运会怎样

手机钱包可能只用一家公司的接口查余额，签名则在本地完成。接口停运会让余额暂时看不见，账户控制权却未必改变。要判断能否独立使用，可以核对兼容客户端能否定位同一公开地址，并通过其他服务广播交易。合约账户还可能依赖恢复或中继服务。

## Further reading

- [Ethereum wallets](https://ethereum.org/wallets/)
- [Safe smart account concepts](https://docs.safe.global/advanced/smart-account-concepts)
