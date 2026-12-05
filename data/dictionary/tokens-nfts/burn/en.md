---
term: "Burn"
topic: "tokens-nfts"
definition: "Permanently removing tokens from usable supply under the rules of a protocol or token contract."
---

Some contracts destroy units and update total supply. Sending units to an address assumed inaccessible can remove them from practical circulation while leaving the contract’s total supply unchanged.

A burn can be implemented by reducing supply in a [token](../token/en.md) contract or sending units to an address whose key is believed inaccessible. In the latter case, an explorer may still report the original total supply, even though the units are treated as out of circulation.

## What supply change is verifiable

A token contract may implement a burn function that reduces balances and reported total supply. Some projects instead send assets to an address believed to be unspendable, which can leave the contract's total supply field unchanged. The ledger reveals which mechanism actually occurred.

## Why valuation does not follow mechanically

A burn can change reported supply, circulating supply, or future issuance assumptions depending on its design. Market demand and the size of the removed balance also matter. Check whether the burned tokens were previously circulating and whether an administrator retains issuance authority.

## Reading what happened to supply

Suppose a token contract burns 100 units from a holder and reduces reported total supply by 100. Sending 100 units to an address considered unspendable can also be called a burn, but a balance query and the contract's reported total supply may reflect those two actions differently.

## Further reading

- [OpenZeppelin ERC-20 burn extension](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20#ERC20Burnable)
- [ERC-20 total supply](https://eips.ethereum.org/EIPS/eip-20#totalsupply)
