---
term: "节点"
topic: "blockchain-basics"
definition: "节点运行区块链软件，与其他节点交换并核验数据。全节点会独立判断区块是否符合规则。"
---

钱包还显示昨天的余额，朋友却看到了今天的付款。先比较两边的数据源同步到了哪一块。落后的节点可能给出了旧区块上完全正确的余额。

<NodeLag />

## 哪些电脑算节点

运行网络客户端、接收并核验数据的电脑可以充当节点。钱包也可以通过远程接口查询别人运行的节点，所以两款钱包可能共用一个数据源。

在权益证明网络里，[验证者](../validator/zh.md)还要承担签名投票等任务。只想独立核账的人也可以运行节点。

## 历史查询该选哪种节点

年末对账需要查去年最后一个区块里的合约余额。节点即使已经同步并保留区块和全部交易，也可能清理了当时的状态。批量查询几千个账户之前，先用目标区块试查一次，确认服务能提供那一刻的余额。

## Further reading

- [Ethereum nodes and clients](https://ethereum.org/developers/docs/nodes-and-clients/)
- [Ethereum proof of stake](https://ethereum.org/developers/docs/consensus-mechanisms/pos/)
- [Ethereum JSON-RPC block parameters](https://ethereum.org/developers/docs/apis/json-rpc/)
