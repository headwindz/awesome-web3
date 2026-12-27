---
term: "侧链"
topic: "networks-scaling"
definition: "侧链通过跨链桥与另一条链相连，依靠自身的共识机制确认交易。"
---

侧链停止出块，主链依然正常运行。侧链上的新付款仍得等这条链自己的出块者恢复工作。

<Sidechain />

## 资产过桥后由谁保护

侧链按自己的共识规则选出区块。即使它兼容主链的钱包和合约，验收交易的参与者也可能完全不同。

经[跨链桥](../bridge/zh.md)转入资产后，除了侧链本身，还要了解桥怎样确认存款消息，以及侧链暂停时是否仍能办理退出。

## 侧链停摆时主链能做什么

一座桥在以太坊锁仓，收到侧链销毁证明后才放款。如果侧链在销毁之前停止出块，以太坊仍能处理其他转账。原来锁住的资金能否取回，则取决于桥有没有为这类故障设计单独的退出流程。

## Further reading

- [Ethereum sidechains](https://ethereum.org/developers/docs/scaling/sidechains/)
- [Ethereum blockchain bridges](https://ethereum.org/developers/docs/bridges/)
