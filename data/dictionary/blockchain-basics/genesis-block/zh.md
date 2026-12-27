---
term: "创世区块"
topic: "blockchain-basics"
definition: "创世区块是一条链的第一个区块。节点从这个共同的起点核验后续历史。"
---

从任意一个比特币区块沿着父区块一路回查，最终会到达高度 0。新节点事先就知道这里应该是哪一块，因此有了核对历史的起点。

<Parents />

## 第一块由谁认可

普通区块要引用前一块，第一块没有这个条件。软件通过预先约定的起点启动，随后才逐块执行[共识机制](../consensus-mechanism/zh.md)规定的检查。

两个网络即使用相似的软件，只要起点不同，沿途积累的记录就属于两段不同的历史。

## 新节点连对网络了吗

团队搭建私链后，若两台节点查到的转账不同，可以先比较创世区块哈希。哈希不同，说明两边从一开始就走在不同的历史上。即使起点相同，后续升级或分叉也可能让两台节点跟随不同的链头。

## Further reading

- [Bitcoin blockchain guide](https://developer.bitcoin.org/devguide/block_chain.html)
- [Bitcoin Core chain parameters](https://github.com/bitcoin/bitcoin/blob/master/src/kernel/chainparams.cpp)
