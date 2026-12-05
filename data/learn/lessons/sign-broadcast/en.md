---
title: Signing and broadcasting
objectives:
  - 'Interpret recipient, value, data, and nonce'
  - Distinguish signing from broadcasting
  - Explain replacement with the same nonce
---

A transaction has a life before the ledger changes. Trace the authorization, delivery, and execution boundaries.

## Build an exact request

For a simple Ethereum account, a transaction describes a destination, value, nonce, fee settings, and possibly input data. The destination may be a person’s account or a contract. Input data can instruct a contract to perform an action. A transaction that sends zero ETH can still make an important contract call. The visible ETH value alone does not describe all possible effects.

## Sign before delivery

The wallet prepares a defined representation and asks the signer to authorize it. A hardware signer can keep private key operations separate from the browsing device. Signing produces evidence that a verifier can check; it does not require sending the secret to the network. If the user never broadcasts the transaction, this authorization alone does not change the chain’s account balances.

## Broadcast to a node, then propagate

A wallet commonly sends the signed request through an RPC provider. Nodes can validate and relay it to peers. Their pending pools are local views, not one universal queue. A provider can reject, delay, or fail to relay a request. Seeing a transaction hash can identify a request without proving that it was included or that its intended operation succeeded.

## Nonce creates an account sequence

In this simplified account model, the next accepted transaction consumes the next nonce. Two competing transactions with the same account nonce cannot both execute in the same canonical history. A replacement may change fees or destination while retaining that nonce, subject to node policies. A “cancel” is usually another competing request, not a command that deletes the original from every participant.

## Delivery is not a service guarantee

A valid transaction can wait if its fees are unsuitable, an earlier nonce is missing, or producers do not include it. Private delivery paths can change who observes the request before inclusion. Neither a public nor private route guarantees immediate settlement. Read the final receipt and resulting state rather than treating a wallet’s sending animation as completion.

```learn-demo
### From unsigned intent to an included request

Ethereum-style account sequence. Delivery and replacement policies vary between providers.

- Request
- Signer
- Network queue
- Account nonce

### Prepare | Assemble an unsigned draft

The request is editable; no signer has authorized it yet.

Draft

- Bob · 0.25 ETH
- Not authorized
- Not seen
- Next: 7

### Sign | Authorize the exact fields

The signer creates authorization for nonce 7. Account state remains unchanged.

Signed

- Bob · 0.25 ETH
- Signature ready
- Not seen
- Next: 7

### Relay | A node receives and relays it

The request becomes visible to some pending pools. Receipt is not execution.

Broadcast

- Signed request
- Key stays local
- Pending locally
- Next: 7

### Include | Execute in an accepted block

Successful inclusion consumes nonce 7. The account’s next nonce becomes 8.

Included

- Executed once
- Signature checked
- Included
- Next: 8
```

```learn-quiz
### What does signing alone change?

- It finalizes the transfer.
- It creates authorization for defined fields.
- It sends the private key to validators.

Delivery and execution are later boundaries.

### Two requests use the same account nonce. Can both execute in one accepted history?

- Yes, if both have high fees.
- No, under this account sequence model.
- Yes, if both are shown in a wallet.

One accepted use consumes that nonce.

### Does zero ETH value imply no asset effect?

- No. Contract data can request token transfers or other actions.
- Yes, every zero-value transaction is harmless.
- Only if the sender is new.

Read the call, not just the native value.
```

## Takeaway

Intent, signature, relay, inclusion, and result are distinct evidence milestones.

## Apply it

A wallet displays a hash but an explorer cannot find it. Give two plausible explanations without assuming the funds moved.
