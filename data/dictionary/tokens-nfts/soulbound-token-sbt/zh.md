---
term: "灵魂绑定代币"
topic: "tokens-nfts"
definition: "灵魂绑定代币通过限制转让，把凭证等记录绑定到账户。能否撤销或找回取决于具体实现。"
---

学校给毕业生发了不可转让的徽章。毕业生换钱包后，普通转账搬不走这枚徽章，学校得另设恢复或补发流程。

## 怎样让旧证书失效

普通 [NFT](../nft-non-fungible-token/zh.md) 通常允许持有人发起转让。不可转让凭证则可能把撤销和补发权限交给签发方，避免换钱包时出现两张同时有效的证书。

用人单位核对时，还需要确认签发地址属于学校，并检查证书是否仍有效。单有一枚不能转手的徽章无法说明是谁颁发的。

## 遗失账户后怎样补发凭证

学校向毕业生地址发放不可转让的学历凭证。毕业生更换钱包后，学校可以重新核验身份，在规则允许时作废旧证、补发新证。用人单位核验时除了看锁定标记，还要查发行方和撤销状态。

## Further reading

- [ERC-5192 minimal soulbound NFTs](https://eips.ethereum.org/EIPS/eip-5192)
- [ERC-4973 account-bound tokens](https://eips.ethereum.org/EIPS/eip-4973)
