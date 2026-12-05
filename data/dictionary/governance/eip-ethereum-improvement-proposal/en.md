---
term: "EIP (Ethereum Improvement Proposal)"
topic: "governance"
definition: "A design document providing information to the Ethereum community about a proposed new feature or process. EIPs describe standards for the Ethereum platform, including core protocol changes (EIP-1559 fee market, EIP-4844 proto-danksharding), client APIs, and contract standards like ERC-20 and ERC-721."
---

An EIP is a written specification with a documented process for review and status. Acceptance of a standards document and activation of a protocol change are separate events.

An EIP records a proposal for others to inspect, debate, and implement. Some EIPs propose Ethereum protocol changes, while ERCs such as [ERC-20](../../tokens-nfts/erc-20/en.md) specify shared conventions that applications and contracts can adopt.

## What a proposal documents

An EIP records a technical proposal with motivation and details that implementers can review. It may describe a core protocol change, an application interface, or a process. Core changes need acceptance and coordination among the participants deploying network software.

## Reading a standard in context

A finalized interface standard such as ERC-20 can help wallets and contracts interoperate. An individual contract still has to implement the relevant behavior. Check the document's category and status alongside the implementation or network release when using it as evidence.

## Locating the relevant specification

A developer decoding a permit can start with ERC-2612 for the fields that belong in the signed authorization. The specific token's contract determines whether that interface is available and how it behaves. This distinction between a written interface and a deployment helps explain why the same wallet feature can work on one token and fail on another.

## What a proposal number tells you

A wallet developer looking up EIP-712 can read the proposed data format and compare it with what wallets actually support. The number identifies a document. Check its type, status and implementation because publication in the EIP repository alone does not activate any changes on a network.

## Further reading

- [EIP-1: EIP purpose and guidelines](https://eips.ethereum.org/EIPS/eip-1)
- [Ethereum governance](https://ethereum.org/governance/)
