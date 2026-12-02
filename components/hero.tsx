import type { ReactNode } from 'react'
import { Orbit } from './orbit'
interface HeroProps {
  title: string
  description: string
  children?: ReactNode
}
export function Hero({ title, description, children }: HeroProps) {
  return (
    <section className="mx-auto grid max-w-[1440px] items-center gap-6 border-b border-border px-5 py-10 sm:py-14 lg:grid-cols-[1fr_340px] lg:px-10">
      <div>
        <h1 className="max-w-3xl text-4xl font-medium leading-[1.1] tracking-[-0.035em] text-balance sm:text-6xl">
          {title}
          <span className="text-primary">.</span>
        </h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
          {description}
        </p>
        {children && <div className="mt-7">{children}</div>}
      </div>
      <div className="hidden lg:block">
        <Orbit compact />
      </div>
    </section>
  )
}
