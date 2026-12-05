import type { Locale } from '@/lib/locale'
import { learnText } from '@/i18n/learn-text'
import type { WalletExperiments } from './course'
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
  input: Simulation,
  locale: Locale,
  { custodyModels, recoveryScenarios }: WalletExperiments
): FlowDefinition {
  const t = learnText(locale)
  const status = permissionStatus(input)
  const state = { ...input, permissionDone: status.signed, spent: status.spent }
  const fmt = formatAmount,
    fee = () => paymentFee(state)
  const flowStep = (kind: FlowKind) => getStep(kind, state)
  if (kind === 'payment') {
    const applied = state.tx >= 3
    return {
      title: t('payment.traceRequestThenRecordedResult'),
      nodes: [
        [t('shared.aliceWallet'), t('payment.preparesRequest'), 'wallet'],
        [t('payment.aliceSigner'), t('payment.keyStaysPrivate'), 'key'],
        [t('shared.network'), t('payment.checksRequest'), 'network'],
        [
          t('shared.sharedLedger'),
          applied ? t('payment.transferRecorded') : t('shared.balancesUnchanged'),
          'ledger',
        ],
        [
          t('payment.bobAccount'),
          `${applied ? fmt(0.4 + state.amount) : '0.4'} ETH`,
          'account',
        ],
      ],
      frames: [
        flowFrame(
          t('payment.prepareRequest'),
          t(
            'payment.aliceWalletAssemblesRecipientAmount'
          ),
          0,
          t('payment.unsignedRequest'),
          t('payment.amountAndFee', fmt(state.amount), fmt(fee()))
        ),
        flowFrame(
          t('payment.authorizeSignature'),
          t(
            'payment.signerAuthorizesTheseTransactionDetails'
          ),
          1,
          t('payment.signedRequest'),
          t('payment.signatureAttachedPrivateKeyStays')
        ),
        flowFrame(
          t('payment.broadcastWait'),
          t(
            'payment.signedRequestReachesNodeCan'
          ),
          2,
          t('payment.pendingTransaction'),
          'Alice 2 ETH · Bob 0.4 ETH'
        ),
        flowFrame(
          t('payment.recordStateChange'),
          t(
            'payment.assumeValidBlockIncludesSuccessful'
          ),
          3,
          t('payment.includedTransaction'),
          `Alice ${fmt(2 - state.amount - fee())} ETH · Bob ${fmt(0.4 + state.amount)} ETH`
        ),
        flowFrame(
          t('payment.reachFinality'),
          t(
            'payment.assumeConsensusFinalizesContainingBlock'
          ),
          3,
          t('payment.finalizedRecord'),
          t('payment.sameBalancesStrongerSettlementGuarantee')
        ),
        flowFrame(
          t('payment.readUpdatedRecord'),
          t(
            'payment.aliceWalletRefreshesViewPublic'
          ),
          0,
          t('payment.updatedWalletView'),
          `Alice ${fmt(2 - state.amount - fee())} ETH · Bob ${fmt(0.4 + state.amount)} ETH`
        ),
      ],
      note: t(
        'payment.illustrativeEthereumTransferPlaybackTiming'
      ),
    }
  }
  if (kind === 'custody') {
    const m = custodyModels[state.custody]
    const authority = [
      t('custody.localSigningKey'),
      t('custody.hardwareDevice'),
      t('shared.accountRules'),
      t('custody.custodian'),
    ][state.custody]
    const signerBody = [
      t(
        'custody.softwareWalletObtainsSignatureUsing'
      ),
      t(
        'custody.interfaceSendsRequestSeparateDevice'
      ),
      t(
        'custody.configuredSignersAuthorizeOperationExecution'
      ),
      t(
        'custody.serviceChecksWithdrawalRequestUnder'
      ),
    ][state.custody]
    return {
      title: t('custody.watchPath', m.name.toLowerCase()),
      nodes: [
        ['Alice', t('custody.choosesAction'), 'account'],
        [
          t('custody.interface'),
          state.custody === 3 ? t('custody.serviceLogin') : t('custody.preparesRequest'),
          'wallet',
        ],
        [authority, t('custody.authorizationBoundary'), 'key'],
        [t('shared.network'), t('custody.verifiesApplicableRules'), 'network'],
        [t('custody.ledger'), t('custody.recordsExecution'), 'ledger'],
      ],
      frames: [
        flowFrame(
          t('custody.startIntent'),
          t(
            'custody.aliceWantsTransferAssetsButton'
          ),
          0,
          'Intent',
          t('custody.noSignatureNoStateChange')
        ),
        flowFrame(
          t('custody.prepareOrRequestAction'),
          state.custody === 3
            ? t(
                'custody.aliceAuthenticatesServiceRequestsWithdrawal'
              )
            : t(
                'custody.interfaceConstructsRequestPresentsWhat'
              ),
          1,
          t('custody.preparedRequest'),
          t('custody.balancesRemainUnchanged')
        ),
        flowFrame(
          t('custody.crossAuthorizationBoundary'),
          signerBody,
          2,
          t('custody.authorizedRequest'),
          state.custody === 3
            ? t('custody.custodianControlsOnchainSigning')
            : state.custody === 2
              ? t('custody.configuredAuthorizationRulesApply')
              : t('custody.signingKeyStaysSigner')
        ),
        flowFrame(
          t('custody.verifyBeforeRecording'),
          t(
            'custody.authorizedActionSubmittedApplicableNetwork'
          ),
          3,
          t('custody.submittedOperation'),
          t('custody.authorizationAloneNotSettlement')
        ),
        flowFrame(
          t('custody.recordSuccessfulOutcome'),
          t(
            'custody.assumeSuccessfulInclusionLedgerChanges'
          ),
          4,
          t('custody.recordedResult'),
          m.authority
        ),
      ],
      note: t(
        'custody.illustrativeSuccessfulPathDifferentWallet'
      ),
    }
  }
  if (kind === 'permission') {
    const type = state.permission
    if (type < 2)
      return {
        title:
          type === 0
            ? t('permission.watchWhatConnectingShares')
            : t('permission.watchWhatLoginSignatureProves'),
        nodes: [
          ['Alice', t('permission.reviewsRequest'), 'account'],
          [
            t('permission.wallet'),
            type === 0 ? t('permission.sharesSelectedAddress') : t('permission.obtainsSignature'),
            'wallet',
          ],
          [
            t('permission.fictionalSite'),
            type === 0 ? t('permission.learnsPublicAddress') : t('permission.verifiesLoginProof'),
            'network',
          ],
        ],
        frames: [
          flowFrame(
            t('permission.readRequest'),
            type === 0
              ? t(
                  'permission.siteAsksWhichPublicAddress'
                )
              : t(
                  'permission.siteAsksSignatureDisplayedLogin'
                ),
            0,
            'Request',
            type === 0
              ? t('permission.shareAddress')
              : t('permission.signParticularLoginMessage')
          ),
          flowFrame(
            t('permission.approveOnlyScope'),
            type === 0
              ? t(
                  'permission.walletSharesSelectedAddressSite'
                )
              : t(
                  'permission.signerCreatesSignatureParticularLogin'
                ),
            1,
            type === 0 ? t('shared.publicAddress') : t('permission.loginSignature'),
            t('permission.onchainTokenAllowanceRemains0')
          ),
          flowFrame(
            type === 0
              ? t('permission.siteCanReadPublicActivity')
              : t('permission.siteVerifiesLogin'),
            type === 0
              ? t(
                  'permission.addressCanRevealBalancesActivity'
                )
              : t(
                  'permission.siteChecksSignatureLoginExample'
                ),
            2,
            type === 0 ? t('permission.connectedAddress') : t('permission.authenticatedSession'),
            t('permission.zeroAllowance')
          ),
        ],
        note: t(
          'permission.noTokensMoveInPath'
        ),
      }
    const permit = type === 3
    return {
      title: permit
        ? t('permission.gasFreeSignatureCanBecome')
        : t('permission.approvalNowSpendingLater'),
      nodes: [
        [t('shared.aliceWallet'), t('permission.reviewsScope'), 'wallet'],
        [t('permission.signer'), t('permission.authorizesPermission'), 'key'],
        [t('permission.tokenContract'), t('permission.storesAllowance'), 'ledger'],
        [t('permission.spender'), t('permission.usesPermission'), 'network'],
        [
          t('permission.tokenRecords'),
          state.spent ? 'Alice: 90 DEMO' : 'Alice: 100 DEMO',
          'account',
        ],
      ],
      frames: permit
        ? [
            flowFrame(
              t('permission.inspectPermit'),
              t(
                'permission.readTokenSpenderAmountDomain'
              ),
              0,
              t('permission.permitRequest'),
              t('permission.allowance0Alice100Demo')
            ),
            flowFrame(
              t('permission.reviewWhatItAuthorizes'),
              t(
                'permission.permitAllowsLaterOnchainAllowance'
              ),
              0,
              t('permission.permissionBeSigned'),
              t('permission.noSignatureYetNoAllowance')
            ),
            flowFrame(
              t('permission.signAwayChain'),
              t(
                'permission.signerCreatesPermitSignatureCurrent'
              ),
              1,
              t('permission.signedPermit'),
              t('permission.noOnchainChangeYet')
            ),
            flowFrame(
              t('permission.submitPermit'),
              t(
                'permission.assumeTokenContractAcceptsValid'
              ),
              2,
              t('shared.allowanceRecorded'),
              t('permission.fullAllowance')
            ),
            flowFrame(
              t('permission.useAllowance'),
              t(
                'permission.spenderTransfers10DemoUnder'
              ),
              4,
              t('permission.transferComplete'),
              t('permission.consumedPermitCannotBeReplayed')
            ),
          ]
        : [
            flowFrame(
              t('permission.inspectApproval'),
              t(
                'permission.readTokenSpenderNotOnly'
              ),
              0,
              t('permission.approvalRequest'),
              t('permission.allowance0Alice100Demo')
            ),
            flowFrame(
              t('permission.reviewAuthorization'),
              t(
                'permission.aliceAboutAuthorizeTokenContract'
              ),
              1,
              t('permission.approvalAuthorize'),
              t('permission.noRecordedPermissionYet')
            ),
            flowFrame(
              t('permission.recordAllowance'),
              t(
                'permission.assumeApprovalTransactionSignedSuccessfully'
              ),
              2,
              t('permission.permissionRecorded'),
              t('permission.alice100DemoAllowance100')
            ),
            flowFrame(
              t('permission.spendUnderPermission'),
              t(
                'permission.spenderLaterTransfers10Demo'
              ),
              4,
              t('permission.transferComplete'),
              t('permission.alice90DemoAllowance90')
            ),
          ],
      note: t(
        'permission.fictionalTokenSpenderStageChanges'
      ),
    }
  }
  const r = recoveryScenarios[state.recovery],
    i = state.recovery
  const event = [
    t('recovery.appDeleted'),
    t('recovery.backupLost'),
    t('recovery.deviceBackupLost'),
    t('recovery.phraseExposed'),
    t('recovery.addressShared'),
    t('recovery.hardwareDeviceLost'),
  ][i]
  return {
    title: t('recovery.followFailureThenRecoveryBoundary'),
    nodes: [
      [
        i === 5 ? t('shared.hardwareSigner') : t('recovery.walletInterface'),
        flowStep('recovery') >= 1 && (i === 0 || i === 5)
          ? t('recovery.accessMethodUnavailable')
          : i === 5
            ? t('recovery.deviceUsedSigning')
            : t('recovery.oneAccessMethod'),
        i === 5 ? 'key' : 'wallet',
      ],
      [
        t('recovery.recoveryMaterial'),
        flowStep('recovery') >= 1 && (i === 1 || i === 2)
          ? t('shared.backupUnavailable')
          : flowStep('recovery') >= 1 && i === 3
            ? t('shared.secretExposed')
            : t('recovery.recoveryBackup'),
        'key',
      ],
      [t('recovery.signingAuthority'), t('recovery.whoCanAct'), 'account'],
      [t('recovery.networkRecord'), t('recovery.originalBalanceRecorded'), 'ledger'],
    ],
    frames: [
      flowFrame(
        t('recovery.beginAccount'),
        t(
          'recovery.aliceStarts2EthIn'
        ),
        0,
        t('recovery.startingPoint'),
        t('recovery.aliceControlsAccount')
      ),
      flowFrame(
        event,
        r.body,
        i === 0 || i === 5 ? 0 : 1,
        t('recovery.changedAssumption'),
        event
      ),
      flowFrame(
        t('recovery.traceSigningAuthority'),
        r.access + '. ' + r.security + '.',
        2,
        t('recovery.controlAfterEvent'),
        r.access
      ),
      flowFrame(
        t('recovery.checkAssetRecord'),
        t(
          'recovery.eventAloneDoesNotTransfer'
        ),
        3,
        t('recovery.networkRecord'),
        r.record
      ),
      flowFrame(
        t('recovery.identifyAvailablePath'),
        r.outcome,
        i === 2 ? 2 : i === 3 ? 1 : 2,
        'Outcome',
        r.title
      ),
    ],
    note: t(
      'recovery.eachRecoveryScenarioStartsIndependently'
    ),
  }
}
