export function SiteIcon({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="16" fill="var(--coin)"/>
      <g fill="var(--coin-ink)" transform="rotate(14 16 16)">
        <path d="M13 5h2v4h-2zm4 0h2v4h-2zm-4 18h2v4h-2zm4 0h2v4h-2z"/>
        <path fillRule="evenodd" d="M9 8h8c4 0 6 1.5 6 4.2 0 1.6-.8 2.7-2.2 3.3 2 .5 3.2 1.8 3.2 3.8 0 3.2-2.6 4.7-7 4.7H9v-2.5h2V10.5H9zm6 2.5v4.2h1.6c1.7 0 2.6-.8 2.6-2.1s-1-2.1-2.8-2.1zm0 6.6v4.4h2c2 0 3-.8 3-2.2s-1.1-2.2-3.2-2.2z"/>
      </g>
    </svg>
  )
}
