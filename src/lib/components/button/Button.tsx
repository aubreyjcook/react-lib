import { forwardRef } from 'react'
import type { ComponentProps } from 'react'
import { buttonClasses } from './buttonStyles'
import type { ButtonSize, ButtonVariant } from './buttonStyles'

export type ButtonProps = ComponentProps<'button'> & {
  /** Visual style of the button. */
  variant?: ButtonVariant
  /** Size and padding of the button. */
  size?: ButtonSize
}

/**
 * A button with visual variants and sizes. Styled with plain Tailwind
 * utilities (default palette only) so it stays portable across Tailwind v4
 * projects. Uses forwardRef so it also works in React 18 codebases.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', type = 'button', className, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={buttonClasses(variant, size, className)}
      {...props}
    />
  )
})
