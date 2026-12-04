type SectionMarkKind = 'learn' | 'resources' | 'dictionary'

export function SectionMark({ kind }: { kind: SectionMarkKind }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 340 220"
      className="mx-auto block w-full max-w-[380px] text-primary"
      fill="none"
    >
      <path
        d="M24 53V28h25m242 0h25v25M24 167v25h25m242 0h25v-25"
        stroke="currentColor"
        opacity=".35"
      />
      {kind === 'learn' && (
        <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path d="M170 35v150M44 171h252" strokeDasharray="2 6" opacity=".3" />
          <path
            d="M80 75H65v86h58c21 0 33 5 47 16 14-11 26-16 47-16h58V75h-15"
            className="fill-secondary"
            opacity=".65"
          />
          <path
            d="M170 163c-12-13-26-19-47-19H80V59h43c21 0 35 6 47 19 12-13 26-19 47-19h43v85h-43c-21 0-35 6-47 19Z"
            className="fill-card"
            strokeWidth="1.5"
          />
          <path d="M170 78v85" opacity=".65" />
          <path d="M101 82v42m10-42h27m-27 21h35m-35 21h24" opacity=".55" />
          <path d="m190 119 17-19 13 8 19-24m-13 0h13v13" strokeWidth="2" />
          <path d="M190 132h49" opacity=".45" />
          <g className="fill-primary" stroke="none">
            <circle cx="101" cy="82" r="3" />
            <circle cx="101" cy="103" r="3" />
            <circle cx="101" cy="124" r="3" />
          </g>
        </g>
      )}
      {kind === 'resources' && (
        <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="170" cy="110" r="80" strokeOpacity=".28" />
          <circle cx="170" cy="110" r="92" strokeOpacity=".38" strokeDasharray="1 7" />
          <path
            d="M170 153c-13-10-31-14-53-10a5 5 0 0 1-6-5V83a6 6 0 0 1 5-6c21-4 40 0 54 10 14-10 33-14 54-10a6 6 0 0 1 5 6v55a5 5 0 0 1-6 5c-22-4-40 0-53 10Z"
            className="fill-secondary"
            strokeWidth="2.5"
          />
          <path d="M170 87v66" strokeWidth="2.5" />
          <path d="M124 98c12-2 23 0 32 4m-32 9c12-2 23 0 32 4m-32 9c12-2 23 0 32 4" strokeOpacity=".58" strokeWidth="2" />
          <path d="M186 122l25-25m-13 0h13v13" strokeWidth="3.5" />
        </g>
      )}
      {kind === 'dictionary' && (
        <>
          <path d="M46 51h248M46 171h248M71 36v148M269 36v148" stroke="currentColor" strokeDasharray="2 5" opacity=".36" />
          <rect x="83" y="63" width="174" height="111" rx="5" className="fill-secondary" stroke="currentColor" opacity=".65" />
          <rect x="77" y="57" width="174" height="111" rx="5" className="fill-card" stroke="currentColor" />
          <rect x="71" y="51" width="174" height="111" rx="5" className="fill-card" stroke="currentColor" />
          <path d="M80 61h155v91H80z" stroke="currentColor" opacity=".18" />
          <path d="m98 132 20-51h8l20 51m-40-18h32" stroke="currentColor" strokeWidth="5" />
          <path d="M165 86h51m-51 15h37m-37 15h51m-51 15h26" stroke="currentColor" opacity=".55" />
          <path d="M220 51h15v28l-7.5-5-7.5 5z" fill="currentColor" />
          <circle cx="269" cy="51" r="3" fill="currentColor" />
        </>
      )}
    </svg>
  )
}
