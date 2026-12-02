import Link from 'next/link'
import { Box, ArrowUpRight } from 'lucide-react'
export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 px-5 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center lg:px-10">
        <Link
          href="/"
          className="flex items-center gap-2 font-medium text-foreground"
        >
          <Box size={17} className="text-primary" /> Awesome Web3
        </Link>
        <p>A clearer view of a decentralized world.</p>
        <Link
          href="/learn"
          className="flex items-center gap-2 hover:text-primary"
        >
          Stay curious. Keep exploring.
          <ArrowUpRight size={14} />
        </Link>
      </div>
    </footer>
  )
}
