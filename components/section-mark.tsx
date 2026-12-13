import { CodeXml, FileText, Play } from 'lucide-react'

export type SectionMarkKind = 'learn' | 'resources' | 'dictionary'

function LearningPath() {
  return (
    <>
      <g opacity=".25" strokeDasharray="3 6">
        <path d="M20 199 386 16M114 324 480 141" />
        <circle cx="250" cy="170" r="121" />
        <circle cx="250" cy="170" r="135" />
      </g>
      {[-1, 0, 1].map(i => (
        <g key={i} transform={`translate(${250 + i * 162} ${170 - i * 81})`} strokeWidth="2">
          <path d="M0-66 60-36V36L0 66-60 36V-36Z" className="fill-card" />
          <path d="M-60-36 0-6 60-36 0-66Z" className="fill-primary/25" />
          <path d="M0-6V66L60 36V-36Z" className="fill-primary/10" />
          <path d="M-60-36 0-6 60-36 0-66Z" className="fill-primary opacity-50 motion-safe:animate-[block-light_4.5s_ease-in-out_infinite]" style={{ animationDelay: `${i * 1.5}s` }} />
          <path d="M-31-36 0-51 31-36 0-21Z" className="stroke-background" />
          <g transform="translate(-47 -6) skewY(26.565)">
            <path d="M0 0h34M0 10h23M0 20h29" opacity=".75" />
          </g>
        </g>
      ))}
      {[0, 1].map(i => (
        <g key={i} transform={`translate(${169 + i * 162} ${210.5 - i * 81}) rotate(-26.565)`}>
          {[-21, 21].map(x => (
            <g key={x} transform={`translate(${x} 0)`}>
              <rect x="-32" y="-12" width="64" height="24" rx="12" className="stroke-background" strokeWidth="11" />
              <rect x="-32" y="-12" width="64" height="24" rx="12" strokeWidth="6" />
            </g>
          ))}
          <path d="M-1 12h5q7 0 7-12" strokeWidth="6" />
        </g>
      ))}
    </>
  )
}

function ResourceFolder() {
  return (
    <g strokeWidth="2">
      <circle cx="250" cy="168" r="157" strokeDasharray="1 8" opacity=".35" />
      <path d="M94 269V135q0-12 12-12h90l23 23h168q12 0 12 12v111Z" className="fill-card" />
      {[FileText, Play, CodeXml].map((Icon, i) => (
        <g key={i} transform={`rotate(${(i - 1) * 23} 250 280) translate(${250 + (i - 1) * 36} ${i === 1 ? 42 : 66})`}>
          <g className="motion-safe:animate-[file-lift_6s_ease-in-out_infinite]" style={{ animationDelay: `${i * 2}s` }}>
            <rect x="-56" width="112" height="198" rx="10" className="fill-card" />
            <path d="M-54 14h108" opacity=".5" />
            <path d="M-43 7h1m7 0h1m7 0h1" />
            <Icon x="-23" y="32" width="46" height="46" strokeWidth="1.4" />
            <path d="M-36 98h72m-72 10h49m-49 10h64" opacity=".5" />
          </g>
        </g>
      ))}
      <path d="M94 269 67 198q-4-14 10-14h114l22 19h213q12 0 8 12l-27 74q-4 12-17 12H117q-13 0-17-12Z" className="fill-card" />
      <path d="M76 194h111l22 19h216l-29 78H111Z" className="fill-primary/15" stroke="none" />
      <path d="M230 266l36-36m-30 0h30v30" strokeWidth="5" />
    </g>
  )
}

function TermIndex() {
  return (
    <g transform="rotate(-8 250 170)">
      {[20, 10, 0].map(offset => (
        <rect key={offset} x={78 + offset} y={45 + offset} width="300" height="225" rx="12" className="fill-card" />
      ))}
      <path d="M78 83H378M100 65h5m9 0h5m9 0h5" />
      {['DAO', 'DeFi', 'DEX'].map((term, i) => (
        <g key={term} transform={`translate(108 ${123 + 56 * i})`}>
          <text stroke="none" className="fill-primary font-mono text-[26px] font-medium">{term}</text>
          <path d="M95-13H242M95-3H212" opacity=".45" strokeWidth="3" />
        </g>
      ))}
      <g className="motion-safe:animate-[lookup-term_8s_ease-in-out_infinite]">
        <path d="M189 187H278" strokeWidth="5" />
        <path d="M341 209l70 70" strokeWidth="22" />
        <path d="M341 209l70 70" className="stroke-background" strokeWidth="15" />
        <circle cx="296" cy="164" r="68" className="fill-primary/10" strokeWidth="5" />
        <circle cx="296" cy="164" r="61" />
        <path d="M249 144q9-20 30-27" strokeWidth="4" />
      </g>
    </g>
  )
}

export function SectionMark({ kind }: { kind: SectionMarkKind }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 500 340" fill="none" stroke="currentColor"
      strokeLinejoin="round" strokeLinecap="round"
      className="mx-auto h-auto w-full max-w-[280px] text-primary md:max-w-[500px]">
      <path d="M56 58h14m-7-7v14M425 267h14m-7-7v14M44 177h8m-4-4v8" opacity=".5" />
      {kind === 'learn' && <LearningPath />}
      {kind === 'resources' && <ResourceFolder />}
      {kind === 'dictionary' && <TermIndex />}
    </svg>
  )
}
