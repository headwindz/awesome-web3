---
term: "销毁"
topic: "tokens-nfts"
definition: "销毁是让一部分代币永久退出使用。合约的销毁函数可以同时扣减持有人余额和账面总供应量。"
---

某代币起初有 1,000 枚，一周内销毁 100 枚，又增发 150 枚，最后共有 1,050 枚。单看销毁公告判断不了总量的变化方向。

<SupplyChange />

## 销毁记录怎样核对

有些[代币](../token/zh.md)合约提供销毁函数，同时减少持有人余额和总供应量。把币转去一个难以花费的地址，却可能只改变持有人分布。

核对公告时，把操作前后的总量放在一起看，再找同期的增发记录。销毁数量和净供应变化分别回答不同的问题。

## 销毁后总量为何仍会上升

月初总量一百万枚，月内合约销毁四万枚，又铸造七万枚。月末仍有一百零三万枚，净增 3%。统计供应变化时，应对照月初月末两个区块的 totalSupply，再分别核对铸造和销毁记录。

## Further reading

- [OpenZeppelin ERC-20 burn extension](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20Burnable)
- [ERC-20 total supply](https://eips.ethereum.org/EIPS/eip-20#totalsupply)
