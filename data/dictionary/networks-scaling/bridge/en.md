---
term: "Bridge"
topic: "networks-scaling"
definition: "A bridge lets an action on one blockchain trigger a corresponding action on another, such as releasing tokens to a recipient."
---

A deposit is confirmed on chain A, but the balance on B is unchanged. Look for a second record showing that B accepted the message and released or issued the asset.

One bridge design locks an asset on its original chain and issues a [wrapped token](../../tokens-nfts/wrapped-token/en.md) on the destination. Users can later return the representation to release the locked asset. The security question is who or what verifies those instructions across the two chains.

<Relay />

## How a transfer creates a destination balance

In one common design, a source contract locks an asset, then a destination contract issues a corresponding representation after it accepts evidence of the deposit. Some paths burn an existing representation or pay out from a liquidity reserve instead. Trace both halves to see what backs the destination token.

## Where the trust decision happens

The destination contract needs a reason to accept a claim about the source chain. It may rely on a light client, a proof, or signatures from a group. Withdrawals can also have waiting periods. Identify who can authorize a release and which contract records the claim.

## Tracking both sides of a move

In one bridge design, Alice locks a token on chain A and receives a representation on chain B after the bridge verifies the deposit. Coming back burns the representation and releases the original under the bridge rules. Other bridges can release existing liquidity on the destination instead, with different trust assumptions.

## How it works

1. **Lock the original**: A source-chain contract or custodian escrows the asset.
2. **Verify the deposit**: The destination chain accepts evidence under the bridge rules.
3. **Issue the representation**: The destination creates units backed by that deposit.

## Reconciling locked and issued balances

A lock-and-mint bridge holds 1,000 source tokens and has issued 980 representations. One pending deposit for 20 could explain the difference. Match deposits and releases against mint and burn messages at comparable settlement points before counting a discrepancy. Fees or multiple destination chains can also change the totals.

## Further reading

- [Ethereum blockchain bridges](https://ethereum.org/developers/docs/bridges/)
- [Chainlink Cross-Chain Interoperability Protocol](https://docs.chain.link/ccip)
