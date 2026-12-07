import { forwardRef } from 'react'
import type { ComponentProps } from 'react'
import { cn } from '../../utils/cn'

export type CardProps = ComponentProps<'div'>

/**
 * A bordered, rounded container for content blocks — feature cards, panels,
 * and list-like groupings.
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn(
        'rounded-xl border border-neutral-200 p-6 dark:border-neutral-800',
        className,
      )}
      {...props}
    />
  )
})
