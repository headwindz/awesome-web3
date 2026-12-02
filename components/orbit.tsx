export function Orbit({ compact = false }: { compact?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`relative flex items-center justify-center overflow-hidden text-primary ${compact ? 'h-52' : 'h-[220px] sm:h-[350px]'}`}
    >
      <svg
        viewBox="0 0 500 400"
        fill="none"
        className="h-full w-full max-w-[520px] motion-safe:animate-[orbit-drift_9s_ease-in-out_infinite]"
      >
        <defs>
          <radialGradient id="orb-fill">
            <stop stopColor="currentColor" stopOpacity=".12" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="250" cy="200" r="170" fill="url(#orb-fill)" />
        <g stroke="currentColor" strokeWidth=".7" opacity=".3">
          <circle cx="250" cy="200" r="124" />
          {[24, 48, 72, 96, 116].map((r) => (
            <ellipse key={r} cx="250" cy="200" rx={r} ry="124" />
          ))}
          {[24, 48, 72, 96, 116].map((r) => (
            <ellipse key={r} cx="250" cy="200" rx="124" ry={r} />
          ))}
        </g>
        <g transform="rotate(-28 250 200)">
          <ellipse
            cx="250"
            cy="200"
            rx="206"
            ry="64"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <g className="origin-[250px_200px] motion-safe:animate-[orbit-turn_30s_linear_infinite]">
            <circle
              cx="250"
              cy="200"
              r="156"
              stroke="currentColor"
              strokeDasharray="2 12"
              strokeOpacity=".4"
            />
            <circle cx="406" cy="200" r="5" fill="currentColor" />
          </g>
        </g>
        <path
          d="M242 184 259 174 276 184v21l-17 10-17-10zM242 184l17 10 17-10M259 194v21"
          stroke="currentColor"
          strokeWidth="2"
        />
        <g stroke="currentColor" opacity=".5">
          <path d="M52 53v14M45 60h14M442 333v14M435 340h14M73 308h65l25-25M353 108l30-27h49" />
        </g>
        <g fill="currentColor" fontFamily="monospace" fontSize="9" opacity=".7">
          <text x="55" y="327">
            PEER ↔ PEER
          </text>
          <text x="384" y="73">
            WEB3
          </text>
        </g>
      </svg>
    </div>
  )
}
