import { forwardRef } from 'react'
import type { ComponentProps } from 'react'
import { cn } from '../../utils/cn'

export type BadgeVariant = 'neutral' | 'success' | 'warning' | 'danger'

export type BadgeProps = ComponentProps<'span'> & {
  /** Visual style of the badge. */
  variant?: BadgeVariant
}

const variantClasses: Record<BadgeVariant, string> = {
  neutral:
    'bg-neutral-100 text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300',
  success:
    'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
  warning:
    'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
  danger: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300',
}

/**
 * A small status label, sized for inline use next to headings or list rows.
 */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { variant = 'neutral', className, ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  )
})
