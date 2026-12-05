---
term: "钓鱼"
topic: "security"
definition: "冒充可信个人、网站或应用，以骗取敏感信息或操作授权。"
---

假冒的钱包客服页面可能索要助记词，仿冒应用也可能要求签名或授予代币支出额度。交出助记词可能泄露派生密钥，签署请求则可能按请求内容授权某种操作。

钓鱼消息可能伪装成钱包客服，把用户引到索要[助记词](../../wallets-transactions/seed-phrase/zh.md)或代币授权的页面。熟悉的标识和措辞容易让人信以为真。实际风险出现在用户泄露敏感信息或签署请求时。

## 仿冒页面怎样索取权限

误导性页面可以模仿品牌，诱导用户签名、连接钱包或输入恢复信息。最关键的是权限何时被交出去。即使关闭了网页，对方仍可能使用已签署的代币授权。

## 怎样独立核验请求

通过已保存的书签或可信文档打开服务。签名前核对钱包显示的域名、账户、合约和操作。怀疑已经暴露时，要区分助记词等恢复资料泄露和授予链上权限，两者需要不同的补救措施。

## 熟悉的界面索要秘密时

假设一条消息声称升级前必须恢复钱包，并链接到外观熟悉的网站。网站要求输入助记词。对方拿到助记词后就可能重建钱包密钥。应该通过自己原先就信任的渠道核实请求是否来自真实服务。

## Further reading

- [Ethereum guide to scam prevention](https://ethereum.org/security/)
- [MetaMask guide to protecting your recovery phrase](https://support.metamask.io/start/learn/what-is-a-secret-recovery-phrase-and-how-to-keep-your-crypto-wallet-secure)
