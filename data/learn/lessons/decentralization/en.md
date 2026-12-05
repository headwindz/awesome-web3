---
title: What can decentralization actually change?
objectives:
  - Identify independent control points
  - 'Distinguish access, validation, and governance'
  - Evaluate recovery and censorship tradeoffs
---

Map powers and dependencies instead of treating decentralization as a yes-or-no label.

## Ask which power is distributed

An application may have many validators while relying on a single website. A contract may be publicly readable while one administrator can upgrade it. Tokens may be widely held while governance votes concentrate among a few delegates. These are different dimensions. The useful question is which actors can change rules, block access, move assets, or keep the service available.

## Independence matters more than a raw count

Ten servers controlled by one organization are ten machines but one administrative decision. Ten validators using the same provider, client, or jurisdiction can share failure modes. Distribution needs to be examined across ownership, infrastructure, software, and economic influence. No single count captures all of these. A large network can still contain important points of concentration.

## Exit and verification give users options

Open interfaces and independent validation can make it possible to change providers and check what a provider tells you. That option is strongest when other access paths actually work and users can obtain the necessary data. Publishing source code helps inspection, but does not itself remove an administrator key, ensure a hosted interface remains online, or make every user an independent verifier.

## Coordination has a cost

Distributed systems must coordinate upgrades, handle faults, and balance participation costs. Cheap verification can broaden participation; expensive hardware can narrow it. Flexible administrator powers can help respond to emergencies but also create trust in those administrators. Delayed upgrades may reduce unilateral control while slowing urgent fixes. Describe both benefits and costs of the chosen design.

## Build a dependency map

For a fictional savings app, list the website host, RPC provider, contract, upgrade authority, price feed, and base network. Ask what a failure at each point does. Can the user read the balance, withdraw, use another interface, or only wait? This turns a promotional claim into a set of concrete, testable questions. It also separates loss of availability from loss of assets.

```learn-demo
### Remove a dependency and trace the consequence

A hypothetical architecture, not an assessment of any named application.

- Website
- RPC access
- Contract rules
- User option

### Map | Start with the whole access path

The website submits requests through an RPC service to a contract. An administrator controls upgrades.

Dependencies visible

- Online
- Provider A
- Admin can upgrade
- Normal access

### Host fails | The interface disappears

The underlying record remains. An alternative interface may restore access if it supports the same contract.

Availability failure

- Offline
- Provider A
- Record intact
- Try another interface

### RPC fails | The reading path also fails

A user can switch to an independent provider or own node if supported. Many interfaces sharing one backend are not independent.

Shared dependency

- Alternative app
- Provider A offline
- Record intact
- Independent RPC needed

### Admin acts | An upgrade changes the rules

Changing the interface cannot bypass new contract rules. Evaluate the administrator’s powers and any delays.

Control dependency

- Online elsewhere
- Independent RPC
- Upgrade authority
- Inspect permissions
```

```learn-quiz
### Ten servers share one administrator. What is a reasonable conclusion?

- There are automatically ten independent decision makers.
- The system cannot fail.
- Machine count alone does not establish independent control.

Ownership and correlated failures matter.

### A website is down. Are assets necessarily gone?

- Yes. The browser stored all coins.
- No. Check the record and alternative access paths.
- Only if the logo was purple.

Availability and asset state are separate questions.

### What does open source guarantee by itself?

- The published code can be inspected under its license.
- No administrator can change anything.
- Every deployment is safe.

Inspect the actual deployment and authority as well as published code.
```

## Takeaway

Describe specific powers, independent alternatives, and shared failure modes. A label cannot replace that map.

## Apply it

Draw the shortest path from your browser to an app’s authoritative state. Mark each point one organization can disable or change.
