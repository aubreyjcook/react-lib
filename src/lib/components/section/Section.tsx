import { forwardRef } from 'react'
import type { ComponentProps } from 'react'
import { cn } from '../../utils/cn'

export type SectionProps = ComponentProps<'section'> & {
  /**
   * Draw the top hairline separator. Set to false to merge the section
   * visually with the one above it.
   */
  bordered?: boolean
}

/**
 * A page section following the shared recipe: top hairline border, scroll
 * offset for anchor links under a sticky header, and no other opinions —
 * pair it with `Container` for the content column.
 */
export const Section = forwardRef<HTMLElement, SectionProps>(function Section(
  { bordered = true, className, ...props },
  ref,
) {
  return (
    <section
      ref={ref}
      className={cn(
        'scroll-mt-20',
        bordered && 'border-t border-neutral-200 dark:border-neutral-800',
        className,
      )}
      {...props}
    />
  )
})
