---
term: "量子计算"
topic: "security"
definition: "量子计算机利用量子态处理信息。区块链开发者正在研究如何迁移到能应对未来量子计算风险的签名标准。"
---

新闻标题写着量子比特数量，钱包用户关心的却是签名系统是否安全。要把这两件事联系起来，还得看机器在出现误差时能否可靠地完成计算。

## 钱包升级牵涉哪些人

钱包用[数字签名](../../wallets-transactions/digital-signature/zh.md)表达授权，节点用共同规则检查授权。若网络引入新的签名格式，钱包要能生成，节点也要能识别。

老账户如何迁移、硬件钱包何时支持、用户离线期间怎么办，都需要具体安排。读相关消息时，先分清研究提议、测试实现和网络正式启用三个阶段。

## 钱包迁移要测哪些环节

量子处理器对量子比特执行操作，改变测量时得到各种结果的概率。钱包团队准备采用标准化的后量子签名时，可以先在测试网验证兼容性。硬件设备要能签名，中继要能传递更大的消息，节点还要按同一版本的规则完成验证。

## Further reading

- [NIST post-quantum cryptography project](https://csrc.nist.gov/projects/post-quantum-cryptography)
- [Ethereum roadmap for post-quantum security](https://ethereum.org/roadmap/future-proofing/)
