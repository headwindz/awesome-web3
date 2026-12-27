---
term: "状态通道"
topic: "networks-scaling"
definition: "状态通道让参与者在链下签署多次更新，最后用区块链结算，出现争议时也可以上链裁决。"
---

两名玩家每轮结束都签名确认比分。打完十轮，可以用最后认可的比分结算，之前各轮的签名更新留在链下。

<ChannelBalance />

## 怎样防止有人拿旧比分结算

双方给更新编号并保留签名记录。如果有人提交旧比分，另一方可以在争议期内拿出双方签过的更新版本。

[闪电网络](../lightning-network/zh.md)把通道思路用于支付。具体处理旧状态的办法取决于协议，使用前要知道需要保存哪些记录，以及谁负责及时响应。

## 按用量付费怎样结账

顾客为下载服务预存一百个单位，每次下载后双方签署带序号的新状态。第 40 次更新时，双方确认服务方应得 12，合作关闭就按 12 和 88 分账。若有人提交第 35 次记录，另一方要在争议期结束前出示更新的签名状态。

## Further reading

- [Ethereum state channels](https://ethereum.org/developers/docs/scaling/state-channels/)
- [Ethereum scaling](https://ethereum.org/developers/docs/scaling/)
