---
term: "Avalanche 网络"
topic: "networks-scaling"
definition: "Avalanche 由多条区块链组成。其中的 C 链能运行兼容以太坊的合约，并通过反复抽样询问验证者达成共识。"
---

用户在 Avalanche 的 C 链看到 AVAX，切到 P 链却找不到同一笔余额。两条链用的资产同名，账却是分开记的。

<Avax />

## 同一网络里的不同分工

Avalanche 主网络中，C 链支持[以太坊虚拟机](../../smart-contracts/evm-ethereum-virtual-machine/zh.md)，可以运行兼容的智能合约。P 链则负责验证者和质押等事务。

查一笔操作时，先看钱包里选择的是哪条链，再去相应的浏览器找记录。资产名称相同也可能需要专门的跨链转移。

## 怎样在主网络内追踪转账

在 Avalanche 主网络中，C 链执行 EVM 合约，P 链记录验证者相关操作。跨链转移 AVAX 时，源链可能已记下导出，目标链的导入却还没完成。核对准备拿去质押的资金时，要把两条链上的记录对应起来。

## Further reading

- [Avalanche documentation](https://build.avax.network/docs)
- [Avalanche consensus protocols](https://build.avax.network/docs/quick-start/avalanche-consensus)
- [Avalanche C-Chain import and export examples](https://build.avax.network/docs/tooling/avalanche-sdk/client/clients/c-chain-client)
