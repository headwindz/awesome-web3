---
term: "公钥"
topic: "wallets-transactions"
definition: "公钥让其他人核验对应私钥生成的签名。有些网络还会用公钥生成地址。"
---

社团公布验签公钥后，成员就能自行核对签过名的通知。前提是认准社团的公钥。签名是否有效、公钥属于谁，需要分别查证。

<Verify />

## 公钥和地址有什么关系

在常见以太坊外部账户中，软件按约定从公钥计算出较短的[地址](../address/zh.md)。用户分享地址方便收款，验签程序则利用公钥与签名之间的对应关系检查授权。

地址格式因网络而异。核对一份签名时，还要确认它对应的地址就是此前认可的那个账户。

## 怎样验证版本发布公告

维护者通过项目已有渠道发布公钥，并给版本清单签名。用户用该公钥核验原始清单。若下载页面突然出现一把新公钥，应先通过原先可信的渠道确认更换记录。签名能否说明发布者身份，取决于这把公钥与维护者的对应关系。

## Further reading

- [Ethereum accounts](https://ethereum.org/developers/docs/accounts/)
- [Bitcoin whitepaper](https://bitcoin.org/bitcoin.pdf)
