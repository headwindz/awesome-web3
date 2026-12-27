---
term: "数据可用性"
topic: "networks-scaling"
definition: "数据可用性指区块或批次发布时，参与者能拿到核验区块或重建 Rollup 状态所需的数据。"
aliases: ["DA"]
---

老师公布全班总分和表格的数字指纹。拿到文件后，你能核对是不是那一份。可要自己重算总分，仍得先拿到每一行数据。

<RowsAvailable />

## 能拿到数据为什么重要

对应到区块链，总分是执行结果，表格里的每一行是交易。独立节点只有拿到必要输入，才能从旧状态出发重算新状态。

以太坊的 [blob](../blob-eip-4844/zh.md) 为这类数据提供专门空间。发布时可供核验和多年后仍能随时下载，是两种不同的需求。

## 长时间离线后怎样恢复

一个 Rollup 节点离线很久后重启，以太坊上还查得到批次承诺，其他节点却可能已经停止提供对应的 Blob。恢复时需要找归档副本，或从合适的后续检查点开始。拿到副本后，可以先按承诺核对内容，再重放交易。

## Further reading

- [Ethereum data availability guide](https://ethereum.org/developers/docs/data-availability/)
- [ZKsync data availability implementation](https://docs.zksync.io/zksync-protocol/rollup/data-availability)
