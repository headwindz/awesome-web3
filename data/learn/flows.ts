import { custodyModels, recoveryScenarios } from './course'
import {
  formatAmount,
  paymentFee,
  getStep,
  permissionStatus,
  type Simulation,
  type FlowKind,
} from '@/lib/learn/simulation'
export interface FlowFrame {
  title: string
  body: string
  active: number
  payload: string
  detail: string
}
export interface FlowDefinition {
  title: string
  nodes: string[][]
  frames: FlowFrame[]
  note: string
}
function flowFrame(
  title: string,
  body: string,
  active: number,
  payload: string,
  detail: string
): FlowFrame {
  return { title, body, active, payload, detail }
}
export function getFlowDefinition(
  kind: FlowKind,
  input: Simulation
): FlowDefinition {
  const status = permissionStatus(input)
  const state = { ...input, permissionDone: status.signed, spent: status.spent }
  const fmt = formatAmount,
    fee = () => paymentFee(state)
  const flowStep = (kind: FlowKind) => getStep(kind, state)
  if (kind === 'payment') {
    const applied = state.tx >= 3
    return {
      title: 'Trace the request, then the recorded result',
      nodes: [
        ['Alice’s wallet', 'Prepares the request', 'wallet'],
        ['Alice’s signer', 'Key stays private', 'key'],
        ['Network', 'Checks the request', 'network'],
        [
          'Shared ledger',
          applied ? 'Transfer recorded' : 'Balances unchanged',
          'ledger',
        ],
        [
          'Bob’s account',
          `${applied ? fmt(0.4 + state.amount) : '0.4'} ETH`,
          'account',
        ],
      ],
      frames: [
        flowFrame(
          'Prepare the request',
          'Alice’s wallet assembles the recipient, amount, network, nonce, and fee settings. This is still an unsigned draft.',
          0,
          'Unsigned request',
          `${fmt(state.amount)} ETH to Bob · fee ${fmt(fee())} ETH`
        ),
        flowFrame(
          'Authorize with a signature',
          'The signer authorizes these transaction details. Only the signed request can leave the signing boundary. The private key does not travel with it.',
          1,
          'Signed request',
          'Signature attached · private key stays with Alice'
        ),
        flowFrame(
          'Broadcast and wait',
          'The signed request reaches a node and can spread through the network. Pending does not guarantee inclusion; both account balances are still unchanged.',
          2,
          'Pending transaction',
          'Alice 2 ETH · Bob 0.4 ETH'
        ),
        flowFrame(
          'Record the state change',
          'Assume a valid block includes this successful transfer. Alice pays the amount plus the fee. Bob receives only the transfer amount.',
          3,
          'Included transaction',
          `Alice ${fmt(2 - state.amount - fee())} ETH · Bob ${fmt(0.4 + state.amount)} ETH`
        ),
        flowFrame(
          'Reach finality',
          'Assume consensus finalizes the containing block. This strengthens settlement; it does not pay Bob a second time.',
          3,
          'Finalized record',
          'Same balances · stronger settlement guarantee'
        ),
        flowFrame(
          'Read the updated record',
          'Alice’s wallet refreshes its view from the public record. The displayed balance now matches that record. The app never contained the coins.',
          0,
          'Updated wallet view',
          `Alice ${fmt(2 - state.amount - fee())} ETH · Bob ${fmt(0.4 + state.amount)} ETH`
        ),
      ],
      note: 'Illustrative Ethereum transfer. Playback timing does not represent network timing. Replaying resets this example, not a real transaction.',
    }
  }
  if (kind === 'custody') {
    const m = custodyModels[state.custody]
    const authority = [
      'Local signing key',
      'Hardware device',
      'Account rules',
      'Custodian',
    ][state.custody]
    const signerBody = [
      'The software wallet obtains a signature using the locally managed key. The private key remains secret.',
      'The interface sends the request to a separate device. The user reviews and approves it there; the device returns a signature.',
      'The configured signers authorize the operation. Its execution must satisfy the smart account’s rules; this is a simplified path, not a particular implementation.',
      'The service checks the withdrawal request under its policy. If approved, the custodian signs an onchain transaction with authority it controls.',
    ][state.custody]
    return {
      title: `Watch the ${m.name.toLowerCase()} path`,
      nodes: [
        ['Alice', 'Chooses an action', 'account'],
        [
          'Interface',
          state.custody === 3 ? 'Service login' : 'Prepares request',
          'wallet',
        ],
        [authority, 'Authorization boundary', 'key'],
        ['Network', 'Verifies applicable rules', 'network'],
        ['Ledger', 'Records execution', 'ledger'],
      ],
      frames: [
        flowFrame(
          'Start with an intent',
          'Alice wants to transfer assets. A button click begins an interface workflow; it is not yet a recorded transfer.',
          0,
          'Intent',
          'No signature · no state change'
        ),
        flowFrame(
          'Prepare or request the action',
          state.custody === 3
            ? 'Alice authenticates to the service and requests a withdrawal. The displayed exchange balance is a service record, separate from the custodian’s onchain accounts.'
            : 'The interface constructs the request and presents what is being authorized. The interface and signer can be separate tools.',
          1,
          'Prepared request',
          'Balances remain unchanged'
        ),
        flowFrame(
          'Cross the authorization boundary',
          signerBody,
          2,
          'Authorized request',
          state.custody === 3
            ? 'The custodian controls onchain signing'
            : state.custody === 2
              ? 'Configured authorization rules apply'
              : 'Signing key stays with the signer'
        ),
        flowFrame(
          'Verify before recording',
          'The authorized action is submitted. Applicable network and account rules must pass before successful execution is recorded. This illustration omits pending time and finality.',
          3,
          'Submitted operation',
          'Authorization alone is not settlement'
        ),
        flowFrame(
          'Record the successful outcome',
          'Assume successful inclusion. The ledger changes. Switching the interface would not, by itself, change who has authority.',
          4,
          'Recorded result',
          m.authority
        ),
      ],
      note: 'This is an illustrative successful path. Different wallet, account, and custody models can add checks or use different submission mechanisms.',
    }
  }
  if (kind === 'permission') {
    const type = state.permission
    if (type < 2)
      return {
        title:
          type === 0
            ? 'Watch what connecting shares'
            : 'Watch what this login signature proves',
        nodes: [
          ['Alice', 'Reviews the request', 'account'],
          [
            'Wallet',
            type === 0 ? 'Shares selected address' : 'Obtains signature',
            'wallet',
          ],
          [
            'Fictional site',
            type === 0 ? 'Learns public address' : 'Verifies login proof',
            'network',
          ],
        ],
        frames: [
          flowFrame(
            'Read the request',
            type === 0
              ? 'The site asks which public address to connect. It has not requested a token allowance.'
              : 'The site asks for a signature on the displayed login message, including its domain and nonce.',
            0,
            'Request',
            type === 0
              ? 'Share an address'
              : 'Sign this particular login message'
          ),
          flowFrame(
            'Approve only this scope',
            type === 0
              ? 'The wallet shares the selected address with the site. No spending authority is created by this basic connection.'
              : 'The signer creates a signature for this particular login request. Do not generalize this to other signed messages.',
            1,
            type === 0 ? 'Public address' : 'Login signature',
            'Onchain token allowance remains 0'
          ),
          flowFrame(
            type === 0
              ? 'The site can read public activity'
              : 'The site verifies the login',
            type === 0
              ? 'The address can reveal balances and activity. The site still needs a separate authorization to spend tokens.'
              : 'The site checks the signature for this login. This example does not grant token-spending permission.',
            2,
            type === 0 ? 'Connected address' : 'Authenticated session',
            '100 DEMO · allowance 0 DEMO'
          ),
        ],
        note: 'No tokens move in this path. Request content determines authority; a familiar-looking button is not enough.',
      }
    const permit = type === 3
    return {
      title: permit
        ? 'A gas-free signature can become onchain authority'
        : 'Approval now, spending later',
      nodes: [
        ['Alice’s wallet', 'Reviews the scope', 'wallet'],
        ['Signer', 'Authorizes permission', 'key'],
        ['Token contract', 'Stores allowance', 'ledger'],
        ['Spender', 'Uses permission', 'network'],
        [
          'Token records',
          state.spent ? 'Alice: 90 DEMO' : 'Alice: 100 DEMO',
          'account',
        ],
      ],
      frames: permit
        ? [
            flowFrame(
              'Inspect the permit',
              'Read the token, spender, amount, domain, and expiry. This example grants up to 100 DEMO; it is not a sign-in request.',
              0,
              'Permit request',
              'Allowance 0 · Alice 100 DEMO'
            ),
            flowFrame(
              'Review what it authorizes',
              'A permit allows a later onchain allowance update. A signature without an immediate fee can still grant valuable authority.',
              0,
              'Permission to be signed',
              'No signature yet · no allowance'
            ),
            flowFrame(
              'Sign away from the chain',
              'The signer creates a permit signature. The current onchain allowance is still zero. Another party can submit this valid permit.',
              1,
              'Signed permit',
              'No onchain change yet'
            ),
            flowFrame(
              'Submit the permit',
              'Assume the token contract accepts the valid permit before expiry. It records the allowance and consumes the permit nonce. No tokens have moved.',
              2,
              'Allowance recorded',
              '100 DEMO allowance · Alice 100 DEMO'
            ),
            flowFrame(
              'Use the allowance',
              'The spender transfers 10 DEMO under the recorded permission. In this finite-allowance model, 90 DEMO and 90 allowance remain.',
              4,
              '10 DEMO transferred',
              'Consumed permit cannot be replayed'
            ),
          ]
        : [
            flowFrame(
              'Inspect the approval',
              'Read the token and the spender, not only the website name. The requested allowance is 100 DEMO.',
              0,
              'Approval request',
              'Allowance 0 · Alice 100 DEMO'
            ),
            flowFrame(
              'Review the authorization',
              'Alice is about to authorize a token-contract update. The approval is not itself a swap or payment.',
              1,
              'Approval to authorize',
              'No recorded permission yet'
            ),
            flowFrame(
              'Record the allowance',
              'Assume the approval transaction is signed and successfully included. The token contract records 100 DEMO of allowance. Alice still has all 100 DEMO.',
              2,
              'Permission recorded',
              'Alice 100 DEMO · allowance 100'
            ),
            flowFrame(
              'Spend under that permission',
              'The spender later transfers 10 DEMO. This is a separate action using the allowance, not a new approval from Alice.',
              4,
              '10 DEMO transferred',
              'Alice 90 DEMO · allowance 90'
            ),
          ],
      note: 'Fictional token and spender. Stage changes restart or advance this independent simulation; they never reverse a real approval or transfer.',
    }
  }
  const r = recoveryScenarios[state.recovery],
    i = state.recovery
  const event = [
    'App deleted',
    'Backup lost',
    'Device and backup lost',
    'Phrase exposed',
    'Address shared',
    'Hardware device lost',
  ][i]
  return {
    title: 'Follow the failure, then the recovery boundary',
    nodes: [
      [
        i === 5 ? 'Hardware signer' : 'Wallet interface',
        flowStep('recovery') >= 1 && (i === 0 || i === 5)
          ? 'Access method unavailable'
          : i === 5
            ? 'Device used for signing'
            : 'One access method',
        i === 5 ? 'key' : 'wallet',
      ],
      [
        'Recovery material',
        flowStep('recovery') >= 1 && (i === 1 || i === 2)
          ? 'Backup unavailable'
          : flowStep('recovery') >= 1 && i === 3
            ? 'Secret exposed'
            : 'Recovery backup',
        'key',
      ],
      ['Signing authority', 'Who can act?', 'account'],
      ['Network record', '2 ETH remains recorded', 'ledger'],
    ],
    frames: [
      flowFrame(
        'Begin with the account',
        'Alice starts with 2 ETH in a simple self-custody account. The interface, recovery material, signing authority, and asset record are separate.',
        0,
        'Starting point',
        'Alice controls the account'
      ),
      flowFrame(
        event,
        r.body,
        i === 0 || i === 5 ? 0 : 1,
        'Changed assumption',
        event
      ),
      flowFrame(
        'Trace the signing authority',
        r.access + '. ' + r.security + '.',
        2,
        'Control after the event',
        r.access
      ),
      flowFrame(
        'Check the asset record',
        'This event alone does not transfer or erase ETH. The record can remain visible even when access is lost or authority is compromised.',
        3,
        'Network record',
        r.record
      ),
      flowFrame(
        'Identify the available path',
        r.outcome,
        i === 2 ? 2 : i === 3 ? 1 : 2,
        'Outcome',
        r.title
      ),
    ],
    note: 'Each recovery scenario starts independently. The exposure scenario stops before any attacker transfer; an unchanged balance does not mean the account is safe.',
  }
}
