---
term: "代币"
topic: "tokens-nfts"
definition: "代币由链上应用发行和记账，持有或转让代币意味着什么，取决于应用规定的权利和用途。"
---

咖啡馆发了十枚电子印章。合约记录谁持有，店家决定集满十枚能否换咖啡。余额能派上什么用场，要看这两套规则。

<Claim />

## 谁定义这十枚印章的用途

发行方可以通过合约规定谁能发放、转让或销毁印章。兑掉咖啡时，系统还得扣减余额，避免同一批印章反复使用。

如果印章在以太坊上转移，手续费通常另用[原生资产](../native-coin-native-asset/zh.md)支付。因此，能兑换咖啡的余额和足够发起交易的余额要分别看。

## 同名余额为什么不能直接相加

两家机构都发行名叫 POINT 的积分，钱包分别收到五十枚和八十枚。商店只接受第一家机构的合约，用户就只能在那里花五十枚。资产看板应先按网络和合约地址或铸币地址分组，再显示名称。

## Further reading

- [ERC-20 standard](https://eips.ethereum.org/EIPS/eip-20)
- [Solana token documentation](https://solana.com/docs/tokens)
