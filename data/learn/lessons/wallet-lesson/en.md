---
title: What does a wallet actually hold?
sectionNames:
  - The mental model
  - Keys and recovery
  - Follow a payment
  - Who is in control?
  - Inspect a permission
  - When things go wrong
  - Accounts across networks
  - Check and connect
---

## 1. Your wallet is a window and a way to act.

Start with three separate things: the interface you use, the authority to sign, and the record the network maintains.

Imagine Alice sees **2 ETH** in an app. That screen is a view of an account on a particular network. The coins are not files sitting inside her phone. To understand ownership, ask a second question: **who can authorize a change to that account?**

<!-- experiment -->

### What you will be able to explain

- Why deleting an app does not delete an account’s balance.
- Why knowing an address does not grant control.
- How a signed request becomes a recorded transaction.
- How custody and recovery arrangements change your options.
- Why connecting, signing, and spending are different actions.

### The example we will follow

Alice controls a simple Ethereum account with a private key. She wants to send Bob 0.25 ETH. We will follow that request, then change the assumptions.

Later sections introduce hardware signers, smart accounts, custodians, and other networks. Those differences matter.

> **The question to keep asking:** What is just a view, what grants authority, and what actually changes the network’s state?

<!-- source -->
Source notes: [Ethereum wallets ↗](https://ethereum.org/wallets/)[Ethereum accounts ↗](https://ethereum.org/developers/docs/accounts/)<br>Examples are simplified and labeled for their account model. Sources checked December 1, 2026.

## 2. An address, a password, and a recovery phrase do different jobs.

The word “wallet” hides several layers. Separating them makes recovery and security much easier to reason about.

| Item | What it does | What it does not do |
| --- | --- | --- |
| Public address | Identifies an account on a network. Lets others send assets or inspect public activity. | It does not, by itself, authorize spending. Public also means activity can be linked. |
| Private key | Creates signatures for a key-controlled account. | It is not a password a support agent can reset. |
| Recovery phrase | Can recreate derived signing keys in a compatible, phrase-based wallet setup. | It does not automatically cover separately imported accounts or every account model. |
| App password | In a local phrase-based setup, unlocks the app’s encrypted key storage on that device. | It does not replace a lost recovery backup. |

<!-- experiment -->

### Why the wallet brand is not the account

Two compatible interfaces can access the same account when they use the same required recovery material and derivation settings. An empty-looking portfolio after import can be a network or account-selection issue. Creating a brand-new wallet produces different control material and will not recover the old account.

<details>
<summary>What can make “the same phrase” insufficient?</summary>

An additional seed passphrase, a different derivation path, or a separately imported private key can change which account is recovered. Smart accounts may instead use passkeys, guardians, multiple signers, or a provider-specific recovery flow. Learn your actual setup rather than assuming every wallet uses twelve words.

</details>

> **A practical distinction:** Changing a local app password does not change the onchain signing key. If the key or recovery phrase is exposed, a new password alone does not remove that authority.

<!-- source -->
Source notes: [MetaMask recovery models ↗](https://support.metamask.com/start/user-guide-secret-recovery-phrase-password-and-private-keys/)[Ethereum security ↗](https://ethereum.org/security/)<br>Examples are simplified and labeled for their account model. Sources checked December 1, 2026.

## Follow a payment

Watch one signed request become a recorded transfer. The key stays private.

<!-- experiment -->

### What the fee pays for

For this plain transfer between simple accounts, assume 21,000 gas. The fee in the simulation is gas used multiplied by an illustrative effective price. On Ethereum, the base-fee part is burned and the priority-fee part goes to the block proposer. Bob receives only the amount Alice chose to transfer.

Real wallets usually show a maximum fee budget. The amount actually paid depends on gas used and the effective gas price, within those limits. Contract calls can use much more gas than this example.

### What if a transaction fails?

An invalid request can be rejected before inclusion. A contract call that is included but reverts can still consume gas even though its intended state changes are undone. “Failed” therefore does not always mean “free.” Our insufficient-balance example is blocked before signing.

<details>
<summary>Can a pending request be cancelled?</summary>

Some wallets attempt a replacement using the same nonce and different fee settings. This is a race with inclusion, not a guaranteed undo. Once a transfer is successfully recorded and finalized, a replacement cannot reverse it.

</details>

> **Explain it back:** The signature authorizes the request. The network decides whether and when it is recorded. Finality is a later settlement milestone.

<!-- source -->
Source notes: [Ethereum transactions ↗](https://ethereum.org/developers/docs/transactions/)<br>Examples are simplified and labeled for their account model. Sources checked December 1, 2026.

## 4. “Who can sign?” is more useful than “which wallet?”

Compare four arrangements. A phone app, a hardware device, an account model, and a custody relationship describe different dimensions.

You might use a software interface with a hardware signer. A smart account might accept signatures from that same device. A custodian might also use hardware internally. These labels can overlap; the important questions are **who has authority, how it is recovered, and which dependencies remain.**

<!-- experiment -->

### Ownership and recoverability are separate questions

A service may offer a familiar password reset because it controls access through its own systems. A basic self-custody account has no equivalent universal reset button. A smart account can add recovery conditions, but those conditions introduce their own trust and security assumptions.

When comparing options, identify who can initiate a withdrawal, who can change signers, and what happens if your device or a provider becomes unavailable.

<!-- source -->
Source notes: [Ethereum wallets ↗](https://ethereum.org/wallets/)[Ethereum accounts ↗](https://ethereum.org/developers/docs/accounts/)[MetaMask recovery models ↗](https://support.metamask.com/start/user-guide-secret-recovery-phrase-password-and-private-keys/)<br>Examples are simplified and labeled for their account model. Sources checked December 1, 2026.

## 5. Read the permission, not just the button label.

“Connect,” “sign,” and “approve” can have very different consequences. Inspect four requests and see what each one authorizes.

<!-- experiment -->

### A signature can carry authority without a visible fee

Gas is paid for onchain execution. A message can be signed away from the chain, then submitted by somebody else. Some signed messages simply authenticate a login; some grant a spending permission. “No gas” describes a payment detail, not a safety guarantee.

### Disconnecting is different from revoking

Removing a site connection in the wallet does not automatically remove an allowance already recorded in a token contract. Revoking an allowance is a separate onchain state change. It cannot reverse a transfer that already happened. A previously signed, unexpired permit may also need separate handling; do not assume setting an existing allowance to zero invalidates every outstanding signature.

Before authorizing, identify the origin, network, recipient or spender, asset, amount, and any expiry or spending cap. A friendly site name is not a description of the authority being granted.

<!-- source -->
Source notes: [ERC-20 permissions ↗](https://eips.ethereum.org/EIPS/eip-20)[Signed permits (ERC-2612) ↗](https://eips.ethereum.org/EIPS/eip-2612)[Ethereum security ↗](https://ethereum.org/security/)<br>Examples are simplified and labeled for their account model. Sources checked December 1, 2026.

## 6. Change one assumption. See what survives.

Losing an interface, losing a secret, and revealing a secret are different failures. Predict the result, then select a scenario.

<!-- experiment -->

### Recovery belongs to the account’s control model

The scenarios above use a simple phrase-based self-custody model, with a hardware variant explicitly labeled. A custodial account can have a service-operated recovery process. A smart account can have guardians or another configured recovery rule. Neither arrangement should be assumed to behave like the others.

### A scam often asks for a different power than it claims

“Verify your wallet” can disguise a request for recovery material or a spending authorization. The right question is what the requested information or signature enables. A site does not need your recovery phrase merely to display a public balance.

> **Separate three outcomes:** the asset record can remain unchanged while access is lost, while recovery is possible, or while signing authority is compromised.

<!-- source -->
Source notes: [MetaMask recovery models ↗](https://support.metamask.com/start/user-guide-secret-recovery-phrase-password-and-private-keys/)[Ethereum security ↗](https://ethereum.org/security/)<br>Examples are simplified and labeled for their account model. Sources checked December 1, 2026.

## 7. An address is not the whole context.

The network and the asset contract determine which record you are reading. Switching a dropdown does not move assets between chains.

A simple Ethereum-style key can identify the same address on several EVM networks. Those networks still maintain different state. Alice can see 2 ETH on one network and 0.1 ETH on another without anything disappearing.

<!-- experiment -->

### Native coins and tokens are recorded differently

ETH is the network’s native asset in this example. An ERC-20 token keeps its own balance records in a smart contract. A wallet combines information from these sources. Hiding a token in the interface changes the display, not its contract’s balance record.

### What a network switch cannot do

Changing which network an app queries does not bridge assets. Bridging or withdrawing between layers is a separate process with its own rules and risks. Testnet balances are separate from mainnet balances; a test amount does not become spendable mainnet ETH by switching the network.

This matching-address example is specific to compatible EVM-style accounts. Other chains can use different address and account models. Even on EVM chains, a smart account’s deployment and control configuration may differ by network.

> **When a portfolio looks wrong:** distinguish the interface, selected account, selected network, and token contract before concluding that the underlying record changed.

<!-- source -->
Source notes: [Ethereum accounts ↗](https://ethereum.org/developers/docs/accounts/)[ERC-20 permissions ↗](https://eips.ethereum.org/EIPS/eip-20)[Ethereum wallets ↗](https://ethereum.org/wallets/)<br>Examples are simplified and labeled for their account model. Sources checked December 1, 2026.

## 8. Can you apply the model somewhere new?

Use the checks to find gaps. You can retry every question, revisit a section, and explain why the tempting answers are wrong.

### Explain this in your own words

A friend says: “My wallet is my money. If I lose the app, the company can reset it.” How would you separate the interface, the network record, signing authority, and recovery model?

<!-- experiment -->

### Your mental checklist

- **Record:** Which network and asset contract show the balance?
- **Authority:** Which key, signer, custodian, or rule can authorize changes?
- **Permission:** What exactly does this request allow, for whom, and for how long?
- **Recovery:** Which configured path survives losing this device?
- **Settlement:** Is the action only signed, pending, included, or finalized?

### Continue with primary sources

- [Ethereum wallets ↗](https://ethereum.org/wallets/)<span>Beginner reading. Revisit the difference between a wallet interface and an account.</span>
- [Recovery phrases and local passwords · MetaMask ↗](https://support.metamask.com/start/user-guide-secret-recovery-phrase-password-and-private-keys/)<span>Product-specific reading. Compare recovery arrangements for the setup you actually use.</span>
- [Ethereum transactions ↗](https://ethereum.org/developers/docs/transactions/)<span>Optional deeper reading. Inspect transaction fields, gas, and how network state changes. No coding exercise required.</span>

<!-- source -->
Topic boundary: this lesson establishes wallet control and permissions. Detailed consensus, rollup security, DeFi mechanics, and wallet-specific setup instructions belong in their own lessons.

```wallet-experiments
modelParts:
  - title: The interface is replaceable.
    body: >-
      A wallet app asks the network for account information and helps prepare
      requests. Some wallets also store encrypted keys. Others ask a separate
      device or service to sign. A watch-only interface can show an address
      without being able to sign for it.
    label: Wallet app
    description: Displays and prepares requests
  - title: Control is the ability to authorize.
    body: >-
      In a simple key-controlled Ethereum account, a valid signature
      demonstrates authority. The private key is kept secret; the network
      verifies a signature without receiving the key. Smart accounts can set
      different authorization rules.
    label: Signing authority
    description: Authorizes an action
  - title: The network maintains the record.
    body: >-
      The native ETH balance is part of Ethereum’s account state. Token balances
      are usually recorded inside token contracts. A wallet queries these
      records and presents them together as a portfolio.
    label: Shared record
    description: Tracks balances and ownership
custodyModels:
  - name: Software wallet
    authority: Your signing key
    caption: Key material on a general-purpose device
    control: You control the signing keys in this example.
    recovery: 'The configured recovery material, often a phrase, plus any extra settings.'
    dependency: 'Device security, software integrity, and your backup.'
    limit: >-
      Self-custody removes a custodian from signing. It does not remove
      phishing, key loss, or contract risk.
  - name: Hardware signer
    authority: A separate signing device
    caption: Wallet interface → device → signed request
    control: >-
      You approve actions on the device; the private key is designed to stay
      inside it.
    recovery: >-
      The device’s supported backup or recovery scheme. A lost device and a lost
      backup are different problems.
    dependency: 'Device authenticity, firmware, physical handling, and careful review.'
    limit: >-
      A hardware signer can protect key extraction. It can still authorize a
      harmful transaction if you approve it.
  - name: Smart account
    authority: Account authorization rules
    caption: Signers or recovery checks → account code
    control: >-
      Code decides which signatures or conditions authorize actions. There can
      be multiple signers or limits.
    recovery: >-
      Only the recovery path actually configured, such as guardians, a
      replacement signer, or a supported passkey flow.
    dependency: 'Account code, upgrade controls, signers, and any service providers.'
    limit: >-
      “Smart” does not mean automatically recoverable. Understand who can change
      the rules and what happens if a service disappears.
  - name: Exchange account
    authority: The custodian
    caption: Your login → service policy → custodian signs
    control: >-
      You authenticate to a service. The custodian controls the onchain signing
      authority for withdrawals.
    recovery: >-
      The service’s account-recovery process, subject to its rules and
      availability.
    dependency: >-
      The custodian’s security, operations, withdrawal policy, and ability to
      meet obligations.
    limit: >-
      An exchange balance is an internal service record. It may differ from the
      balances at the custodian’s onchain addresses.
permissions:
  - title: Connect to a site
    button: Simulate connection
    request: Share selected address
    detail: 'Public address: Alice (0xA1…)'
    scope: No token-spending permission
    impact: >-
      A basic connection lets the site learn the selected public address and
      request further actions. It does not itself create an ERC-20 spending
      allowance. The address can reveal public activity and link it to this
      browsing session.
    after: >-
      Address shared with the fictional site. Token balance and spending
      allowance are unchanged.
  - title: Sign a login message
    button: Sign the example message
    request: Sign-in message
    detail: 'Domain: gallery.example · Nonce: login-42'
    scope: This example authenticates a session
    impact: >-
      This particular message proves control for a login. Signing a message does
      not necessarily mean sending a transaction. The content matters: other
      structured messages can authorize valuable actions.
    after: >-
      Login signature created for this example. No token allowance or balance
      changed.
  - title: Approve token spending
    button: Simulate approval confirmation
    request: ERC-20 approve
    detail: 'Token: DEMO · Spender: Swap contract'
    scope: 'Allowance: 100 DEMO'
    impact: >-
      This onchain approval grants one spender permission to transfer up to 100
      DEMO from Alice. Approval itself does not perform the swap. The spender
      can later use that permission, without another approval for each transfer
      within the allowance.
    after: >-
      Approval recorded. The spender can use up to 100 DEMO. Alice still holds
      her tokens until a transfer occurs.
  - title: Sign a spending permit
    button: Sign the example permit
    request: ERC-2612 signed permit
    detail: 'Token: DEMO · Spender: Rewards contract'
    scope: 'Allowance: 100 DEMO · Illustrative deadline'
    impact: >-
      For a token that supports this permit scheme, a signature can authorize an
      allowance that another party submits later. Signing can be offchain and
      cost the signer no gas at that moment. That does not make the signature
      harmless.
    after: >-
      Permit signed but not submitted. Current onchain allowance is still zero.
      A party holding this valid permit can submit it before its deadline.
recoveryScenarios:
  - label: Delete the app
    title: The interface is gone. The account still exists.
    body: >-
      Alice deleted the software wallet, but has the correct phrase and required
      recovery settings. The balance stays in the network record. She can
      recover access through a compatible interface.
    record: 'Unchanged: 2 ETH'
    access: Recoverable from backup
    security: No new authority granted
    outcome: >-
      Recover the existing account. Creating a new wallet would create different
      keys and addresses.
  - label: Lose the backup
    title: Access now does not guarantee access later.
    body: >-
      Alice lost the phrase, but her original wallet is still accessible and can
      authorize transactions. Loss of the backup alone does not stop the current
      signer from working. Future recovery may fail if this device also becomes
      unavailable.
    record: 'Unchanged: 2 ETH'
    access: Current device still works
    security: Backup protection is missing
    outcome: >-
      The remaining access matters. Secure a supported backup or establish a
      new, properly backed-up account while control is still available.
  - label: Lose device + backup
    title: 'The record survives, but control may be lost.'
    body: >-
      For this simple account, Alice has no usable signer, backup, or
      alternative recovery arrangement. The balance remains visible onchain, but
      the public address cannot recreate the missing signing key.
    record: 'Unchanged: 2 ETH'
    access: No known recovery path
    security: No attacker implied
    outcome: >-
      This is loss of access, not deletion of the balance. There is no universal
      password reset for this account model.
  - label: Expose the phrase
    title: Someone else may now have the same authority.
    body: >-
      The account still shows 2 ETH at this instant. But an attacker with the
      phrase can derive the same signing keys. They do not need Alice’s local
      app password to authorize transactions elsewhere.
    record: 'Still 2 ETH, until an action occurs'
    access: Alice and attacker may both sign
    security: Authority is compromised
    outcome: >-
      A password change or app reinstall does not rotate this key. The
      compromised account must be treated as unsafe.
  - label: Share the address
    title: Visibility is different from spending authority.
    body: >-
      Someone knows Alice’s public address. This alone does not give them a
      signing key. They may inspect public balances and transactions, link
      activity, or send unsolicited tokens.
    record: 'Unchanged: 2 ETH'
    access: Alice still controls signing
    security: Privacy may be reduced
    outcome: >-
      Never infer a signing permission from address visibility. Also do not
      mistake a public ledger for a private account statement.
  - label: Lose a hardware device
    title: The device and the account are separate.
    body: >-
      Assume Alice has the supported recovery backup for her hardware signer.
      Losing the device does not erase her balance. Recovery depends on that
      backup and the actual device/account setup, not just buying the same brand
      again.
    record: 'Unchanged: 2 ETH'
    access: Recoverable under this setup
    security: Depends on device and backup exposure
    outcome: >-
      This example assumes the backup remains secret. A stolen unlocked device
      or an exposed backup changes the security situation.
networks:
  - name: Ethereum
    kind: Mainnet
    description: Real network model
  - name: Example rollup
    kind: Layer 2
    description: Independent L2 record
  - name: Sepolia
    kind: Test network
    description: 'Test assets, not mainnet assets'
```

```learn-quiz
### You delete a phrase-based wallet app but retain the correct recovery material. What happened to the balance?

- The balance was deleted with the app.
- The network record remains; a compatible wallet can restore access.
- The wallet company must issue replacement coins.

The app was an interface and signer-management tool. The network record survived. Recovery still requires the right material and settings.

### Alice has 2 ETH. Can this lesson’s plain transfer send exactly 2 ETH while Alice pays a nonzero fee?

- Yes, Bob pays Alice’s fee.
- Yes, if Alice signs twice.
- No. The amount plus fee exceeds Alice’s balance.

In this simple transfer model Alice pays both the value and the gas fee. Fee sponsorship and smart-account arrangements would need a different model.

### A site asks for a gas-free signed token permit. What is the best interpretation?

- It may authorize spending that another party submits later.
- It is safe because no gas is charged now.
- It cannot affect tokens unless Alice later reconnects.

A valid permit can authorize an allowance. The signing step can be offchain, while later submission and spending change onchain state. Its nonce prevents replay after it is used.

### A recovery phrase is exposed. Does changing the local app password remove the attacker’s signing authority?

- Yes, the new password changes the network key.
- No. The attacker may derive the same keys independently.
- Yes, if the app is then uninstalled.

The local password protects one installation. It does not rotate the compromised signing keys or invalidate a copy of the phrase.

### The same EVM address shows different balances after switching networks. Which explanation fits?

- The network switch automatically transferred the funds.
- Matching addresses must have matching balances everywhere.
- Each network has separate state; switching the view does not bridge funds.

A balance belongs to a record on a particular network, and token balances also depend on the contract. An address alone is incomplete context.
```
