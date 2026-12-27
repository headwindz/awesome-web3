---
term: "Phishing"
topic: "security"
definition: "Phishing uses impersonation to trick people into revealing secrets, sending assets or signing permissions they didn’t intend to grant."
---

A message quotes your exact wallet balance and claims to be support. Anyone who knows a public address can look up that number. Accurate details alone cannot identify the sender.

A phishing message might imitate wallet support and lead to a page asking for a [seed phrase](../../wallets-transactions/seed-phrase/en.md) or a token approval. A convincing logo and familiar language can help the impersonation, while the actual authorization occurs when sensitive data is shared or the request is signed.

## Where an imitation asks for authority

A misleading page can mimic branding and ask the user to sign a request, connect to a wallet, or enter recovery information. The critical moment is the transfer of authority. A signed token permission can remain useful to its recipient after the page is closed.

## Verifying requests independently

Open the service through a known bookmark or trusted documentation. Check which domain, account, contract, and action the wallet presents before signing. If exposure is suspected, distinguish leaked recovery material from an onchain permission because they require different recovery actions.

## When a familiar screen asks for a secret

A message claims that your wallet must be restored before an upgrade and links to a site that looks familiar. The site asks for a recovery phrase. That phrase would let someone recreate the wallet's keys. Verify that a request came from the real service through a channel you already trust.

## Responding to a suspicious prompt

Closing a page ends the interaction but leaves existing onchain permissions intact. Identify whether you merely connected, signed a message, approved a spender or exposed a recovery phrase. Check permissions through a trusted wallet interface. If the phrase was disclosed, revoking one allowance cannot restore exclusive control of the wallet.

## Further reading

- [Ethereum guide to scam prevention](https://ethereum.org/security/)
- [MetaMask guide to protecting your recovery phrase](https://support.metamask.io/start/learn/what-is-a-secret-recovery-phrase-and-how-to-keep-your-crypto-wallet-secure)
