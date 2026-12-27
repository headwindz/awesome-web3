---
term: "Halving"
topic: "blockchain-basics"
definition: "A Bitcoin halving cuts the subsidy for each new block in half every 210,000 blocks. Miners still collect transaction fees."
---

At Bitcoin [block height](../block-height/en.md) 839,999, a miner could claim up to 6.25 new BTC. One block later, the limit was 3.125 BTC. The fourth halving took effect at height 840,000 in April 2024.

<BlockSubsidy />

## Who enforces the change?

A miner specifies the payout in the first transaction of the block, called the coinbase transaction. Full nodes calculate the maximum subsidy from the height and add the fees paid by transactions in that block. They reject a block that claims more than the sum, even if the proof of work is valid.

The height is predictable. The exact date is harder to predict because individual blocks take varying amounts of time to arrive.

## Reading a miner’s payout

Suppose both blocks included 0.75 BTC in fees. The maximum payout would fall from 7 BTC to 3.875 BTC, a drop of about 44.6%. The subsidy fell by half, but the fee component stayed the same. Coins already in people’s wallets were unaffected.

## Estimating issuance across the boundary

For Bitcoin blocks 839,999 and 840,000 the maximum subsidies were 6.25 and 3.125 BTC. Together they allowed 9.375 new BTC. An analyst who adds both coinbase outputs without subtracting transaction fees also counts bitcoin that users already owned and paid to miners.

## Further reading

- [Bitcoin Core block subsidy implementation](https://github.com/bitcoin/bitcoin/blob/master/src/validation.cpp)
- [Bitcoin mining guide](https://developer.bitcoin.org/devguide/mining.html)
- [Bitcoin halving history by block height](https://bitcoin.org/en/halving)
- [Bitcoin block validation and coinbase rewards](https://developer.bitcoin.org/devguide/block_chain.html)
