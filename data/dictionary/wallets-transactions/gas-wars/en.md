---
term: "Gas Wars"
topic: "wallets-transactions"
definition: "A gas war occurs when many users compete for limited blockspace by bidding up fees, often during a popular launch."
---

A hundred people compete for ten tickets in one block. Paying for faster inclusion may change the order, but it cannot create an eleventh ticket. Late calls can still cost gas.

During a sought-after mint, many transactions may compete for the same [blockspace](../../blockchain-basics/blockspace/en.md). Users can raise their fee offers, and some will still pay fees for transactions that execute after the mint has filled and fail its rules.

<SupplyRace />

## Why demand spikes alter inclusion

A limited sale can attract many transactions in the same window. Users compete for limited block capacity even when the sale will fill after only a few successes. On Ethereum, the base fee responds to usage across blocks, while tips can affect which eligible transactions producers choose for a particular block.

## How fees and sale outcomes diverge

A large fee budget can improve a transaction's chance of prompt inclusion, subject to network and producer behavior. Once the transaction runs, the contract still checks inventory, deadlines, and eligibility. A late purchase attempt can fail after paying for execution. The receipt tells you whether the transaction succeeded, while token balances or logs show what was delivered.

## Why a busy mint can become expensive

A collection opens a limited mint and many people submit transactions at once. Some raise their fee bids to improve their chance of timely inclusion. A transaction included after supply runs out can fail and still cost gas. Demand for block space and competition for the asset both shape the outcome.

## Counting the cost of unsuccessful bids

A sale has ten items left and thirty transactions reach the contract. If twenty revert after using 40,000 gas each at 100 gwei per gas, unsuccessful buyers collectively pay 0.08 ETH. A launch report based only on successful mints leaves out that cost of competing for scarce inventory.

## Further reading

- [Ethereum gas and fees](https://ethereum.org/developers/docs/gas/)
- [EIP-1559 fee market specification](https://eips.ethereum.org/EIPS/eip-1559)
