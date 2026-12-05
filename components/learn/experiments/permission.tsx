'use client'
import { useLearnLocale, useWalletCourse } from '../learn-locale'
import { learnClass } from '../styles'

import { scenarioChoice, type ExperimentProps } from './types'
import { permissionStatus } from '@/lib/learn/simulation'
import { ChoiceGroup } from '../choice-group'

import { FlowExperiment } from '../flow-experiment'

export function PermissionExperiment({ state, dispatch }: ExperimentProps) {
  const { t } = useLearnLocale()
  const { permissions } = useWalletCourse()
  const choose = scenarioChoice(dispatch)
  const p = permissions[state.permission],
    status = permissionStatus(state)
  return (
    <>
      <ChoiceGroup
        labels={[t('permission.connect'), t('shared.signIn'), t('permission.approve'), t('shared.permit')]}
        current={state.permission}
        onChange={(i) => choose('permission', i)}
      />
      <FlowExperiment kind="permission" state={state} dispatch={dispatch} />
      <div className={learnClass('permission-prompt')}>
        <div className={learnClass('request-sheet')}>
          <h3>{p.title}</h3>
          <p>{t('permission.readWhatSiteRequesting')}</p>
          <dl>
            {[
              [t('permission.origin'), p.site],
              [t('permission.requestedAction'), p.request],
              [t('permission.details'), p.detail],
              [t('permission.scope'), p.scope],
            ].map(([key, value]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <button
            className={learnClass('primary')}
            type="button"
            disabled={status.signed}
            onClick={() =>
              dispatch({
                type: 'step',
                kind: 'permission',
                step: state.permission < 2 ? 1 : 2,
              })
            }
          >
            {status.signed ? t('permission.requestSimulated') : p.button}
          </button>
        </div>
        <div className={learnClass('permission-impact')}>
          <h3>{t('permission.whatCanActuallyChange')}</h3>
          <p>{p.impact}</p>
          <div className={learnClass('permission-state')} role="status">
            <p>
              {t('permission.aliceTokens')}{' '}
              <strong>{status.balance} DEMO</strong>
            </p>
            <p>
              {t('permission.onchainAllowance')}{' '}
              <strong>{status.allowance} DEMO</strong>
            </p>
            <p>
              {t('permission.signatureHeldSite')}{' '}
              {state.permission === 3 && status.signed
                ? status.submitted
                  ? t('permission.consumedPermitNoncePreventsReplay')
                  : t('permission.permitAuthorizingUp100Demo')
                : state.permission === 1 && status.signed
                  ? t('permission.loginMessageOnly')
                  : t('permission.noneInExample')}
            </p>
            {status.signed && (
              <p>
                {status.spent
                  ? t('permission.spenderTransferred10DemoAlice')
                  : status.submitted
                    ? t(
                        'permission.permitAcceptedOnchainNonceConsumed'
                      )
                    : p.after}
              </p>
            )}
          </div>
          {status.signed && state.permission >= 2 && (
            <button
              className={learnClass('secondary')}
              type="button"
              disabled={status.spent}
              onClick={() =>
                dispatch({
                  type: 'step',
                  kind: 'permission',
                  step: state.permission === 3 ? 4 : 3,
                })
              }
            >
              {status.spent
                ? t('permission.transferComplete')
                : state.permission === 3
                  ? t('permission.submitPermitThenSpend10')
                  : t('permission.useAllowanceSpend10Demo')}
            </button>
          )}
        </div>
      </div>
      <p className={learnClass('model-context')}>
        {t(
          'permission.eachRequestStartsIndependentExample'
        )}
      </p>
    </>
  )
}
