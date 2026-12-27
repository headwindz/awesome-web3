---
term: "智能合约审计"
topic: "security"
definition: "智能合约审计检查特定版本的代码是否存在安全问题。审计结论受检查范围和前提条件限制。"
---

审计报告标出了代码版本，应用后来又升级了。想知道哪些结论仍适用，得把受审版本和现在处理存款的代码对照起来。

<ProxyLab />

## 怎样读一条审计发现

先看问题在什么条件下发生，影响哪些功能，再看项目方提交的修复是否经过复查。报告标记已修复，也要确认修复版本已经上线。

使用[可升级合约代理](../../smart-contracts/upgradeable-contract-proxy/zh.md)的应用可以在地址不变时更换代码。核对版本之外，还要看报告是否包含升级权限和外部依赖。

## 怎样把审计报告对应到线上合约

报告写明审计的代码提交版本，又列出后续版本中的修复。先查审计方是否复核了修复，再核对构建设置和实际部署的实现。若使用代理，还要记录核查当时的实现地址。一次升级就可能改变用户实际调用的代码。

## Further reading

- [Ethereum smart contract security](https://ethereum.org/developers/docs/smart-contracts/security/)
- [OWASP Smart Contract Security Verification Standard](https://owasp.org/www-project-smart-contract-security-verification-standard/)
