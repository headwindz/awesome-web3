'use client'
import { useLearnLocale } from '../learn-locale'
import { learnClass } from '../styles'

import { scenarioChoice, type ExperimentProps } from './types'

import { ChoiceGroup } from '../choice-group'

export function KeysExperiment({ state, dispatch }: ExperimentProps) {
  const { t } = useLearnLocale()
  const choose = scenarioChoice(dispatch)
  const multi = state.derivation === 1
  return (
    <>
      <ChoiceGroup
        labels={[t('keys.oneAccount'), t('keys.severalAccounts')]}
        current={state.derivation}
        onChange={(i) => choose('derivation', i)}
      />
      <div className={learnClass('secret-flow')}>
        <div className={learnClass('secret-part secret')}>
          <strong>{t('keys.recoveryPhrase')}</strong>
          <p>{t('keys.secretBackupMaterialWordsIntentionally')}</p>
        </div>
        <span aria-hidden="true">→</span>
        <div className={learnClass('secret-part secret')}>
          <strong>
            {multi ? t('keys.signingKeyBC') : t('keys.oneSigningKey')}
          </strong>
          <p>
            {multi
              ? t('keys.eachAccountHasOwnKey')
              : t('keys.usedMakeSignatures')}{' '}
            {t('keys.keepSecret')}
          </p>
        </div>
        <span aria-hidden="true">→</span>
        <div className={learnClass('secret-part public')}>
          <strong>
            {multi ? t('keys.addressBC') : t('shared.publicAddress')}
          </strong>
          <p>
            {multi
              ? t('keys.differentAddressesOneBackupOrigin')
              : t('keys.publicDestinationIdentifier')}
          </p>
        </div>
      </div>
      <p role="status" className={learnClass('model-context')}>
        {multi
          ? t(
              'keys.compatibleWalletCanDeriveSeveral'
            )
          : t(
              'keys.derivationProceedsSecretMaterialToward'
            )}
      </p>
    </>
  )
}
