---
term: "拜占庭容错"
topic: "blockchain-basics"
definition: "拜占庭容错指的是，即使部分参与者撒谎或向不同的人发送矛盾消息，只要故障没有超出协议的容忍范围，系统仍能兑现约定的保证。"
---

四人表决，三人签字才通过。任取两个三人组，至少有两人重合。如果最多一人作弊，想让两份互相矛盾的决定都通过，就得有诚实的人也签两次。

<VoteOverlap />

## 为什么重合的两票很关键

诚实参与者遵守同一轮只支持一个结果的约定。上面的例子里，作弊者即使向两边许诺，也凑不出两套互相冲突的有效签名。

这说明了结果如何避免冲突。至于什么时候能收齐签名、达到[最终性](../finality/zh.md)，还取决于消息能否送达，以及多少人在线。

## 七个节点为何需要五票

假设七个副本中最多两个会任意作恶。任取两组各五个副本，至少有三个重合。即使两个异常副本都签了互相矛盾的消息，重合部分仍有一个诚实副本。协议要求诚实副本在同一轮只能认可一个值，这就阻止了两个冲突值同时拿到五票。

## Further reading

- [Practical Byzantine Fault Tolerance](https://pdos.csail.mit.edu/archive/6.824-2009/papers/castro-practicalbft.pdf)
- [NIST Blockchain Technology Overview](https://www.nist.gov/publications/blockchain-technology-overview)
