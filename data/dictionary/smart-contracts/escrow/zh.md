---
term: "第三方托管"
topic: "smart-contracts"
definition: "托管交易先把资产交由第三方或合约保管，再按约定条件放款或退款。智能合约可以自动执行能核实的条件。"
---

买家先把货款交给托管方。包裹一直不到，钱归谁？协议需要约定退款期限，或者规定双方说法不一致时怎么裁决。

<EscrowDeadline />

## 代码怎样知道包裹到了

[智能合约](../smart-contract/zh.md)能检查链上时间和买家的确认签名。现实里的送达情况还得由买家、物流服务或仲裁人提供信息。

读托管条款时可以沿三条路径分别推演，正常签收、无人回应和双方争议。每条路径都应能找出由谁决定放款或退款。

## 买家不确认收货怎么办

设计师交付文件后，客户对质量有异议。合约可以核验文件摘要，质量仍需人判断。双方可以事先指定评审人，并约定超时后退款、放款还是转交仲裁。若没有这样的处理路径，资金可能一直卡在等待另一方签名的状态。

## Further reading

- [Solidity simple purchase example](https://docs.soliditylang.org/en/latest/solidity-by-example.html#safe-remote-purchase)
- [Ethereum oracles](https://ethereum.org/developers/docs/oracles/)
