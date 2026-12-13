import type { ReactNode, Ref } from 'react'
import { SectionMark, type SectionMarkKind } from './section-mark'

interface HeroProps {
  kind: SectionMarkKind
  title: ReactNode
  description: string
  headingRef?: Ref<HTMLHeadingElement>
  children?: ReactNode
}

export function Hero({ kind, title, description, headingRef, children }: HeroProps) {
  return (
    <header className="grid items-center gap-4 border-b border-border py-7 sm:py-9 md:grid-cols-[1.1fr_1fr] lg:gap-8 lg:py-10">
      <div>
        <h1
          ref={headingRef}
          tabIndex={headingRef ? -1 : undefined}
          className={`font-medium leading-[1.04] tracking-[-0.04em] outline-none ${kind === 'learn' ? 'text-[clamp(2.1rem,4.35vw,4.1rem)]' : 'text-[clamp(2.75rem,5.6vw,5.25rem)]'}`}
        >
          {title}
        </h1>
        <p className="mt-5 max-w-lg text-[15px] leading-7 text-muted-foreground">
          {description}
        </p>
        {children}
      </div>
      <SectionMark kind={kind} />
    </header>
  )
}
