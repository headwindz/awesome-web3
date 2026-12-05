---
term: "可升级合约代理"
topic: "smart-contracts"
definition: "一种合约架构，其中代理可将调用转发给不同版本的实现合约。"
aliases: ["Proxy Contract","Upgradeable Contract"]
---

典型的代理保留其地址和状态，同时将执行权下放给执行合同。授权升级可以将代理代码定位为替换代码。权力的提升很重要 因为它控制着未来的行为兼容的存储布局有助于更新现有状态。

一个代理可以保留其地址和存储，同时使用可以改变的实施。管理、[时间锁](../../governance/timelock/zh.md)或管理员可以控制升级，新的代码必须正确解释现有的储存。

## 地址可以指向改变逻辑

代理服务器根据确定的模式发出执行请求。许多设计都使用代表电话，所以执行是根据代理人的状态进行的。更新执行程序可以保存已经知道的地址用户，并改变解释其储存数据的代码。

## 谁控制升级

管理者可以是一个签名人、多个用户或治理机制，但有延误。实施过程中还必须保留预期的储存布局。为了评估代理人，检查其目前的执行情况和可以转换的权力。

## 熟悉的地址会如何得到新的行为

代理可保持地址用户的通话并保留其存储余额，同时将执行转交执行合同。经授权的升级表明它有一个新的实施。权限和存储布局很重要，因为更改可以改变同一地址如何解释现有余额。

## Further reading

- [ERC-1967 proxy storage slots](https://eips.ethereum.org/EIPS/eip-1967)
- [OpenZeppelin proxy contract documentation](https://docs.openzeppelin.com/contracts/5.x/api/proxy)
