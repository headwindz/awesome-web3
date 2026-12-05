---
term: "贷款价值比"
topic: "defi"
definition: "债务价值除以用于担保该债务的抵押品价值。"
aliases: ["LTV"]
---

一个有500美元债务和1 000美元的抵押品的 拥有50%的LTV。协议可以设定最高借贷额LTV和单独的清算门槛。市场价格和利息随时间变化，协议可对不同形式的抵押品适用不同的风险参数。

有100个单位的债务 和200个单位的抵押价值，LTV是50%。如果抵押价值降至160,债务保持不变，则该比率上升至62.5%,使情况更接近可能的[清算](../liquidation/zh.md)。

## 计算比率

如果一个职位欠了价值600个单位的资产和价值1000美元的抵押品，其目前的LTV是60%。如果抵押品价值跌至800,债务相同，LTV就升至75%,没有再借款。

## 借款限额和清算限额

增加债务的最大LTV可低于清算门槛值。空隙打开后会给位置留点空间多个抵押资产可能有不同的参数，因此在核对实际账户时使用贷款协议的计算法。

## 价格变动时读取比率

如果借款人欠了价值1 000美元的担保金500美元，那么目前该职位的LTV为50%。如果抵押价值跌至800美元，债务保持不变，目前的LTV将升至62.5%。贷款程序还可显示用于开立或增加债务的最大LTV,并单设清算门槛值。

## Further reading

- [Aave borrowing and maximum loan-to-value](https://aave.com/help/borrowing/borrow-tokens)
- [Aave health factor and liquidations](https://aave.com/help/borrowing/liquidations)
