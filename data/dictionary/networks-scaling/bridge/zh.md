---
term: "跨链桥"
topic: "networks-scaling"
definition: "跨链桥让一条链上的操作在另一条链上触发对应动作，例如向收款人释放代币。"
---

A 链存入已经确认，B 链余额却没变。接下来要找第二条记录，看 B 链是否已接受消息并释放或铸造资产。

<Relay />

## 第二条链凭什么放款

一种常见做法是先把原资产锁住，再把锁定消息传到目标链。目标链按桥的验证规则验收后，发出对应的[封装代币](../../tokens-nfts/wrapped-token/zh.md)。

要解释迟迟没到账的原因，可以分别查看源链确认、消息传递和目标链执行。每一步都有自己的等待条件和失败方式。

## How it works

1. **锁定资产**: 源链合约接收并保管原资产。
2. **核验消息**: 目标链合约按桥的规则核验存款凭证。
3. **铸造代币**: 目标链给收款人发放对应的封装代币。

## 锁仓量怎样与发行量对上

一座锁定后铸币的桥保管着一千枚原币，目标链发行了九百八十枚映射币。一笔尚在途中的二十枚存款就可能解释差额。对账时要选相近的结算进度，逐笔匹配存入与铸造、销毁与释放，还要考虑手续费和其他目标链。

## Further reading

- [Ethereum blockchain bridges](https://ethereum.org/developers/docs/bridges/)
- [Chainlink Cross-Chain Interoperability Protocol](https://docs.chain.link/ccip)
