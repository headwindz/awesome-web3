---
term: "链上与链下"
topic: "blockchain-basics"
definition: "通过区块链处理或记录的活动与数据称为链上。发生或保存在该链之外的称为链下。"
aliases: ["Onchain","Offchain","On-chain","Off-chain"]
---

应用程序可计算结果离链并提交哈希、签名或链上证明。Rollup可在二层上执行交易，然后向图层1公布数据或承诺。在这种情况下，从L2的角度和以太坊 L1的处决之外，同样的处决是连锁的。

交易所可以匹配离链数据库中的订单，然后在提取资金时使用[交易](../../wallets-transactions/transaction/zh.md)。保持工作离链可以提高速度或成本，而以后的结算仍然取决于系统如何证明结果。

## 追查证据所在地

假设一个应用程序与其服务器上的订单相符，并用智能合约解决最后的转让。服务器可以快速处理匹配，而任何人都可以检查链条上的传输。交易记录仍可留下原始订单历史，或只能通过经营人进行交易。

## 承诺提供什么

应用程序可在链子上存储摘要，同时将文件本身留在其他地方。一旦你拿到了文件，你就可以收集它，检查它是否与承诺相符。文摘没有把文件还给你可核实性和可用性取决于不同的部件，所以请问每一件证据在哪里可以检索。

## 售票程序保存记录的地方

售票软件可能会在合同中存储所有权 并将售票艺术品保存在网络服务器上链条可以显示票的地址，而服务器则提供图片。如果服务器消失，即使艺术作品无法使用，所有权记录仍然可以存在。

## Further reading

- [Ethereum transaction structure and lifecycle](https://ethereum.org/developers/docs/transactions/)
- [Ethereum optimistic rollup guide](https://ethereum.org/developers/docs/scaling/optimistic-rollups/)
