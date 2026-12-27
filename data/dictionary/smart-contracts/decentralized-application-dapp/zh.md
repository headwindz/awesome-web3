---
term: "去中心化应用"
topic: "smart-contracts"
definition: "去中心化应用（dapp）把部分逻辑交给智能合约执行，多个界面可以读写同一份链上状态。"
---

投票进行到一半，网站打不开了。如果合约允许直接投票，换个界面仍能提交。网页和表决规则依赖的是不同的系统。

<VoteView />

## 界面负责什么，合约负责什么

网页把你的选择组装成请求，钱包请求授权，[智能合约](../smart-contract/zh.md)根据投票资格、时间和已有记录判断这一票是否有效。

投票规则即使公开，展示提案文字的网站、存储图片的服务也可能独立失效。判断应用能否继续使用，要逐项查看这些依赖。

## 交易成功后看板为何没更新

投票交易成功后，应用看板仍显示零票。可以先按回执里的区块直接查询合约票数，再看应用的索引服务处理到了哪个区块。若索引仍在追赶，重复提交只会多花手续费，无法让看板更快更新。

## Further reading

- [Ethereum introduction to dapps](https://ethereum.org/developers/docs/dapps/)
- [Ethereum smart contracts](https://ethereum.org/developers/docs/smart-contracts/)
