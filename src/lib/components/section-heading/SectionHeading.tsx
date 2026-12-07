import { forwardRef } from 'react'
import type { ComponentProps } from 'react'
import { cn } from '../../utils/cn'

export type SectionHeadingProps = ComponentProps<'div'> & {
  /** Section title, rendered as an h2. */
  title: string
  /** Optional supporting paragraph under the title. */
  description?: string
  /** Align the heading block. */
  align?: 'left' | 'center'
}

const alignClasses: Record<NonNullable<SectionHeadingProps['align']>, string> = {
  left: '',
  center: 'mx-auto text-center',
}

/**
 * The shared title + description block used at the top of every section.
 */
export const SectionHeading = forwardRef<HTMLDivElement, SectionHeadingProps>(
  function SectionHeading(
    { title, description, align = 'left', className, children, ...props },
    ref,
  ) {
    return (
      <div ref={ref} className={cn('max-w-2xl', alignClasses[align], className)} {...props}>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
        {description ? (
          <p
            className={cn(
              'mt-3 max-w-xl text-neutral-600 dark:text-neutral-400',
              align === 'center' && 'mx-auto',
            )}
          >
            {description}
          </p>
        ) : null}
        {children}
      </div>
    )
  },
)
