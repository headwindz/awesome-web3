---
term: "冷钱包"
topic: "wallets-transactions"
definition: "冷钱包把签名密钥留在离线环境里，签好交易后再交给联网设备广播。"
---

离线签名设备放在抽屉里，联网应用却显示刚刚到账。收款和查账都用不到设备签名，等要花这笔钱时才轮到它出场。

<Signer />

## 离线设备怎样完成付款

联网应用准备好收款地址和金额，离线设备展示待签内容，用[私钥](../private-key/zh.md)生成签名。联网端把签过的交易发给网络，全程无需拿到密钥本身。

隔离设备能减少密钥接触联网环境的机会。核对时仍要看签名设备上的地址和金额，因为它也能签下一笔填错的付款。

## 离线签名时核对哪些内容

联网电脑准备付款，再把交易交给离线设备。签名前在可信屏幕上逐项核对收款地址、金额、网络和费用，签完只把已签交易传回去广播。若设备无法清楚显示合约操作，即使密钥始终离线，操作内容也仍未得到核实。

## Further reading

- [Choosing a Bitcoin wallet](https://bitcoin.org/en/choose-your-wallet)
- [Ethereum wallet security and scam prevention](https://ethereum.org/security/)
