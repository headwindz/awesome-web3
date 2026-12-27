---
term: "挖矿"
topic: "blockchain-basics"
definition: "挖矿就是不断尝试不同的区块头，直到哈希值满足网络规定的目标。其他节点可以迅速核验结果。"
---

两名矿工面对同一批待处理付款，也能各自尝试。只要调整候选区块里的某些细节，就能得到新的一批候选结果。

<MiningShare />

## 一次尝试在算什么

矿工对区块头计算哈希，把结果当成一个数，与网络规定的目标比较。结果足够小，就得到可供其他节点核验的[工作量证明](../proof-of-work-pow/zh.md)。

每次尝试的结果事先难以预测。设备每秒能多试几次，长期找到区块的机会就相应增加。

## 矿池为何频繁收到有效份额

矿池降低内部提交门槛，让矿机在两次出块之间也能证明自己做了多少工作。假设平均每千份里有一份达到全网目标，五千份对应的预期产出就是五块。即使有一段时间没挖到块，矿池仍可据此计算各台矿机的贡献。

## Further reading

- [Bitcoin mining guide](https://developer.bitcoin.org/devguide/mining.html)
- [Bitcoin whitepaper](https://bitcoin.org/bitcoin.pdf)
