---
term: "Plasma 扩容方案"
topic: "networks-scaling"
definition: "Plasma 是一种扩容方案，把交易数据留在子链上，用户可以凭自己保存的证据回到主链申请取款。"
---

假如运营方突然停止提供付款记录，在 Plasma 系统里，你上次保存的证据就可能成为向基础链申请退出的关键。

<ExitLab />

## 退出为什么需要凭证

Plasma 把许多交易留在子链处理，只定期向基础链提交简短承诺。基础链能核对用户拿出的材料，却未必拥有完整交易历史。

这让[数据可用性](../data-availability/zh.md)直接影响退出体验。不同设计要求保留的凭证和提出异议的时限各不相同。

## 退出时要拿出哪些记录

在基于 UTXO 的 Plasma 设计里，用户要保留创建输出的交易及其收录证明。退出时指明这笔输出，其他人可以在挑战期内出示后来花掉它的记录。因此，即使余额显示正常，钱包仍需保存历史并监控退出请求。

## Further reading

- [Ethereum Plasma chains](https://ethereum.org/developers/docs/scaling/plasma/)
- [Ethereum data availability](https://ethereum.org/developers/docs/data-availability/)
