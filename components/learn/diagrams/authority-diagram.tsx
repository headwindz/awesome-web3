import { useLearnLocale } from '../learn-locale'
import { learnClass } from '../styles'
import { permissionStatus, type Simulation } from '@/lib/learn/simulation'
import {
  DiagramIcon as Icon,
  DiagramText as Text,
  Route,
  Packet,
  ChangingValue,
} from './primitives'
export function PermissionDiagram({
  state,
  reducedMotion = false,
}: {
  state: Simulation
  reducedMotion?: boolean
}) {
  const { t } = useLearnLocale()
  const type = state.permission,
    step = state.permissionStep,
    token = type >= 2,
    permit = type === 3
  const { signed, recorded, spent, balance, allowance } =
    permissionStatus(state)
  const recording = token && (permit ? step === 3 : step === 2),
    path = 'M224 184 C279 184 282 184 333 184'
  return (
    <>
      <Text x={31} y={31} className={learnClass('diagram-zone')}>
        {t('authorityDiagram.requestedAuthority')}
      </Text>
      <Text x={334} y={31} className={learnClass('diagram-zone')}>
        {t('authorityDiagram.tokenContractRecord')}
      </Text>
      <path className={learnClass('private-boundary')} d="M280 50V335" />
      <Route path={path} active={recorded} />
      <g className={learnClass('permission-paper')}>
        <path d="M35 65H198L225 92V315H35Z" />
        <path
          className={learnClass('diagram-divider')}
          d="M198 65V92H225M50 122H209"
        />
        <Icon name="ledger" x={51} y={83} size={22} />
        <Text x={82} y={102} className={learnClass('diagram-heading')}>
          {[t('authorityDiagram.address'), t('shared.signIn'), t('authorityDiagram.approval'), t('shared.permit')][type]}
        </Text>
        <Text x={52} y={152} className={learnClass('diagram-label')}>
          Alice · 0xA1…
        </Text>
        <Text x={52} y={187} className={learnClass('diagram-small')}>
          {token ? t('authorityDiagram.spenderContract') : t('authorityDiagram.selectedSite')}
        </Text>
        <Text x={52} y={214} className={learnClass('diagram-label')}>
          {token ? t('authorityDiagram.up100Demo') : t('authorityDiagram.noSpendingPower')}
        </Text>
        <Text
          x={52}
          y={249}
          className={learnClass(
            `diagram-small ${signed ? 'diagram-green' : ''}`
          )}
        >
          {signed ? t('authorityDiagram.authorized') : t('authorityDiagram.notYetAuthorized')}
        </Text>
        {permit && signed && !recorded && (
          <Text
            x={52}
            y={280}
            className={learnClass('diagram-small diagram-amber')}
          >
            {t('authorityDiagram.offchainSignature')}
          </Text>
        )}
      </g>
      <g className={learnClass('diagram-ledger')}>
        <rect x="333" y="86" width="239" height="230" rx="12" />
        <Text x={351} y={119} className={learnClass('diagram-heading')}>
          {t('authorityDiagram.demoRegister')}
        </Text>
        <path
          className={learnClass('diagram-divider')}
          d="M333 140H572M348 221H557"
        />
        <Text x={351} y={170} className={learnClass('diagram-label')}>
          {t('shared.aliceTokens')}
        </Text>
        <Text
          x={550}
          y={204}
          className={learnClass('diagram-value')}
          anchor="end"
        >
          {balance}
        </Text>
        <Text x={351} y={252} className={learnClass('diagram-label')}>
          {t('shared.allowance')}
        </Text>
        {recording ? (
          <ChangingValue x={550} y={288} before="0" after={String(allowance)} />
        ) : (
          <Text
            x={550}
            y={288}
            className={learnClass('diagram-value')}
            anchor="end"
          >
            {allowance}
          </Text>
        )}
      </g>
      {signed && (
        <g className={learnClass('diagram-signature signature-arriving')}>
          <circle cx="214" cy="285" r="19" />
          <Icon name="check" x={201} y={272} size={26} />
        </g>
      )}
      {recording && (
        <Packet path={path} duration={1.2} reducedMotion={reducedMotion} />
      )}
      {spent ? (
        <g>
          <Route path="M455 324H544" />
          <Packet path="M455 324H544" green reducedMotion={reducedMotion} />
          <Text
            x={450}
            y={355}
            className={learnClass('diagram-small')}
            anchor="middle"
          >
            {t('authorityDiagram.laterTransfer10Demo')}
          </Text>
        </g>
      ) : (
        <>
          <Text
            x={450}
            y={347}
            className={learnClass('diagram-small')}
            anchor="middle"
          >
            {recorded ? t('shared.allowanceRecorded') : t('authorityDiagram.noOnchainAllowance')}
          </Text>
          <Text
            x={450}
            y={369}
            className={learnClass('diagram-small')}
            anchor="middle"
          >
            {t('authorityDiagram.tokensHaveNotMoved')}
          </Text>
        </>
      )}
    </>
  )
}
export function CustodyDiagram({
  state,
  reducedMotion = false,
}: {
  state: Simulation
  reducedMotion?: boolean
}) {
  const { t } = useLearnLocale()
  const type = state.custody,
    step = state.custodyStep,
    path = 'M177 160H286',
    out = 'M445 173V250'
  return (
    <>
      <Text x={29} y={30} className={learnClass('diagram-zone')}>
        {t('authorityDiagram.requestAction')}
      </Text>
      <Text x={292} y={30} className={learnClass('diagram-zone')}>
        {t('authorityDiagram.whoCanAuthorize')}
      </Text>
      <g className={learnClass('diagram-wallet')}>
        <rect x="31" y="90" width="146" height="143" rx="12" />
        <Icon name="account" x={88} y={111} size={34} />
        <Text
          x={104}
          y={177}
          className={learnClass('diagram-heading')}
          anchor="middle"
        >
          Alice
        </Text>
        <Text
          x={104}
          y={207}
          className={learnClass('diagram-small')}
          anchor="middle"
        >
          {t('authorityDiagram.requestIntent')}
        </Text>
      </g>
      <Route path={path} active={step >= 1} />
      <rect
        className={learnClass(
          `control-area ${type === 3 ? 'service-area' : ''}`
        )}
        x="286"
        y="67"
        width="285"
        height="169"
        rx="13"
      />
      <Icon name={type === 2 ? 'ledger' : 'key'} x={408} y={87} size={35} />
      <Text
        x={430}
        y={151}
        className={learnClass('diagram-heading')}
        anchor="middle"
      >
        {
          [
            t('authorityDiagram.aliceKey'),
            t('shared.hardwareSigner'),
            t('shared.accountRules'),
            t('authorityDiagram.serviceOperator'),
          ][type]
        }
      </Text>
      <Text
        x={430}
        y={184}
        className={learnClass(
          `diagram-label ${step >= 2 ? 'diagram-green' : ''}`
        )}
        anchor="middle"
      >
        {step >= 2 ? t('authorityDiagram.authorizationObtained') : t('authorityDiagram.notYetAuthorized')}
      </Text>
      <Text
        x={430}
        y={216}
        className={learnClass('diagram-small')}
        anchor="middle"
      >
        {type === 3
          ? t('authorityDiagram.custodianHoldsSigningAuthority')
          : t('authorityDiagram.configuredControlBoundary')}
      </Text>
      <Route path={out} active={step >= 3} />
      <g className={learnClass('diagram-ledger')}>
        <rect x="301" y="260" width="270" height="71" rx="10" />
        <Icon name="ledger" x={317} y={280} />
        <Text x={355} y={290} className={learnClass('diagram-label')}>
          {step >= 4 ? t('authorityDiagram.executionRecorded') : t('authorityDiagram.networkVerification')}
        </Text>
        <Text x={355} y={314} className={learnClass('diagram-small')}>
          {step >= 4
            ? t('authorityDiagram.assumedSuccessfulInclusion')
            : t('authorityDiagram.authorizationNotSettlement')}
        </Text>
      </g>
      {step === 1 && (
        <Packet path={path} duration={1.1} reducedMotion={reducedMotion} />
      )}
      {step === 3 && (
        <Packet path={out} duration={1.1} reducedMotion={reducedMotion} />
      )}
    </>
  )
}
