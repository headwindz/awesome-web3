import { useLearnLocale } from '../learn-locale'
import { learnClass } from '../styles'
import {
  formatAmount as fmt,
  paymentFee,
  type Simulation,
} from '@/lib/learn/simulation'
import {
  DiagramIcon as Icon,
  DiagramText as Text,
  Route,
  Packet,
  ChangingValue,
} from './primitives'

export function WalletDiagram({
  state,
  mode = 'payment',
  reducedMotion = false,
}: {
  state: Simulation
  mode?: 'payment' | 'recovery' | 'concept'
  reducedMotion?: boolean
}) {
  const { t } = useLearnLocale()
  const concept = mode === 'concept',
    recovery = mode === 'recovery',
    animate = !concept && !recovery
  const step = concept ? 0 : recovery ? state.recoveryStep : state.tx,
    event = recovery && step >= 1,
    r = state.recovery
  const included = animate && step >= 3,
    read = animate && step === 5
  const alice = included ? fmt(2 - state.amount - paymentFee(state)) : '2',
    bob = included ? fmt(0.4 + state.amount) : '0.4'
  const appGone = event && (r === 0 || r === 2),
    signerGone = event && (r === 2 || r === 5),
    backupGone = event && (r === 1 || r === 2),
    exposed = event && r === 3
  const sign = 'M113 205 V262',
    send = 'M238 298 C282 298 281 90 392 90',
    commit = 'M427 124 C427 146 447 146 447 170',
    query = 'M324 237 C265 237 269 123 198 123'
  return (
    <>
      <path className={learnClass('private-boundary')} d="M260 42V342" />
      <Text x={31} y={29} className={learnClass('diagram-zone')}>
        {t('walletDiagram.aliceSPrivateTools')}
      </Text>
      <Text x={303} y={29} className={learnClass('diagram-zone')}>
        {t('walletDiagram.publicNetworkRecord')}
      </Text>
      {animate && step === 1 && <Route path={sign} />}
      {animate && step === 2 && <Route path={send} />}
      {animate && step === 3 && <Route path={commit} />}
      {(read || concept) && <Route path={query} />}
      <g
        className={learnClass(
          `diagram-wallet actor-wallet ${appGone ? 'component-missing' : ''}`
        )}
      >
        <rect x="29" y="62" width="170" height="143" rx="12" />
        <path className={learnClass('diagram-divider')} d="M29 96H199" />
        <Icon name="wallet" x={44} y={72} size={18} />
        <Text x={71} y={86} className={learnClass('diagram-label')}>
          {t('walletDiagram.walletApp')}
        </Text>
        <Text x={46} y={120} className={learnClass('diagram-small')}>
          {concept || recovery ? t('walletDiagram.aliceReadOnly') : 'Alice · Ethereum'}
        </Text>
        {read ? (
          <ChangingValue
            x={46}
            y={154}
            before="2 ETH"
            after={`${alice} ETH`}
            className={learnClass('diagram-balance')}
            anchor="start"
          />
        ) : (
          <Text
            x={46}
            y={154}
            className={learnClass(
              `diagram-balance ${included ? 'stale-view' : ''}`
            )}
          >
            2 ETH
          </Text>
        )}
        {read && (
          <path
            className={learnClass('read-arrival')}
            d="M39 104H190V165H39Z"
          />
        )}
        <Text
          x={46}
          y={184}
          className={learnClass(
            `diagram-small ${included && !read ? 'diagram-amber' : ''}`
          )}
        >
          {included && !read
            ? t('walletDiagram.notRefreshedYet')
            : concept || recovery
              ? t('walletDiagram.viewLedger')
              : `${fmt(state.amount)} ETH → Bob`}
        </Text>
      </g>
      {appGone && (
        <g className={learnClass('lost-mark')}>
          <Icon name="cross" x={93} y={111} size={39} />
        </g>
      )}
      <g
        className={learnClass(
          `diagram-signer actor-signer ${signerGone ? 'component-missing' : ''} ${exposed ? 'component-exposed' : ''}`
        )}
      >
        <rect x="34" y="263" width="204" height="68" rx="10" />
        <Icon name={signerGone ? 'cross' : 'key'} x={47} y={278} />
        <Text
          x={83}
          y={287}
          className={learnClass('diagram-label signer-title')}
        >
          {r === 5 && recovery ? t('shared.hardwareSigner') : t('walletDiagram.privateSigner')}
        </Text>
        <Text x={47} y={315} className={learnClass('diagram-small')}>
          {signerGone
            ? t('walletDiagram.signingUnavailable')
            : recovery && r === 0 && event
              ? t('walletDiagram.recoverBackup')
              : t('walletDiagram.keyNeverLeavesHere')}
        </Text>
      </g>
      {animate && step >= 1 && (
        <g
          className={learnClass(
            `diagram-signature ${step === 1 ? 'signature-arriving' : ''}`
          )}
        >
          <circle cx="228" cy="262" r="17" />
          <Icon name="check" x={217} y={251} size={22} />
        </g>
      )}
      {recovery && (
        <g
          className={learnClass(
            `backup-chip ${backupGone ? 'backup-missing' : ''}`
          )}
        >
          <rect x="32" y="222" width="175" height="27" rx="6" />
          <Text
            x={120}
            y={241}
            className={learnClass('diagram-small')}
            anchor="middle"
          >
            {backupGone
              ? t('shared.backupUnavailable')
              : exposed
                ? t('shared.secretExposed')
                : t('walletDiagram.backupRetained')}
          </Text>
        </g>
      )}
      <g
        className={learnClass(
          `network-check ${animate && step === 2 ? 'network-verifying' : ''}`
        )}
      >
        <circle cx="427" cy="91" r="33" />
        <Icon name="network" x={411} y={75} size={32} />
        <Text
          x={427}
          y={144}
          className={learnClass('diagram-label')}
          anchor="middle"
        >
          {t('walletDiagram.relayVerify')}
        </Text>
        <circle className={learnClass('peer-dot')} cx="374" cy="64" r="5" />
        <circle className={learnClass('peer-dot')} cx="471" cy="55" r="5" />
        <circle className={learnClass('peer-dot')} cx="483" cy="113" r="5" />
        <path
          className={learnClass('peer-link')}
          d="M398 76 374 64M448 68 471 55M456 102 483 113"
        />
      </g>
      <g className={learnClass('diagram-ledger actor-ledger')}>
        <rect x="324" y="171" width="248" height="166" rx="12" />
        <path
          className={learnClass('diagram-divider')}
          d="M324 211H572M338 266H557"
        />
        <Icon name="ledger" x={340} y={183} size={21} />
        <Text x={369} y={199} className={learnClass('diagram-label')}>
          {t('shared.sharedLedger')}
        </Text>
        <Text x={340} y={244} className={learnClass('diagram-label')}>
          Alice
        </Text>
        <Text x={340} y={298} className={learnClass('diagram-label')}>
          Bob
        </Text>
        {animate && step === 3 ? (
          <>
            <ChangingValue x={553} y={247} before="2" after={alice} />
            <ChangingValue x={553} y={301} before="0.4" after={bob} />
          </>
        ) : (
          <>
            <Text
              x={553}
              y={247}
              className={learnClass('diagram-value')}
              anchor="end"
            >
              {alice}
            </Text>
            <Text
              x={553}
              y={301}
              className={learnClass('diagram-value')}
              anchor="end"
            >
              {bob}
            </Text>
          </>
        )}
        <Text x={340} y={322} className={learnClass('diagram-small')}>
          {included ? t('walletDiagram.balancesAfterExecution') : t('shared.balancesUnchanged')}
        </Text>
      </g>
      {animate && step === 3 && (
        <rect
          className={learnClass('commit-wash')}
          x="326"
          y="214"
          width="244"
          height="101"
          rx="5"
        />
      )}
      {animate && step >= 4 && (
        <g className={learnClass('diagram-finality')}>
          <rect x="454" y="150" width="115" height="28" rx="14" />
          <Text
            x={511}
            y={170}
            className={learnClass('diagram-small')}
            anchor="middle"
          >
            {t('shared.finalized')}
          </Text>
        </g>
      )}
      {animate && step === 1 && (
        <Packet path={sign} duration={0.9} reducedMotion={reducedMotion} />
      )}
      {animate && step === 2 && (
        <>
          <Packet
            path={send}
            duration={1.8}
            repeat
            reducedMotion={reducedMotion}
          />
          <Packet
            path="M427 91 471 55"
            duration={0.65}
            delay={1.8}
            repeat
            reducedMotion={reducedMotion}
          />
          <Packet
            path="M427 91 483 113"
            duration={0.7}
            delay={2}
            repeat
            reducedMotion={reducedMotion}
          />
        </>
      )}
      {animate && step === 3 && (
        <Packet path={commit} duration={1.2} reducedMotion={reducedMotion} />
      )}
      {read && <Packet path={query} green reducedMotion={reducedMotion} />}
      {exposed && (
        <g className={learnClass('exposed-tag')}>
          <rect x="41" y="337" width="161" height="25" rx="6" />
          <Text
            x={121}
            y={355}
            className={learnClass('diagram-small')}
            anchor="middle"
          >
            {t('walletDiagram.authorityCompromised')}
          </Text>
        </g>
      )}
    </>
  )
}
