---
term: "现实世界资产"
topic: "tokens-nfts"
definition: "现实世界资产（RWA）代币代表与链外资产相关的权益，例如债券或房产的份额。"
aliases: ["RWA","Tokenized Real-World Asset"]
---

一枚代币对应一张咖啡仓单。转手后究竟能得到什么？先看代币如何对应仓单，再看仓库凭什么向持单人交货。

<Coffee />

## 链上记录如何对应实物

[智能合约](../../smart-contracts/smart-contract/zh.md)可以更新持有人，仓库则负责保管咖啡。两份记录靠发行条款、登记流程和提货规则接起来。

假如仓单已经作废，代币仍能转手也不意味着仓库会发货。核对时要看库存由谁确认、多久更新，以及发生争议时找谁处理。

## 代币怎样与仓单对账

假设每枚代币对应仓库里一公斤金属。发行方报告库存一万公斤，其中五百公斤却已用于担保另一项权利。只拿一万枚代币与库存总量比较，就会漏掉重复占用。对账要核对带日期的库存记录、未结清的权利和实物交割条款。

## Further reading

- [Ethereum.org guide to real-world assets](https://ethereum.org/real-world-assets/)
- [ERC-7943 real-world asset token interface](https://eips.ethereum.org/EIPS/eip-7943)
