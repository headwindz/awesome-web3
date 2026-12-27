---
term: "未花费交易输出"
topic: "wallets-transactions"
definition: "未花费交易输出（UTXO）是之前交易留下的、仍可支配的一笔金额。花费时要用掉整笔输出，多出的部分可以找零。"
aliases: ["UTXO","Unspent Output"]
---

钱包有两笔输出，分别是 4,000 聪和 7,000 聪。支付 9,000 聪并付 500 聪手续费时，两笔一起花掉，找回的 1,500 聪成为你控制的新输出。

<ChangeOutput />

## 为什么余额会拆成好几份

比特币的每笔[交易](../transaction/zh.md)引用旧输出并创建新输出。钱包把自己仍能花费的输出加起来显示为余额。付款时选中的两份都要完整用掉。

核对例子里的账，输入合计 11,000 聪，新输出合计 10,500 聪。两边相差的 500 聪留作手续费，找零则成了下一次可用的输入。

## How it works

1. **选择输入**: 钱包选中 4,000 聪和 7,000 聪两笔输出。
2. **创建输出**: 收款人得到 9,000 聪，付款人找回 1,500 聪。
3. **计算手续费**: 输入合计减去输出合计，差额 500 聪归矿工。

## 为什么余额相同，转账费却不同

一个钱包持有一笔十万聪的输出，另一个持有二十笔各五千聪的输出。要付八万聪并另付手续费，第二个钱包至少要用十七笔输入。在脚本类型相近时，输入越多，交易占用空间越大，同样费率下总手续费也越高。

## Further reading

- [Bitcoin developer guide to transactions](https://developer.bitcoin.org/devguide/transactions.html)
- [Bitcoin developer guide to the block chain](https://developer.bitcoin.org/devguide/block_chain.html)
- [Bitcoin transaction costs](https://developer.bitcoin.org/devguide/payment_processing.html)
