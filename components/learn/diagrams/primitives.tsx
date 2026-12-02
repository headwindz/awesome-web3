import { learnClass } from '../styles'
import type { ReactNode } from 'react'
const paths: Record<string, ReactNode> = {
  wallet: (
    <>
      <rect x="3" y="6" width="18" height="14" rx="3" />
      <path d="M3 10V5a2 2 0 0 1 2-2h13v3m0 7h3m-3 3h3" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="8" r="5" />
      <path d="m12 12 9 9m-4-4 3-3m-6 0 3-3" />
    </>
  ),
  ledger: (
    <>
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <path d="M8 7h8M8 12h8M8 17h5" />
    </>
  ),
  network: (
    <>
      <circle cx="12" cy="5" r="3" />
      <circle cx="5" cy="18" r="3" />
      <circle cx="19" cy="18" r="3" />
      <path d="m10 8-4 7m8-7 4 7M8 18h8" />
    </>
  ),
  account: (
    <>
      <circle cx="12" cy="7" r="4" />
      <path d="M4 22v-3a8 8 0 0 1 16 0v3" />
    </>
  ),
  check: <path d="m4 12 5 5L21 4" />,
  cross: <path d="m5 5 14 14M19 5 5 19" />,
}
export function DiagramIcon({
  name,
  x,
  y,
  size = 25,
}: {
  name: string
  x: number
  y: number
  size?: number
}) {
  return (
    <g
      className={learnClass('diagram-icon')}
      transform={`translate(${x} ${y}) scale(${size / 24})`}
    >
      {paths[name] ?? paths.ledger}
    </g>
  )
}
export function DiagramText({
  x,
  y,
  children,
  className = '',
  anchor = 'start',
}: {
  x: number
  y: number
  children: ReactNode
  className?: string
  anchor?: 'start' | 'middle' | 'end'
}) {
  return (
    <text x={x} y={y} className={learnClass(className)} textAnchor={anchor}>
      {children}
    </text>
  )
}
export function Route({
  path,
  active = true,
}: {
  path: string
  active?: boolean
}) {
  return (
    <path
      className={learnClass(`diagram-route ${active ? 'route-active' : ''}`)}
      d={path}
    />
  )
}
export function Packet({
  path,
  green = false,
  delay = 0,
  duration = 1.4,
  repeat = false,
  reducedMotion = false,
}: {
  path: string
  green?: boolean
  delay?: number
  duration?: number
  repeat?: boolean
  reducedMotion?: boolean
}) {
  if (reducedMotion) return null
  return (
    <g
      className={learnClass(`diagram-packet ${green ? 'record-packet' : ''}`)}
      opacity="0"
    >
      <rect x="-12" y="-9" width="24" height="18" rx="4" />
      <path d="m-8-5 8 6 8-6" />
      <animateMotion
        path={path}
        dur={`${duration}s`}
        begin={`${delay}s`}
        repeatCount={repeat ? 'indefinite' : 1}
        fill="freeze"
      />
      <animate
        attributeName="opacity"
        values="0;1;1;0"
        keyTimes="0;.1;.85;1"
        dur={`${duration}s`}
        begin={`${delay}s`}
        repeatCount={repeat ? 'indefinite' : 1}
        fill="freeze"
      />
    </g>
  )
}
export function ChangingValue({
  x,
  y,
  before,
  after,
  className = 'diagram-value',
  anchor = 'end',
}: {
  x: number
  y: number
  before: string
  after: string
  className?: string
  anchor?: 'start' | 'end'
}) {
  return (
    <>
      <DiagramText
        x={x}
        y={y}
        className={learnClass(`${className} prior-value`)}
        anchor={anchor}
      >
        {before}
      </DiagramText>
      <DiagramText
        x={x}
        y={y}
        className={learnClass(`${className} committed-value`)}
        anchor={anchor}
      >
        {after}
      </DiagramText>
    </>
  )
}
