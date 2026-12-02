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
  input: number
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
            done ? `${number(r.output)} Y` : `${input} X selected`,
            done
              ? `${number(index === 3 ? r.spot : r.average)} Y per X`
              : 'Initial price 10',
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
                ? 'Eligible for liquidation'
                : 'Above liquidation threshold'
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
            index >= 2 ? `${fee.toFixed(6)} ETH` : 'Not calculated',
            index >= 2 ? `${(0.25 + fee).toFixed(6)} ETH` : 'Not calculated',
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
            `${result.turnout} / 200 turnout`,
            index < 2
              ? 'Voting open'
              : result.passed
                ? index === 3
                  ? 'Queued; not executed'
                  : 'Vote passed'
                : 'Not passed',
          ],
          status:
            index < 2
              ? frame.status
              : result.passed
                ? 'Quorum + majority met'
                : 'Quorum or majority failed',
        }
      }
      return frame
    }),
  }
}
