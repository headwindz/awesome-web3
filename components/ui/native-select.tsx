import * as React from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

/** A styled native select, preserving platform menus and keyboard behavior. */
export const NativeSelect = React.forwardRef<
  HTMLSelectElement,
  React.ComponentPropsWithoutRef<'select'>
>(({ className, children, ...props }, ref) => (
  <span className="relative block w-full min-w-0">
    <select
      ref={ref}
      className={cn(
        'peer block min-h-10 w-full cursor-pointer appearance-none rounded-lg border border-input bg-background py-2 pl-3 pr-10 text-sm text-foreground outline-hidden transition-colors enabled:not-focus:hover:border-primary/60 enabled:not-focus:hover:bg-primary/5 focus:border-primary focus:ring-2 focus:ring-primary/25 focus-visible:ring-primary/50 disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    >
      {children}
    </select>
    <ChevronDown
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground transition-colors peer-enabled:peer-hover:text-primary peer-focus:text-primary',
        props.disabled && 'opacity-50'
      )}
    />
  </span>
))
NativeSelect.displayName = 'NativeSelect'
