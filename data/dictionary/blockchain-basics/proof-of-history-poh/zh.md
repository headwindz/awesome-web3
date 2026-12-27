---
term: "历史证明"
topic: "blockchain-basics"
definition: "Solana 的历史证明用一串可核验的计算结果标记事件的先后顺序，为验证者达成共识提供共同的时钟。"
---

两条消息显示的时间相同，在 Solana 的序列里却有先后。验证者可以核对记录顺序，至于两个人谁先按下发送键，单凭序列看不出来。

<Sequence />

## 如何核对先后

Solana 用一串前后依赖的计算结果记录进度。把消息放入序列后，[验证者](../validator/zh.md)就能核对它在记录中的位置。

不同节点仍可能收到不同的候选历史。记录顺序提供时间线，投票和共识规则决定大家采用哪一条。

## 如何解读事件顺序

假设领导节点先把一笔挂单写入序列，稍后又写入撤单请求。验证者可以重算中间的步骤，核对记录里的先后关系。交易所若要判断撤单前是否已经成交，还得查网络认可的交易历史和交易程序的执行结果。

## Further reading

- [Solana whitepaper](https://solana.com/solana-whitepaper.pdf)
- [Solana on Tower BFT and the Proof of History clock](https://solana.com/news/tower-bft--solana-s-high-performance-implementation-of-pbft)
