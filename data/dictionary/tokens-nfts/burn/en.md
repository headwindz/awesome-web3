---
term: "Burn"
topic: "tokens-nfts"
definition: "Burning permanently removes units from use. A token contract’s burn function can reduce both the holder’s balance and the recorded total supply."
---

A token starts with 1,000 units. Its contract burns 100 and mints 150 in the same week. The final supply is 1,050, so a burn announcement alone cannot tell you the direction of supply.

A burn can be implemented by reducing supply in a [token](../token/en.md) contract or sending units to an address whose key is believed inaccessible. In the latter case, an explorer may still report the original total supply, even though the units are treated as out of circulation.

<SupplyChange />

## What supply change is verifiable

A token contract may implement a burn function that reduces balances and reported total supply. Some projects instead send assets to an address believed to be unspendable, which can leave the contract's total supply field unchanged. The ledger reveals which mechanism actually occurred.

## Why valuation does not follow mechanically

A burn can change reported supply, circulating supply, or future issuance assumptions depending on its design. Market demand and the size of the removed balance also matter. Check whether the burned tokens were previously circulating and whether an administrator retains issuance authority.

## Reading what happened to supply

Suppose a token contract burns 100 units from a holder and reduces reported total supply by 100. Sending 100 units to an address considered unspendable can also be called a burn, but a balance query and the contract's reported total supply may reflect those two actions differently.

## Reconciling burns with net issuance

A token starts the month with one million units. Its contract burns 40,000 and mints 70,000. Closing supply is 1,030,000, a 3% increase. Compare totalSupply at the two boundary blocks and reconcile both event streams before describing the month’s supply change.

## Further reading

- [OpenZeppelin ERC-20 burn extension](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20Burnable)
- [ERC-20 total supply](https://eips.ethereum.org/EIPS/eip-20#totalsupply)
