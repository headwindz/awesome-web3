---
term: "数字签名"
topic: "wallets-transactions"
definition: "数字签名让别人核验特定消息是否得到了相应密钥的授权，以及签名后的内容有没有变化。"
aliases: ["Signature","Message Signing"]
---

签名指令写着“付给小林 5 元”。改成 50 元，原签名就无法通过新消息的核验。金额也是签名者授权的内容。

<Verify />

## 签名怎样跟消息绑定

钱包把收款人、金额等内容按约定编码，用私钥对相应消息签名。接收方用[公钥](../public-key/zh.md)和原始消息验证，改动内容就会改变核验结果。

签名能说明对应密钥授权了这些内容。签名人是否理解条款、收款地址是否填对，还要在签署前自行确认。

## How it works

1. **编码消息**: 钱包按约定把金额、收款人等内容编码成字节。
2. **签署消息**: 签名设备用私钥生成签名，私钥留在设备内。
3. **核验签名**: 接收方用公钥、消息和签名检查授权。

## 钱包登录怎样避免重复使用旧签名

网站发送带域名、一次性随机数和到期时间的登录消息。服务器按预期账户和原消息验证签名，然后把随机数标为已用。以后再提交同一签名，数学验证可能仍通过，登录请求却已失效。

## Further reading

- [Ethereum transaction structure and lifecycle](https://ethereum.org/developers/docs/transactions/)
- [ERC-2612 signed approval specification](https://eips.ethereum.org/EIPS/eip-2612)
- [ERC-4361 message verification](https://eips.ethereum.org/EIPS/eip-4361)
