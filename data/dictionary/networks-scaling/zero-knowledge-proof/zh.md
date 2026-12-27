---
term: "零知识证明"
topic: "networks-scaling"
definition: "零知识证明让一个人在保密原始证据的同时，向别人证明某个说法成立。"
---

设想你能证明手里的票属于有效票集，又不用公开票号。验票人知道资格检查已通过。具体能隐藏什么，取决于证明的命题和公开输入。

<Ticket />

## 把公开条件和秘密材料分开

验票规则和有效票集合的承诺可以公开。持票人用自己的票据生成证明，让对方核验条件成立，同时隐去票据细节。

要阻止一张票用两次，还得有记录使用状态的机制。[零知识 Rollup](../zk-rollup-validity-rollup/zh.md) 也说明了同一个道理，采用这类证明并不自动隐藏全部交易。

## 怎样既隐藏身份又限制重复领取

领取系统可以要求用户证明自己的凭证属于合格集合，同时证明公开的一次性标识与该凭证和本次活动对应。合约记下用过的标识，就能拒绝重复领取。收款地址若公开，旁人仍可能把领取行为与其他活动关联起来，隐私范围取决于哪些字段会公开。

## Further reading

- [Ethereum zero-knowledge proofs](https://ethereum.org/latest/privacy-apps-on-ethereum/)
- [Ethereum ZK-rollups](https://ethereum.org/developers/docs/scaling/zk-rollups/)
- [Semaphore group membership and double signaling](https://docs.semaphore.pse.dev/V3/faq)
