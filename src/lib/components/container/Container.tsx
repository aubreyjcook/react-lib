import { forwardRef } from 'react'
import type { ComponentProps } from 'react'
import { cn } from '../../utils/cn'

export type ContainerProps = ComponentProps<'div'>

/**
 * The shared content column: caps width at `max-w-6xl`, centers it, and adds
 * the page gutters. Use it in headers, footers, and inside `Section`s.
 */
export const Container = forwardRef<HTMLDivElement, ContainerProps>(
  function Container({ className, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cn('mx-auto max-w-6xl px-4 sm:px-6', className)}
        {...props}
      />
    )
  },
)
