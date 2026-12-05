---
term: "智能合约审计"
topic: "security"
definition: "在约定范围内检查智能合约代码及其运行假设，以发现安全薄弱点。"
---

审计报告列出了审查人员评价和解释调查结果及其状况的内容。经过审计的版本很重要，因为以后的部署或升级可以运行原审查范围之外的代码。

审计报告适用于说明的代码版本和范围。[可升级合约代理](../../smart-contracts/upgradeable-contract-proxy/zh.md)号之后可以运行不同的代码，整合或行政管理配置可能改变部署的系统的风险，即使在审查员完成后也是如此。

## 报告的内容

审计通常确定来源版本、审查的构成部分以及关于外部依赖性的假设。调查结果说明了在这一范围内观察到的问题。对一个合同版本的审查无法确定以后的代码、改变的配置或关联的合同是否具有相同的属性。

## 将报告与部署联系起来

将已审计版本与已部署的字节码或已核实的执行情况进行比较。检查哪些调查结果得到处理，以及谁可以更新系统。审计是测试、监测和操作控制的一种投入，特别是对行为可以改变的系统而言。

## 范围边界实例

报告可以审查核心贷款合同，同时将象征性的整合、治理部署或业务关键管理排除在所述范围之外。如果问题在于外部价格投入能否停止更新，则特别寻求关于这种整合的发现或说明。

## 在部署合同之外阅读审计报告

假设贷款协议 共享审计。寻找承诺书和审计员审查的合同，然后检查所部署的版本是否吻合。报告说明了当时的范围和调查结果。升级、新的神谕或更改的许可可以改变风险。

## Further reading

- [Ethereum smart contract security](https://ethereum.org/developers/docs/smart-contracts/security/)
- [OWASP Smart Contract Security Verification Standard](https://owasp.org/www-project-smart-contract-security-verification-standard/)
