---
term: "纪元"
topic: "blockchain-basics"
definition: "一个 epoch 把连续的时隙或区块划为一个周期，方便网络定期分配任务、结算奖励。"
---

把以太坊的时隙想成排班表。轮到某人出块时，即使他错过了，时间也照走。所以一个周期结束时，区块数可能少于时隙数。

<SlotClock />

## 为什么要按周期分组

以太坊把连续的时隙编成一组，方便安排[验证者](../validator/zh.md)的任务，汇总各自支持的区块。一个时隙可以理解为一次预定的出块机会。

读统计图时，先看横轴按周期还是按区块编号。前者跟着协议的时钟走，后者只在实际出块后增加。

## 定位漏掉的验证任务

以太坊的时隙从零编号。第 3 个编号对应的周期覆盖时隙 96 至 127，所以时隙 100 属于周期 3。即使时隙 99 无人出块，后续编号也不会前移。运维人员对照任务表查漏签时，要把空时隙也算进去。

## Further reading

- [Ethereum proof of stake](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
- [Ethereum blocks](https://ethereum.org/developers/docs/blocks/)
