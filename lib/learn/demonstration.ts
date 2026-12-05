import type { LearnText } from '../../i18n/learn-text'
import type { Demonstration } from '../../data/learn/lesson-types'
export function swapResult(input: number) {
  const x = 100 + input,
    y = 100000 / x,
    output = 1000 - y
  return { x, y, output, average: output / input, spot: y / x }
}
export const healthFactor = (collateral: number) => (collateral * 0.8) / 500
export function voteResult(yes: number) {
  const no = 100,
    turnout = yes + no
  return { yes, no, turnout, passed: turnout >= 200 && yes > no }
}
const number = (value: number) =>
  value.toLocaleString('en-US', { maximumFractionDigits: 2 })
export function demonstrationAt(
  demo: Demonstration,
  input: number,
  t: LearnText
): Demonstration {
  return {
    ...demo,
    stages: demo.stages.map((frame, index) => {
      if (demo.control === 'swap') {
        const r = swapResult(input),
          done = index >= 2
        return {
          ...frame,
          values: [
            done ? `${number(r.x)} X` : '100 X',
            done ? `${number(r.y)} Y` : '1,000 Y',
            done ? `${number(r.output)} Y` : t('demo.selectedSwapAmount', input),
            done
              ? t('demo.swapPrice', number(index === 3 ? r.spot : r.average))
              : t('demo.initialPrice10'),
          ],
        }
      }
      if (demo.control === 'collateral') {
        const value = index >= 2 ? input : 1000,
          factor = healthFactor(value)
        return {
          ...frame,
          values: [`$${number(value)}`, '$500', '80%', factor.toFixed(2)],
          status:
            index >= 2
              ? factor < 1
                ? t('shared.eligibleLiquidation')
                : t('demo.aboveLiquidationThreshold')
              : frame.status,
        }
      }
      if (demo.control === 'gas') {
        const fee = (21000 * input) / 1e9
        return {
          ...frame,
          values: [
            '21,000 gas',
            `${input} gwei`,
            index >= 2 ? `${fee.toFixed(6)} ETH` : t('demo.notCalculated'),
            index >= 2 ? `${(0.25 + fee).toFixed(6)} ETH` : t('demo.notCalculated'),
          ],
        }
      }
      if (demo.control === 'vote' && index > 0) {
        const result = voteResult(input)
        return {
          ...frame,
          values: [
            String(input),
            '100',
            t('demo.voteTurnout', result.turnout),
            index < 2
              ? t('demo.votingOpen')
              : result.passed
                ? index === 3
                  ? t('demo.queuedNotExecuted')
                  : t('demo.votePassed')
                : t('demo.notPassed'),
          ],
          status:
            index < 2
              ? frame.status
              : result.passed
                ? t('demo.quorumMajorityMet')
                : t('demo.quorumOrMajorityFailed'),
        }
      }
      return frame
    }),
  }
}
