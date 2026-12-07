import { forwardRef } from 'react'
import type { ComponentProps } from 'react'
import { buttonClasses } from './buttonStyles'
import type { ButtonSize, ButtonVariant } from './buttonStyles'

export type ButtonLinkProps = ComponentProps<'a'> & {
  /** Visual style of the link. */
  variant?: ButtonVariant
  /** Size and padding of the link. */
  size?: ButtonSize
}

/**
 * The anchor-element sibling of `Button` — same variants and sizes, rendered
 * as an `<a>` for navigation and external links.
 */
export const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  function ButtonLink(
    { variant = 'primary', size = 'md', className, ...props },
    ref,
  ) {
    return (
      <a ref={ref} className={buttonClasses(variant, size, className)} {...props} />
    )
  },
)
