---
term: "密码学"
topic: "blockchain-basics"
definition: "密码学用数学方法保护信息。区块链用数字签名核对授权，用哈希检查记录是否被改动。"
---

公开的付款记录可以让人看清金额，也能让陌生人核验签名。即使消息人人可读，密码学依然能帮人判断它是否经过授权。

<Verify />

## 公开账本怎样验真

把交易内容算成一段固定长度的[哈希](../hash/zh.md)，就有了便于比对的指纹。签名则把授权和消息内容联系起来，金额改动后原签名就无法通过核验。

加密处理的是谁能读到内容。签名、哈希和加密解决不同问题，看到签名有效仍然要自行核对收款方。

## 核验钱包安装包

开发者给一份安装包摘要清单签名。用户先从可信渠道取得开发者的验证公钥，核验清单签名，再计算下载文件的摘要，与对应系统的那一行比对。这样能核对发布来源和文件完整性，程序本身仍可能有缺陷。

## Further reading

- [NIST Secure Hash Standard](https://csrc.nist.gov/pubs/fips/180-4/upd1/final)
- [NIST Digital Signature Standard](https://csrc.nist.gov/pubs/fips/186-5/final)
