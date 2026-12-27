---
term: "可升级合约代理"
topic: "smart-contracts"
definition: "可升级代理让合约沿用原有地址和存储，同时允许获授权的一方更换实际执行的代码。"
aliases: ["Proxy Contract","Upgradeable Contract"]
---

金库修复漏洞后地址没变。代理合约保留存款记录，把调用转给新代码。因此，谁能指定这份新代码就格外关键。

<ProxyLab />

## 升级时什么会留下来

用户调用代理地址，代理借用实现合约的代码处理自己的存储。升级时指向新的实现，用户仍可以和原地址交互。

新版必须正确理解旧数据的排列方式。治理可以设置[时间锁](../../governance/timelock/zh.md)，让用户在切换前查看新代码、升级权限和兼容性说明。

## 升级时为什么要核对字段顺序

假设第一版把余额存进零号槽，占满整槽。第二版改把整槽计数器放在这里，余额移到一号槽。旧数据仍在原处，新代码就会把旧余额当作计数值。升级前要比较两版存储布局，并用有代表性的已有账户演练迁移。

## Further reading

- [ERC-1967 proxy storage slots](https://eips.ethereum.org/EIPS/eip-1967)
- [OpenZeppelin proxy contract documentation](https://docs.openzeppelin.com/contracts/5.x/api/proxy)
