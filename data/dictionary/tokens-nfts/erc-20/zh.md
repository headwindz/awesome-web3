---
term: "ERC-20 同质化代币标准"
topic: "tokens-nfts"
definition: "ERC-20 为同质化代币规定统一接口，方便钱包和应用查询余额、转账和管理支出授权。"
---

某代币有六位小数，合约返回余额 2500000。钱包把小数点左移六位，显示为 2.5。合约内部仍用最小单位的整数计算。

<SpendingLimit />

## 为什么钱包认识陌生代币

只要合约遵循约定，钱包就能用同样的方法查余额或发起转账。小数位是显示信息，软件还要处理代币没有提供该信息的情况。

直接转账由持有人发起。若应用想代用户扣款，通常还要先取得相应的[代币授权额度](../../wallets-transactions/token-approval-allowance/zh.md)，两者权限不同。

## 收银台怎样确认到账

继续用六位小数的例子。你直接调用 transfer 转出 0.5 枚，传给合约的数量就是 500,000。假设没有扣费，原余额会降到 2,000,000，钱包显示 2 枚。

如果改由收银合约扣款，approve 只给它额度，还得由它调用 transferFrom 完成转移。标准允许转账函数返回 false，收银程序需要检查返回结果，并核对实际到账的代币合约、收款地址和数量。

## 旧代币没有返回值怎么办

有些旧代币完成转账后不会返回布尔值。OpenZeppelin 的 SafeERC20 封装允许成功的代币调用返回空结果，遇到明确的 false 则会回滚。兼容不同的返回方式后，仍要核对到账金额，因为有些代币会从转账额里扣费。

## Further reading

- [ERC-20 standard](https://eips.ethereum.org/EIPS/eip-20)
- [OpenZeppelin ERC-20 implementation](https://docs.openzeppelin.com/contracts/5.x/erc20)
- [OpenZeppelin SafeERC20](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#SafeERC20)
