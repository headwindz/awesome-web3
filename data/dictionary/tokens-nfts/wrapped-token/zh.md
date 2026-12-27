---
term: "封装代币"
topic: "tokens-nfts"
definition: "封装代币把原资产表示成另一种合约或网络能使用的形式。它的价值取决于能否按约定换回原资产。"
---

合约只接受 ERC-20 代币。把 2 ETH 包装成 2 WETH，就能通过这个接口使用。解包时，相应的 WETH 退出流通，ETH 返还给你。

<Relay />

## 两枚 WETH 由什么支撑

以常见的以太坊 WETH 合约为例，存入的 ETH 留在合约里，用户拿到对应的代币余额。赎回能力来自合约实际保管的资产和提款规则。

跨链版本还涉及[跨链桥](../../networks-scaling/bridge/zh.md)怎样验证另一条链上的存款。即使两种资产显示同样的简称，背后的保管和赎回路径也可能不同。

## 转给朋友后谁能解包

假设你把其中 0.5 WETH 转给朋友，你还能解包 1.5 WETH，朋友可以解包 0.5 WETH。取回 ETH 的权利跟着代币转移。普通以太坊账户发起解包交易还需要用 ETH 支付 Gas，所以钱包里的 WETH 余额和可用于付费的 ETH 余额要分开看。

## 封装前后怎样记账

用户把手里 1 ETH 中的 0.6 封装为 WETH。忽略手续费后，钱包有 0.4 ETH 和 0.6 WETH。换币合约可以申请 WETH 授权，普通以太坊交易费仍从原生余额扣除。账务工具应把它记为资产形式转换，避免把新出现的 WETH 算成收入。

## Further reading

- [Ethereum on wrapped Ether](https://ethereum.org/what-is-ether/)
- [Ethereum on blockchain bridges](https://ethereum.org/bridges/)
- [Ethereum guide to wrapping and unwrapping ETH](https://ethereum.org/wrapped-eth/)
