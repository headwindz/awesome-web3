---
term: "回滚"
topic: "smart-contracts"
definition: "回滚会撤销失败的合约调用所做的修改。交易一旦被打包，发送者仍要为已消耗的计算资源付费。"
aliases: ["Execution Reverted"]
---

结账程序先把座位标成已售，接着发现扣款失败。整个调用回滚后，尽管程序执行过写入，座位仍然可售。

<FuelBudget />

## 哪些痕迹还留着

整笔以太坊交易执行失败时，调用造成的状态更改会被撤销，已消耗的 Gas 仍可能产生费用。因而余票没变，付款账户却可能少了一点 ETH。

打开[交易回执](../../wallets-transactions/transaction-receipt/zh.md)，先看状态，再看实际用量。如果只有内部调用失败且外层处理了错误，整笔交易也可能成功。

## 优惠券失效，订单还在吗

假设售票合约先调用另一个合约核销优惠券。优惠券过期，核销调用回滚。如果用户已接受原价，售票合约可以捕获这次失败，继续按原价收款。此时整笔交易显示成功，想知道有没有打折，还得查订单金额或购票事件。

## 内部调用失败，外层还能成功吗

分发合约付款时，收款合约拒收。若分发合约捕获失败并记下一笔待领款项，外层交易仍可成功。被拒调用产生的状态变化会撤销，外层记录的待领款却能保留。因此回执成功后还要核对分发合约的账目。

## Further reading

- [EIP-140 REVERT instruction specification](https://eips.ethereum.org/EIPS/eip-140)
- [Ethereum JSON-RPC transaction receipt reference](https://ethereum.org/developers/docs/apis/json-rpc/#eth_gettransactionreceipt)
- [Solidity error handling and external calls](https://docs.soliditylang.org/en/latest/control-structures.html)
